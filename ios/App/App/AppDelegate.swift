import UIKit
import Capacitor
import StoreKit

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    func application(_ application: UIApplication,
                     configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let config = UISceneConfiguration(name: "Default Configuration",
                                          sessionRole: connectingSceneSession.role)
        config.delegateClass = SceneDelegate.self
        return config
    }
}

class DeepBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(PremiumStorePlugin())
    }
}

@objc(PremiumStorePlugin)
class PremiumStorePlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "PremiumStorePlugin"
    let jsName = "PremiumStore"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "products", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "entitlement", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "purchase", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise)
    ]

    private let productIDs = [
        "com.thirtythreedeep.app.premium.monthly",
        "com.thirtythreedeep.app.premium.yearly"
    ]
    private var updates: Task<Void, Never>?

    override func load() {
        updates = Task { [weak self] in
            for await result in Transaction.updates {
                guard let self, case .verified(let transaction) = result,
                      self.productIDs.contains(transaction.productID) else { continue }
                let expiry = await self.expiration()
                await transaction.finish()
                self.notifyListeners("entitlementChanged", data: ["expiresAt": expiry])
            }
        }
    }

    deinit {
        updates?.cancel()
    }

    private func expiration() async -> Double {
        var latest: Double = 0
        for await result in Transaction.currentEntitlements {
            guard case .verified(let transaction) = result,
                  productIDs.contains(transaction.productID),
                  transaction.revocationDate == nil, !transaction.isUpgraded,
                  let expiry = transaction.expirationDate else { continue }
            latest = max(latest, expiry.timeIntervalSince1970 * 1000)
        }
        return latest
    }

    @objc func products(_ call: CAPPluginCall) {
        Task {
            do {
                let products = try await Product.products(for: productIDs)
                call.resolve(["products": products.map { ["id": $0.id, "price": $0.displayPrice] }])
            } catch {
                call.reject(error.localizedDescription)
            }
        }
    }

    @objc func entitlement(_ call: CAPPluginCall) {
        Task { call.resolve(["expiresAt": await expiration()]) }
    }

    @objc func purchase(_ call: CAPPluginCall) {
        guard let id = call.getString("id"), productIDs.contains(id) else {
            call.reject("Unknown subscription.")
            return
        }
        Task { @MainActor in
            do {
                guard let product = try await Product.products(for: [id]).first else {
                    call.reject("Subscription is unavailable.")
                    return
                }
                switch try await product.purchase() {
                case .success(let verification):
                    let transaction = try verification.payloadValue
                    let expiry = await expiration()
                    await transaction.finish()
                    call.resolve(["expiresAt": expiry, "pending": false])
                case .pending:
                    call.resolve(["expiresAt": await expiration(), "pending": true])
                case .userCancelled:
                    call.resolve(["expiresAt": await expiration(), "pending": false])
                @unknown default:
                    call.reject("Unknown purchase result.")
                }
            } catch {
                call.reject(error.localizedDescription)
            }
        }
    }

    @objc func restore(_ call: CAPPluginCall) {
        Task { @MainActor in
            do {
                try await AppStore.sync()
                call.resolve(["expiresAt": await expiration()])
            } catch {
                call.reject(error.localizedDescription)
            }
        }
    }
}

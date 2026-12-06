import { localizedText as line } from '../i18n/locales';

export const stories = {
  evening: {
    title: line('Plansız Bir Akşam', 'An Evening Without a Plan'),
    intro: line('Yıllar önce her cuma buluştuğunuz sinema bu gece son kez açık. Seans iptal olmuş ama kapıda eski biletlerden bir kutu var. İkiniz de sinemadan hatırladığınız bir ayrıntıyı söyleyin.', 'The cinema where you used to meet every Friday closes tonight. The screening was cancelled, but there’s a box of old tickets by the door. Each of you name one detail you remember about the cinema.'),
    firstPrompt: line('Görevli son yarım saati size bırakıyor. İçeride kalıp sinemaya veda edebilir ya da dışarı çıkıp eskiden filmlerden sonra yürüdüğünüz yolu izleyebilirsiniz. Hangisini seçersiniz?', 'The attendant gives you the last half hour. Stay and say goodbye to the cinema, or take the walk you used to take after every film. What do you choose?'),
    branches: [
      {
        choice: line('Sinemada kal', 'Stay at the cinema'),
        scene: line('Perde karanlık. Görevli bir el feneri ve bir kalem bırakmış. Koltuklar arasından yıllar önceki yerinizi buluyorsunuz. İlk oturan kişi o koltukta en çok kimi hatırladığını anlatsın.', 'The screen is dark. The attendant left a flashlight and a pen. You find the seats you used to sit in. Whoever sits first says who they remember most from that seat.'),
        prompt: line('Kapılar kapanmadan önce kutuya bir şey bırakabilir veya bir bilet alabilirsiniz. Biri burada kalır, öbürü sizinle gelir.', 'Before the doors close, you can leave something in the box or take a ticket. One stays here. The other goes with you.'),
        outcomes: [
          {
            choice: line('Not bırak', 'Leave a note'),
            scene: line('Bir biletin arkasına “Burada en çok …” diye başlayıp bir cümle yazıyorsunuz. Görevli notu kasanın yanına asıyor. Sabah söküm ekibi içeri girdiğinde ilk bunu görecek.', 'You write one sentence on the back of a ticket, beginning with “What I’ll miss most about this place…” The attendant pins it by the register. It will be the first thing the removal crew sees in the morning.'),
            question: line('Hiç tanımadığın birinin, senin için önemli bir yer hakkında ne bilmesini isterdin?', 'What would you want a stranger to know about a place that mattered to you?'),
            ending: line('Kapı kilitlenirken vitrinin arkasında notunuz görünüyor. Ayrılmadan önce ikiniz de birbirinize bu geceden bir cümle söyleyin.', 'As the door locks, you can still see your note through the glass. Before you leave, each tell the other one sentence you’ll remember from tonight.'),
          },
          {
            choice: line('Bir bilet al', 'Take a ticket'),
            scene: line('Kutudan en eski bileti çekiyorsunuz. Tarihi, ikinizin de o sinemaya ilk geldiği yazdan. Kimde kalacağına karar vermeden önce o yazı birer cümleyle anlatın.', 'You pull the oldest ticket from the box. It’s from the summer you both first came to this cinema. Before deciding who keeps it, each describe that summer in one sentence.'),
            question: line('İkinizin aynı geceden bambaşka şeyleri hatırlaması sende nasıl bir his uyandırır?', 'How does it feel when the two of you remember completely different things about the same night?'),
            ending: line('Bileti paylaşamazsınız ama bir sonraki buluşmayı planlayabilirsiniz. Yeni buluşmanın yerini seçin, sonra bileti kimin saklayacağına karar verin.', 'You can’t split the ticket, but you can plan another night together. Pick where to meet next, then decide who keeps the ticket.'),
          },
        ],
      },
      {
        choice: line('Eski yolu yürü', 'Take the old walk'),
        scene: line('Eski yürüyüş yolunuz sizi kapanmak üzere olan bir çay ocağına çıkarıyor. Yan sokaktaki köprünün de ışıkları yanıyor. Eskiden sinema çıkışı hangisine uğradığınızı hatırlıyor musunuz?', 'Your old route takes you to a tea stall about to close. The lights on the nearby bridge are still on. Do you remember which one you used to stop at after the cinema?'),
        prompt: line('Çaycı iki bardak daha çıkarıyor. Köprüden ise sinemanın tabelasını son kez ışıkları yanarken görebilirsiniz. Vakit birine yeter.', 'The owner sets out two more glasses. From the bridge, you could see the cinema sign lit up one last time. There’s time for one stop.'),
        outcomes: [
          {
            choice: line('Çayda kal', 'Stay for tea'),
            scene: line('Çaycı sizi tanıyor. Eskiden filmler hakkında hiç anlaşamadığınızı hatırlıyor. Bu kez ikinizden de aynı akşamı neden sevdiğinizi duymak istiyor.', 'The owner recognizes you. You used to disagree about every film. This time, she wants to hear why you both loved the same night.'),
            question: line('Birlikte yaşadığınız bir şeyi farklı nedenlerle sevmek sizi nasıl yakınlaştırabilir?', 'How might loving the same experience for different reasons bring you closer?'),
            ending: line('Bardaklar boşalınca cuma günleri için yeni bir alışkanlık seçiyorsunuz. Bu akşamdan hangi küçük şeyi ona katardınız?', 'When the glasses are empty, you decide to start a new Friday tradition. What small detail from tonight would you keep?'),
          },
          {
            choice: line('Köprüye git', 'Go to the bridge'),
            scene: line('Köprüye çıktığınız an tabelanın ilk harfi sönüyor. Telefon çıkarmaya zaman var ama fotoğrafı çekmek için birbirinize sırtınızı dönmeniz gerekecek.', 'As you reach the bridge, the first letter of the sign goes dark. There’s time for a photo, but you’d have to turn away from each other to take it.'),
            question: line('Bir anı saklamak istediğinde, onu kaydetmek mi yoksa birine anlatmak mı sana daha iyi gelir?', 'When you want to hold on to a moment, do you prefer recording it or telling someone about it?'),
            ending: line('Son harf de sönüyor. Fotoğraf çekmiş olsanız da olmasanız da, birbirinize o birkaç saniyede neye baktığınızı söyleyin.', 'The last letter goes dark. Whether you took a photo or stayed still, tell each other what you were looking at in those few seconds.'),
          },
        ],
      },
    ],
  },
  train: {
    title: line('Son Tren', 'The Last Train'),
    intro: line('Son tren yüzünden hep acele ederdiniz. Bu gece istasyonda yalnızca ikiniz ve bankın üstünde eski bir fotoğraf var. Fotoğrafın köşesindeki istasyon çizimini fark ediyorsunuz.', 'You always used to hurry for the last train. Tonight it’s just the two of you and an old photo on the platform bench. In one corner of the photo, there’s a sketch of the station.'),
    firstPrompt: line('Fotoğrafın arkasında “Son tren kalkmadan beni bul” yazıyor. Tren yanaşıyor. Fotoğrafın sahibi vagonda da olabilir, istasyonda da. Nereye bakarsınız?', 'On the back, someone wrote “Find me before the last train leaves.” The train pulls in. The owner might be aboard or still at the station. Where do you look?'),
    branches: [
      {
        choice: line('Trene bin', 'Board the train'),
        scene: line('Vagonda pencere kenarında oturan biri fotoğraftaki kırmızı atkının aynısını takıyor. Karşısındaki koltuğa bir çanta koymuş. Tren birazdan hareket edecek.', 'Someone by the window is wearing the same red scarf as the person in the photo. A bag sits on the seat opposite. The train is about to leave.'),
        prompt: line('Fotoğrafı doğrudan uzatabilir ya da yanına oturup önce kimi beklediğini sorabilirsiniz.', 'You can hand over the photo directly, or sit nearby and first ask who they’re waiting for.'),
        outcomes: [
          {
            choice: line('Fotoğrafı uzat', 'Hand over the photo'),
            scene: line('Kırmızı atkılı kişi fotoğrafı tanıyor. Annesi çizmiş ve istasyonun kapanan eski gişesini oraya iliştirmiş. Yarın şehirden taşınacağı için fotoğrafı kaybettiğini sanıp üzülmüş.', 'The person in the red scarf recognizes the photo. Their mother drew the old station booth in its corner. They’re moving away tomorrow and thought they had lost it.'),
            question: line('Taşınırken yanında götürmek isteyeceğin en küçük hatıra ne olurdu? Neden?', 'What is the smallest keepsake you would take with you when moving away? Why that one?'),
            ending: line('Tren hareket ederken fotoğrafı cebine koyuyor. İkinize de el sallıyor. İnerken birbirinize vedaları kolaylaştıran küçük bir hareket söyleyin.', 'As the train moves off, they tuck the photo into a pocket and wave to both of you. When you get off, tell each other one small thing that makes goodbyes easier.'),
          },
          {
            choice: line('Kimi beklediğini sor', 'Ask who they’re waiting for'),
            scene: line('Boş koltuğu yıllardır bu trene birlikte bindiği bir arkadaşına ayırmış. Arkadaş artık başka şehirde yaşıyor. Fotoğraftaki kırmızı atkının ona ait olduğunu anladığında gülümsüyor.', 'They saved the spare seat for a friend they rode this train with for years. The friend lives elsewhere now. They smile when they realize the red scarf in the photo belonged to that friend.'),
            question: line('Uzaktaki bir arkadaşınla ilişkinizi canlı tutan küçük alışkanlık ne olabilir?', 'What small habit could keep you close to a friend who lives far away?'),
            ending: line('Tren kalkmadan çantayı kaldırıp size yer açıyor. Aranızdan biri, uzun zamandır görüşmediği birine söylemek istediği ilk cümleyi düşünsün.', 'Before the train leaves, they move the bag and make room for you. One of you thinks of the first thing you’d say to someone you haven’t seen in a long time.'),
          },
        ],
      },
      {
        choice: line('Peronda kal', 'Stay on the platform'),
        scene: line('Tren uzaklaşırken eski gişenin lambası yanıyor. Camda “Buluntu eşyalar” yazıyor. Fotoğraftaki çizim tam da bu pencereye benziyor.', 'As the train pulls away, a light comes on in the old booth. The sign reads “Lost property.” It looks exactly like the window in the sketch.'),
        prompt: line('Gişeye fotoğrafı bırakabilir veya görevliye pencerenin neden çizildiğini sorabilirsiniz.', 'You can leave the photo at the booth, or ask the attendant why someone drew this window.'),
        outcomes: [
          {
            choice: line('Fotoğrafı teslim et', 'Leave the photo'),
            scene: line('Görevli fotoğrafı kutuya koymak yerine pencereye asıyor. Sabah aynı banka oturup etrafa bakacak birinin onu daha kolay bulacağını söylüyor.', 'Instead of putting it in a box, the attendant pins the photo to the window. They say someone looking around from the same bench will spot it more easily in the morning.'),
            question: line('Birine yardım etmek için onun ne yapacağını tahmin etmen gerektiği bir anı hatırlıyor musun?', 'Can you recall a time when helping someone meant imagining what they would do next?'),
            ending: line('Çıkışta banktan geriye bakıyorsunuz. Fotoğraf gerçekten görünüyor. Onu bulan kişiye kısa bir not bırakabilseydiniz ne yazardınız?', 'You turn back at the bench on your way out. The photo really is visible. What short note would you leave for the person who finds it?'),
          },
          {
            choice: line('Çizimi sor', 'Ask about the sketch'),
            scene: line('Görevli çizimi tanıyor. Çocukken annesi onu beklerken hep bu gişeyi çizer, biletin arkasına da buluşacakları saati yazarmış. Fotoğrafın arkasındaki yazı annesinin el yazısına benziyor.', 'The attendant recognizes the sketch. When they were a child, their mother drew the booth while waiting for them and wrote their meeting time on the back of the ticket. The handwriting on the photo looks like hers.'),
            question: line('Seni bekleyen birinin yaptığını hâlâ hatırladığın küçük bir hareket var mı?', 'Do you remember a small thing someone used to do while waiting for you?'),
            ending: line('Görevli fotoğrafı lambanın yanına koyuyor. Çıkışta birbirinize şunu sorun: Bir daha nerede buluşalım?', 'The attendant sets the photo beside the lamp. On the way out, ask each other where you should meet next time.'),
          },
        ],
      },
    ],
  },
} as const;

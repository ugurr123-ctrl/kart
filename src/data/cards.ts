export type Language = 'tr' | 'en';

export type TierId = 'warmup' | 'personal' | 'deeper';

export interface QuestionCard {
  readonly id: string;
  readonly number: number;
  readonly tier: TierId;
  readonly text: Record<Language, string>;
}

export interface DeckTierMeta {
  readonly id: TierId;
  readonly rangeLabel: string;
  readonly count: number;
}

export const CLASSIC_DECK_ID = 'classic-33';

export const DECK_TIERS: readonly DeckTierMeta[] = [
  { id: 'warmup', rangeLabel: '01–11', count: 11 },
  { id: 'personal', rangeLabel: '12–22', count: 11 },
  { id: 'deeper', rangeLabel: '23–33', count: 11 },
] as const;

export const CLASSIC_CARDS: readonly QuestionCard[] = [
  // Tier 1: Isınma / Warm-up (01–11)
  {
    id: 'q01',
    number: 1,
    tier: 'warmup',
    text: {
      tr: 'Son zamanlarda fikrini sessizce değiştirdiğin bir konu ne?',
      en: 'What is something you quietly changed your mind about recently?',
    },
  },
  {
    id: 'q02',
    number: 2,
    tier: 'warmup',
    text: {
      tr: 'Günün en sıradan anlarından hangisi sana garip bir şekilde iyi geliyor?',
      en: 'Which completely ordinary moment of the day unexpectedly makes you feel good?',
    },
  },
  {
    id: 'q03',
    number: 3,
    tier: 'warmup',
    text: {
      tr: 'Hiç para kazanmasan bile haftada birkaç saat severek yapacağın uğraş ne olurdu?',
      en: 'What is something you would happily spend a few hours doing every week even if it never paid?',
    },
  },
  {
    id: 'q04',
    number: 4,
    tier: 'warmup',
    text: {
      tr: 'Bir şehri ya da mekânı ilk kez gezerken dikkatini en çok ne çeker?',
      en: 'When you visit a new city or place for the first time, what catches your eye before anything else?',
    },
  },
  {
    id: 'q05',
    number: 5,
    tier: 'warmup',
    text: {
      tr: 'Çocukken çok önemli sandığın ama bugün gülerek hatırladığın bir kural ya da inanç var mı?',
      en: 'Is there a rule or belief you took very seriously as a kid that makes you smile now?',
    },
  },
  {
    id: 'q06',
    number: 6,
    tier: 'warmup',
    text: {
      tr: 'Yorgun bir günün sonunda zihnini gerçekten dinlendiren şey ne?',
      en: 'At the end of an exhausting day, what actually rests your mind?',
    },
  },
  {
    id: 'q07',
    number: 7,
    tier: 'warmup',
    text: {
      tr: 'Bir sohbetin ne zaman gerçekten akmaya başladığını nasıl anlarsın?',
      en: 'How do you tell when a conversation has shifted from small talk into something real?',
    },
  },
  {
    id: 'q08',
    number: 8,
    tier: 'warmup',
    text: {
      tr: 'İlk defa denediğinde beklediğinden çok daha fazla hoşuna giden bir şey oldu mu?',
      en: 'What is something you tried for the first time that surprised you by how much you enjoyed it?',
    },
  },
  {
    id: 'q09',
    number: 9,
    tier: 'warmup',
    text: {
      tr: 'Küçük bir günlük alışkanlığını hiç zorlanmadan değiştirebilsen hangisinden başlardın?',
      en: 'If you could effortlessly swap out one small daily habit, which one would you choose?',
    },
  },
  {
    id: 'q10',
    number: 10,
    tier: 'warmup',
    text: {
      tr: 'İnsanların senin hakkında ilk bakışta genelde yanlış tahmin ettiği bir şey var mı?',
      en: 'What is something people often guess wrong about you at first glance?',
    },
  },
  {
    id: 'q11',
    number: 11,
    tier: 'warmup',
    text: {
      tr: 'Şu sıralar seni en çok meraklandıran ama henüz vakit ayıramadığın konu ne?',
      en: 'What has been quietly making you curious lately that you haven’t made time for yet?',
    },
  },

  // Tier 2: Biraz kişisel / A little personal (12–22)
  {
    id: 'q12',
    number: 12,
    tier: 'personal',
    text: {
      tr: 'Hangi küçük hareket sana gerçekten dinlendiğini hissettirir?',
      en: 'What small gesture makes you feel genuinely listened to?',
    },
  },
  {
    id: 'q13',
    number: 13,
    tier: 'personal',
    text: {
      tr: 'Zor bir karar verirken daha çok mantığına mı, sezginin ilk sesine mi güvenirsin?',
      en: 'When you face a difficult decision, do you trust careful logic or your first instinct more?',
    },
  },
  {
    id: 'q14',
    number: 14,
    tier: 'personal',
    text: {
      tr: 'Birine “hayır” demek senin için ne zaman kolay, ne zaman hâlâ zor oluyor?',
      en: 'When is saying “no” easy for you, and when does it still feel hard?',
    },
  },
  {
    id: 'q15',
    number: 15,
    tier: 'personal',
    text: {
      tr: 'Son bir yılda kendinle ilgili yeni fark ettiğin bir özellik ne?',
      en: 'What is something new you noticed about yourself over the past year?',
    },
  },
  {
    id: 'q16',
    number: 16,
    tier: 'personal',
    text: {
      tr: 'Bir arkadaşlıkta ya da yakın bağda güvenin en hızlı nasıl kurulduğunu düşünüyorsun?',
      en: 'In a friendship or close connection, what builds trust the fastest for you?',
    },
  },
  {
    id: 'q17',
    number: 17,
    tier: 'personal',
    text: {
      tr: 'Eskiden kontrol etmek için çok uğraştığın ama artık akışına bıraktığın bir şey var mı?',
      en: 'Is there something you used to try very hard to control that you now let unfold?',
    },
  },
  {
    id: 'q18',
    number: 18,
    tier: 'personal',
    text: {
      tr: 'İyi hissetmediğin zamanlarda ne daha çok iyi gelir: konuşmak mı, sadece yanında olunması mı?',
      en: 'When you’re having a rough time, what helps more: talking it through, or just having quiet company?',
    },
  },
  {
    id: 'q19',
    number: 19,
    tier: 'personal',
    text: {
      tr: 'Hayatındaki tempo biraz yavaşladığında aklına ilk hangi düşünceler geliyor?',
      en: 'When life finally slows down for a moment, what thoughts tend to surface first?',
    },
  },
  {
    id: 'q20',
    number: 20,
    tier: 'personal',
    text: {
      tr: 'Bir hatanı kabul etmek sana ne zaman hafiflik, ne zaman ağırlık verir?',
      en: 'When does admitting you were wrong feel like a relief, and when does it still sting?',
    },
  },
  {
    id: 'q21',
    number: 21,
    tier: 'personal',
    text: {
      tr: 'Başkasından duyduğun ve beklediğinden çok daha uzun süre aklında kalan bir söz oldu mu?',
      en: 'What piece of advice have you heard that stayed with you much longer than you expected?',
    },
  },
  {
    id: 'q22',
    number: 22,
    tier: 'personal',
    text: {
      tr: 'Kendini en çok nasıl ortamlarda ya da nasıl bir atmosferde olduğun gibi hissedersin?',
      en: 'In what kind of spaces, or around what kind of energy, do you feel most like yourself?',
    },
  },

  // Tier 3: Derine in / Go deeper (23–33)
  {
    id: 'q23',
    number: 23,
    tier: 'deeper',
    text: {
      tr: 'Hayatında dönüm noktası olduğunu ancak geriye bakınca fark ettiğin bir an hangisi?',
      en: 'What moment turned out to be a turning point in your life only when you looked back on it?',
    },
  },
  {
    id: 'q24',
    number: 24,
    tier: 'deeper',
    text: {
      tr: 'Geçmişine baktığında, “keşke o dönem kendime biraz daha nazik davransaydım” dediğin bir zaman var mı?',
      en: 'Looking back, is there a season of your life where you wish you had been gentler with yourself?',
    },
  },
  {
    id: 'q25',
    number: 25,
    tier: 'deeper',
    text: {
      tr: 'İnsanların seni nasıl hatırlamasından bağımsız olarak, bu hayatı içeriden nasıl yaşamış olmak istersin?',
      en: 'Setting aside how others remember you, how do you want this life to have felt from the inside?',
    },
  },
  {
    id: 'q26',
    number: 26,
    tier: 'deeper',
    text: {
      tr: 'Uzun zamandır ertelediğin ama yaptığında içini rahatlatacağını bildiğin bir konuşma ya da adım var mı?',
      en: 'Is there a conversation or step you’ve been putting off that you know would bring you peace?',
    },
  },
  {
    id: 'q27',
    number: 27,
    tier: 'deeper',
    text: {
      tr: 'Olgunlaşmak senin için daha çok yeni şeyler kazanmak mı, yoksa neleri bırakmayı öğrenmek mi oldu?',
      en: 'Has growing older been more about what you’ve gained, or what you’ve learned to let go of?',
    },
  },
  {
    id: 'q28',
    number: 28,
    tier: 'deeper',
    text: {
      tr: 'Şu anki hâlinin, beş yıl önceki hâline söyleyeceği en dürüst cümle ne olurdu?',
      en: 'What is the most honest thing your present self would tell the version of you from five years ago?',
    },
  },
  {
    id: 'q29',
    number: 29,
    tier: 'deeper',
    text: {
      tr: 'Seni daha çok hangisi düşündürür: deneyip olmaması mı, yoksa hiç denemediğini fark etmek mi?',
      en: 'What unsettles you more: trying and falling short, or realizing you never really tried?',
    },
  },
  {
    id: 'q30',
    number: 30,
    tier: 'deeper',
    text: {
      tr: 'Hayatında eksikliğini hissettiğin ama uzun süre adını koyamadığın bir duygu oldu mu?',
      en: 'Have you ever felt the absence of something in your life before you even had a word for it?',
    },
  },
  {
    id: 'q31',
    number: 31,
    tier: 'deeper',
    text: {
      tr: 'Birine içten bir teşekkür borçlu olduğunu hissettiğin ama henüz tam söyleyemediğin bir an var mı?',
      en: 'Is there a quiet thank-you you feel you owe someone that you haven’t fully put into words yet?',
    },
  },
  {
    id: 'q32',
    number: 32,
    tier: 'deeper',
    text: {
      tr: 'Kendi değerlerinle çevrenin beklentileri çatıştığında bugüne kadar en çok neyi korumaya çalıştın?',
      en: 'When your own values clashed with what others expected of you, what have you worked hardest to protect?',
    },
  },
  {
    id: 'q33',
    number: 33,
    tier: 'deeper',
    text: {
      tr: 'Bu masadaki herkesin bir yıl sonra bugünle ilgili güzel bir şey hatırlamasını istesen, o ne olurdu?',
      en: 'If everyone here were to remember one good thing about today a year from now, what would you hope it is?',
    },
  },
] as const;

export function getCardById(cardId: string): QuestionCard | undefined {
  return ALL_CARDS.find((card) => card.id === cardId);
}

export const DECK_IDS = [
  CLASSIC_DECK_ID, 'first-impressions', 'among-friends', 'after-hours',
  'what-if', 'ask-boyfriend', 'ask-girlfriend', 'family-album', 'travel-companions',
] as const;
export type DeckId = (typeof DECK_IDS)[number];
export interface Deck {
  id: DeckId;
  title: Record<Language,string>;
  description: Record<Language,string>;
  tint: string;
  cards: readonly QuestionCard[];
  couple?: true;
}
function makeCards(prefix: string, pairs: readonly (readonly [string,string])[]): readonly QuestionCard[] {
  return pairs.map(([tr,en],i)=>({id: prefix + String(i+1).padStart(2,'0'), number:i+1, tier:i<11?'warmup':i<22?'personal':'deeper', text:{tr,en}}));
}
const FIRST = makeCards('first-', [
  ["Bir buluşma yerine on dakika erken varsan o zamanı nasıl geçirirsin?","If you arrive ten minutes early to meet someone, how do you spend the time?"],
  ["Bir masada herkese tattırmak isteyeceğin yemek hangisi?","What dish would you want everyone at the table to try?"],
  ["Şehrine ilk kez gelen birini kalabalıktan uzak nereye götürürdün?","Where would you take a first-time visitor to your city to get away from the crowds?"],
  ["Birlikte bir şey yaparken hangisi sana daha eğlenceli gelir: yolunu bulmak mı, önceden planlamak mı?","When doing something together, which sounds more fun: figuring it out as you go or planning ahead?"],
  ["Kendini tanıtırken mesleğini söyleyemeseydin nereden başlardın?","If you couldn't mention your job when introducing yourself, where would you start?"],
  ["Bir dükkânda satılan en tuhaf şey ne olsa içeri girip bakardın?","What wonderfully odd thing in a shop window would make you go inside?"],
  ["Bu haftanı bir film türüyle anlatsan hangisini seçerdin?","If this week were a movie, what genre would it be?"],
  ["Evde en çok kullandığın ama misafirlerin fark etmediği eşya ne?","What item do you use all the time at home that visitors never notice?"],
  ["Hiç alışmadığın bir saatte uyanık olmak sana nasıl hissettirir?","How does it feel to be awake at an hour when you're usually asleep?"],
  ["Bir kafeye kendi adını vermeden isim koyacak olsan ne seçerdin?","If you had to name a café without using your own name, what would you call it?"],
  ["Sana göre harika bir gezinin dönüş yolunda ne konuşulur?","On the way home from a great trip, what do you hope everyone is talking about?"],
  ["Tanışırken insanların sormasını beklemediğin ama cevaplamayı sevdiğin bir soru ne?","What question do you rarely get asked when meeting someone but love answering?"],
  ["Bir gruba yeni katıldığında kendine yer açmak için genelde ne yaparsın?","When you're new to a group, how do you usually find your place?"],
  ["Birinin evinde misafirken hangi ayrıntı sana kendini evinde hissettirir?","When you're a guest in someone's home, what little detail makes you feel at home?"],
  ["Sana yapılan bir daveti kabul etmeyi kolaylaştıran şey ne?","What makes it easy for you to say yes to an invitation?"],
  ["Sonradan benimsediğin, ailende olmayan küçük bir gelenek var mı?","What's a little tradition you've adopted that you didn't grow up with?"],
  ["Dostça bir fikir ayrılığından keyif almak için senin neye ihtiyacın var?","What lets you enjoy a friendly disagreement?"],
  ["Birinin yeni öğrendiği bir şeyi sana heyecanla anlatması mı, bildiği bir şeyi sabırla öğretmesi mi daha çok hoşuna gider?","Which do you enjoy more: hearing someone excitedly share what they just learned, or having them patiently teach you something they know well?"],
  ["Yaşadığın yer zamanla hangi zevkini değiştirdi?","How has where you live changed one of your tastes over time?"],
  ["Bir davetin sana göre güzel bitmesi için vedalaşırken ne olmalı?","What makes saying goodbye feel like a good end to a get-together?"],
  ["Çoğu insanın gereksiz bulduğu ama senin önem verdiğin bir görgü kuralı var mı?","Is there a bit of etiquette you care about that most people could do without?"],
  ["İnsanlarla aynı masada otururken herkesin katılmasını nasıl kolaylaştırırsın?","What helps you make room for everyone when a group is sharing a table?"],
  ["Bir topluluğa ait olmakla o topluluğa benzemek arasındaki farkı nerede görüyorsun?","Where do you see the difference between belonging to a community and being like everyone in it?"],
  ["Tanımadığın biri sana bir kez nasıl beklenmedik bir iyilik yaptı?","What's one unexpected kindness you've received from a stranger?"],
  ["Bir insanı tanımak için onun en iyi gününü mü, sıradan bir gününü mü görmek isterdin? Neden?","To know someone, would you rather see their best day or an ordinary one? Why?"],
  ["Sence insanların birbirine daha sık tanıması gereken bir özgürlük ne?","What's a freedom you wish people gave each other more often?"],
  ["Hiç gitmediğin bir yerde yeni bir çevre kurman gerekse ilk neyi denersin?","If you had to build a social circle somewhere you'd never been, what would you try first?"],
  ["Sana göre hangi sessizlik iki insanı birbirinden uzaklaştırmaz, yakınlaştırır?","What kind of silence can bring two people closer rather than push them apart?"],
  ["Yetiştiğin yerle ilgili hangi ayrıntıyı başkasına göstermek isterdin de fotoğrafı yetmezdi?","What's something about where you grew up that you'd want to show someone but couldn't capture in a photo?"],
  ["Birinin kendi dünyasından çok farklı bir şeye açık olduğunu sana hangi davranış gösterir?","What tells you that someone is open to things far outside their own world?"],
  ["İnsanların anlaşmak zorunda olmadan birbirine yakın kalabildiği bir konuyu nasıl tarif edersin?","What does it look like when people stay close without having to agree?"],
  ["Sana iyi gelen bir karşılama biçimini seçip bütün dünyaya öğretebilsen neyi seçerdin?","If you could teach the whole world one way to make someone feel welcome, what would it be?"],
  ["Bugünkü sohbetten sonra dünyaya dair hangi soruyu yanına almak isterdin?","After this conversation, what question about the world would you like to carry with you?"]
]);
const FRIENDS = makeCards('friends-', [
  ["Bir arkadaş buluşması için sadece üç malzemen olsa masaya ne koyardın?","If you had only three ingredients for a get-together, what would you put on the table?"],
  ["Eski bir grup fotoğrafına altyazı yazacak olsan fotoğrafta görünmeyen hangi ayrıntıyı eklerdin?","If you captioned an old group photo, what detail that doesn't show in the picture would you add?"],
  ["Kötü hava yüzünden iptal olan bir planı kurtarmak için aklına ne gelir?","How would you rescue plans that got canceled because of bad weather?"],
  ["Arkadaş grubunuzla bir takvim icat etseniz adına ne gün eklerdiniz?","If your friends invented a calendar, what special day would you put on it?"],
  ["Arkadaşlarınla birlikte denediğin en komik küçük başarısızlık neydi?","What's the funniest small failure you've had while trying something with friends?"],
  ["Hiç beklenmedik bir yerde bir arkadaşınla karşılaştığın bir anı anlatır mısın?","Can you tell us about a time you bumped into a friend somewhere unexpected?"],
  ["Buluşmaya bir kişi bir nesne getirecek desek sen ne getirirdin?","If everyone brought one object to the get-together, what would you bring?"],
  ["Arkadaşlarınla oynadığın bir oyunda kazanmaktan daha eğlenceli olan bir an hatırlıyor musun?","In a game you played with friends, can you remember a moment more fun than winning?"],
  ["Hangisi daha iyi bir arkadaş gezisi olur: tek mekânda bütün gün mü, sabahtan akşama üç durak mı?","Which makes for a better day with friends: spending it all in one place or making three stops?"],
  ["Arkadaşlarınla bir geziden dönüşte yanlışlıkla yanında getirdiğin bir şey oldu mu?","Have you ever accidentally brought something home from a trip with friends?"],
  ["Yalnızken yapmadığın, arkadaşlarınlayken bir şekilde hep yaptığın şey ne?","What's something you never do alone but somehow always do with friends?"],
  ["Uzun zamandır görmediğin bir arkadaşına sohbeti açmak için nasıl bir mesaj atarsın?","What would you text a friend you haven't seen in ages to get a conversation going?"],
  ["Bir arkadaşınla kurduğun, başkası duysa anlamayacağı küçük bir alışkanlık var mı?","Do you and a friend have a small habit that would make no sense to anyone else?"],
  ["Arkadaşlarının hayatında hangi tür yardımı gönüllü olarak üstlenirsin?","What kind of help do you happily volunteer to give your friends?"],
  ["Bir arkadaş buluşmasının güzel geçtiğini ertesi gün hangi ayrıntıdan anlarsın?","What little detail the next day tells you a get-together went well?"],
  ["Arkadaşlarınla ilgili unutmadığın en iyi sürpriz neydi?","What's the best surprise involving friends that you still remember?"],
  ["Bir arkadaşınla farklı hayat tempolarına geçince bağlantıda kalmayı nasıl kolaylaştırırsın?","How do you make it easier to stay in touch when you and a friend move at different paces in life?"],
  ["Bir arkadaşının yanında çekinmeden acemi olabildiğin bir şey var mı?","What's something you feel comfortable being a beginner at around a friend?"],
  ["Bir arkadaşından aldığın, başka kimse için aynı anlama gelmeyecek bir eşya var mı?","Is there something a friend gave you that wouldn't mean the same thing to anyone else?"],
  ["Sana göre ortak bir anıyı tekrar anlatmanın en güzel tarafı ne?","What's the best part of retelling a memory you share?"],
  ["Bir arkadaşınla aynı günün farklı ayrıntılarını hatırladığınız oldu mu? Neleri?","Have you and a friend ever remembered different details from the same day? What stood out to each of you?"],
  ["Yeni birini eski arkadaşlarınla tanıştırırken ortamı rahatlatmak için ne yaparsın?","What do you do to put people at ease when introducing someone new to old friends?"],
  ["Bir arkadaşlığın zamanla değişmesinin hangi tarafı sana iyi geliyor?","What's one thing you appreciate about a friendship changing over time?"],
  ["Bir arkadaşının yanında büyüdüğünü veya değiştiğini hangi küçük işaretten fark ettin?","What's a small sign that helped you notice you were growing or changing alongside a friend?"],
  ["Arkadaşlıkta birbirine alan açmak senin için günlük hayatta nasıl görünür?","What does giving each other space look like in your friendships day to day?"],
  ["Kendini yakın hissettiğin biriyle görüşemediğin uzun bir dönem bağı nasıl etkiledi?","How did a long stretch apart affect a friendship that mattered to you?"],
  ["Bir arkadaşının başarısını kutlarken ona gerçekten uygun olanı nasıl anlarsın?","When celebrating a friend's success, how do you know what kind of celebration would feel right for them?"],
  ["Arkadaşlarınla bir anlaşmazlıktan sonra yeniden rahat hissetmene ne yardımcı olur?","What helps you feel comfortable with friends again after a disagreement?"],
  ["Bir arkadaşının senden farklı bir yol seçmesi sana kendi yolun hakkında ne öğretti?","What has a friend's choice to take a different path taught you about your own?"],
  ["Uzun süren bir arkadaşlıkta söze dökülmesi sence en çok unutulan şey ne?","In a long friendship, what do you think people most often forget to say out loud?"],
  ["Bir arkadaşlığın sana yalnız başına öğrenemeyeceğin ne öğrettiğini düşünüyorsun?","What has a friendship taught you that you might not have learned on your own?"],
  ["Önümüzdeki yıllarda arkadaşlarına ayırdığın zamanın nasıl görünmesini istersin?","What would you like the time you spend with friends to look like in the coming years?"],
  ["Sohbet bitmeden önce arkadaşlıkla ilgili saklamak isteyeceğin bir cümle ne?","Before the conversation ends, what's one sentence about friendship you'd like to hold on to?"]
]);
const NIGHT = makeCards('night-', [
["Bir geceyi unutulmaz yapan şey sence plan mı, plansız çıkan bir an mı?","What makes a night unforgettable: the plan itself, or something nobody planned?"],
["Saat gece yarısı. Masadaki herkese bir şey ısmarlayacaksın. Ne söylersin?","It’s midnight and you’re ordering something for the whole table. What do you get?"],
["Bir şarkıyla bu akşamın havasını tamamen değiştirebilsen hangisini açardın?","If you could change the mood of this evening with one song, what would you play?"],
["Gece üçte açık olmasını isteyeceğin en tuhaf dükkân ne olurdu?","What’s the most unexpected shop you’d like to find open at 3 a.m.?"],
["Geç saatte arkadaşlarla tartışmaktan hiç sıkılmadığın, hiçbir önemi olmayan konu ne?","What completely unimportant topic could you happily debate with friends late into the night?"],
["Bu akşamı bir film sahnesine çevirsek kamera önce neyi gösterirdi?","If tonight were a scene in a film, what would the camera show first?"],
["Gece birinden gelen hangi tür mesaj seni gülümsetir?","What kind of late-night message would make you smile?"],
["Gündüz sıradan gelen ama hava kararınca bambaşka görünen bir yer biliyor musun?","Do you know a place that feels ordinary by day but completely different after dark?"],
["Bir geceliğine ışıkları söndürüp şehrin sadece seslerini duysak en çok hangi sesi merak ederdin?","If the city went dark for a night and you could only hear it, what sound would you listen for?"],
["Bir buluşma bitince eve anlatacak tek bir ayrıntı götürsen, ne tür bir şey olurdu?","If you took just one detail from a get-together home to tell someone about, what kind of detail would it be?"],
["Gecenin sonuna kimseyi yormayan bir saat ekleyebilseydin onu nasıl geçirirdin?","If you could add one extra hour to the night without anyone getting tired, how would you spend it?"],
["Gün boyunca üstlendiğin hangi rolü akşam olunca üzerinden atmak iyi geliyor?","What role do you play during the day that feels good to set aside at night?"],
["Sohbet iyice sakinleştiğinde konuşmayı mı, dinlemeyi mi daha çok seversin? Neden?","When a conversation settles into a quieter mood, do you prefer talking or listening? Why?"],
["İçini dökerken birinden öneri değil de sadece seni dinlemesini istediğini nasıl belli edersin?","When you're getting something off your chest, how do you let someone know you want them to listen rather than offer advice?"],
["Bir şakanın arkasına saklamadan söylemeyi sonradan öğrendiğin bir duygu var mı?","Is there a feeling you’ve learned to express without turning it into a joke first?"],
["Senin için iyi bir ev sahibi, misafirini o gecenin sonunda nasıl hissettirir?","At the end of an evening, how does a good host make their guests feel?"],
["Kimse görmeden yaptığın ve yine de gurur duyduğun küçük bir şey ne?","What’s something small you’ve done that nobody saw but you’re still proud of?"],
["Bir gece eve dönerken duyduğun, kokladığın ya da gördüğün hangi şey sana hemen evde olduğunu hissettirir?","On your way home at night, what sound, smell, or sight tells you that you’re home?"],
["İyi bir sohbetten çıkınca daha çok yeni bir düşünceyle mi, yeni bir duyguyla mı kalırsın?","After a really good conversation, are you more likely to leave with a new thought or a new feeling?"],
["Uykun gelmişken bile devam etmek istediğin sohbetleri diğerlerinden ayıran ne?","What makes some conversations worth staying up for even when you’re tired?"],
["Birine yaklaşmanın en doğal yolu sence birlikte konuşmak mı, birlikte bir şey yapmak mı?","What feels like the most natural way to get closer to someone: talking together or doing something together?"],
["Yanında acele etmek zorunda hissetmediğin insanların ortak yanı ne?","What do the people who make you feel like you don’t have to hurry have in common?"],
["Kimseye bir şey kanıtlaman gerekmediğini gerçekten hissetseydin hayatında neye daha çok yer açardın?","If you truly felt you had nothing to prove, what would you make more room for in your life?"],
["Geride bıraktığın bir hayalin sana yine de iyi gelmiş bir yanı var mı?","Is there a dream you let go of that still gave you something good?"],
["Bir şeyin bitmiş olmasıyla onu bırakmaya hazır olmak arasındaki farkı nasıl anlarsın?","How do you tell the difference between something being over and being ready to let it go?"],
["Hayatından bir akşamı kimseye anlatmadan yeniden yaşayabilseydin, nasıl bir akşam seçerdin?","If you could relive one evening of your life without telling anyone about it, what kind of evening would you choose?"],
["Şu sıralar henüz bir cevabın olmamasına izin vermek istediğin konu ne?","What’s something you’d like to let yourself not have an answer to for now?"],
["Yapılacak işler henüz bitmemişken dinlenmeni ne zorlaştırıyor?","What makes it hard for you to rest before everything is done?"],
["Sence birine iyi gelmek için onu tamamen anlamak şart mı?","Do you think you have to understand someone completely to be good for them?"],
["Hayatının hangi alanında “bu kadarı bana yeter” demek sana iyi gelirdi?","Where in your life would it feel good to say, “This is enough for me”?"],
["Hayatında son zamanlarda daha az yer kaplayan ama buna rağmen önemini kaybetmemiş bir şey ne?","What takes up less room in your life these days without mattering any less?"],
["Birine yakınlığını kelimeler olmadan göstermek istesen nasıl bir davranış seçerdin?","If you wanted to show someone you felt close to them without using words, what would you do?"],
["Bu geceden yarına bir karar değil de bir düşünce bırakacak olsan, ne bırakırdın?","If you could take one thought, rather than a decision, from tonight into tomorrow, what would it be?"]
]);
export const FOLLOW_UPS: Partial<Record<string, Record<Language,string>>> = {"q01":{"tr":"Az önce fikrimizin değiştiği konuları konuştuk. Eski fikrini savunan biriyle karşılaşsan ona ne sorardın?","en":"We talked about changing our minds. What would you ask someone who still sees it the way you used to?"},"q04":{"tr":"Yeni bir yerde ilk göze çarpan şeyleri konuşmuştuk. O ayrıntıyı birine gösterirken orası hakkında neyi fark etmesini isterdin?","en":"We talked about what catches your eye in a new place. If you pointed that detail out, what would you want someone to notice about the place?"},"q07":{"tr":"Sohbetin akmaya başladığı anı konuşmuştuk. Öyle bir anda normalde sormayacağın hangi soruyu sorabilirsin?","en":"We talked about what makes a conversation start flowing. At that point, what might you ask that you usually wouldn’t?"},"q10":{"tr":"İlk izlenimlerin nasıl yanıltabildiğini konuşmuştuk. İnsanlar seni biraz tanıyınca neyi fark etsin isterdin?","en":"We talked about how first impressions can be misleading. What would you like people to notice once they get to know you a little?"},"q12":{"tr":"Dinlendiğini hissettiren küçük hareketleri konuşmuştuk. ‘Seni dinliyorum’ demeden bunu hissettirmek için sen ne yaparsın?","en":"We talked about the little gestures that make you feel heard. How do you show someone you’re listening without saying it out loud?"},"q15":{"tr":"Son bir yılda kendimizde fark ettiğimiz şeyleri konuşmuştuk. Sende böyle bir farkındalık bir sonraki kararını nasıl değiştirebilir?","en":"We talked about things we noticed about ourselves this past year. How might one of those discoveries change your next decision?"}};
const WHAT_IF = makeCards('whatif-', [
  ["Mahallende yaptığın her şeyin bir fon müziği olsaydı, markete girerken ne çalardı?","If everything you did in your neighborhood had a soundtrack, what would play as you walked into the grocery store?"],
  ["Bir kafede siparişin içecek değil de bir ruh hali olsaydı, bugün menüden ne isterdin?","If you could order a mood instead of a drink at a café, what would you order today?"],
  ["Bir park bankına kendi yazdığın komik bir kullanım kılavuzu konsa, ilk maddesi ne olurdu?","If you wrote a funny instruction manual for a park bench, what would the first rule be?"],
  ["Bir akşam herkes evinden bir eşya getirip mini bir sergi açsa, sen ne getirirdin?","If everyone brought one thing from home to make a tiny exhibition, what would you bring?"],
  ["Yağmur yağınca açılan bir dükkânın olsa, orada ne satardın?","If you ran a shop that only opened when it rained, what would you sell?"],
  ["Günün en sıkıcı on dakikasına küçük bir sürpriz ekleyebilsen, ne eklerdin?","If you could add a little surprise to the dullest ten minutes of your day, what would it be?"],
  ["Bir hafta boyunca insanlara bir konuda bedava ders verebilsen, ilk dersin ne olurdu?","If you could teach people something for free for a week, what would your first lesson be?"],
  ["Sana bir masada her şeyi merak eden biriyle her şeye gülen biri arasında yer seçme hakkı verilse, kimin yanına otururdun?","If you could sit next to someone curious about everything or someone who laughs at everything, who would you sit beside?"],
  ["İnsanlar buluşmalara çiçek yerine bir ses getirse, sen nasıl bir ses getirirdin?","If people brought a sound instead of flowers when they got together, what sound would you bring?"],
  ["Günlük hayatta kimsenin ödül vermediği bir şeye kupa yapacak olsan, kupanın üstünde ne yazardı?","If you made a trophy for something no one gets credit for in daily life, what would it say?"],
  ["Bugünkü halin bir çizgi roman karesine sığsa, konuşma balonunda ne yazardı?","If you could fit yourself today into one comic panel, what would your speech bubble say?"],
  ["Bir arkadaşın “Sana destek olmak istiyorum ama nasıl bilmiyorum” dese, ona hangi küçük şeyi önerirdin?","If a friend said, “I want to support you, but I don’t know how,” what small thing would you suggest?"],
  ["Birlikte plan yaparken birinin senin yerine fark etmesini isteyeceğin tek ayrıntı ne olurdu?","When making plans together, what’s one detail you’d love someone else to notice so you don’t have to?"],
  ["Bir ay boyunca sadece içinden gelince “evet” desen, takviminde ilk ne değişirdi?","If you only said yes when you genuinely wanted to for a month, what would change first on your calendar?"],
  ["Fikrini söylemek için kusursuz cümleyi beklemesen, hangi tür sohbetlere daha erken katılırdın?","If you didn’t wait for the perfect words, what kinds of conversations would you join a little sooner?"],
  ["Tanıdığın biri senden bambaşka bir seçim yapsa, onun bakışını anlamak için ilk neyi merak ederdin?","If someone you know made a choice completely different from yours, what would you want to know to understand their side?"],
  ["Bir süredir görüşmediğin birine sebepsizce sesli mesaj atsan, ilk cümlen ne olurdu?","If you sent a voice note out of the blue to someone you haven’t seen in a while, what would you say first?"],
  ["Bir şeyde tekrar acemi olmayı seçsen, başlamayı senin için kolaylaştıracak şey ne olurdu?","If you chose to be a beginner again, what would make it easier to get started?"],
  ["Bir buluşmanın sonunda herkes “Bir dahaki sefere…” diye bir cümle kursa, seninki nasıl biterdi?","If everyone ended a get-together by saying “Next time…”, how would you finish that sentence?"],
  ["Bir arkadaşının başarı haberini onun sevdiği şekilde kutlamak istesen, kutlamayı nasıl seçerdin?","If you wanted to celebrate a friend’s good news the way they’d enjoy it, how would you decide what to do?"],
  ["Bir yanlış anlaşılmayı iki cümlede çözmen gerekse, ilk önce neyi netleştirirdin?","If you had two sentences to clear up a misunderstanding, what would you clarify first?"],
  ["Yeni bir ortama girince kimse ilk beş dakika kendini anlatmak zorunda olmasa, birlikte ne yapmak iyi gelirdi?","If no one had to introduce themselves in the first five minutes somewhere new, what would be a good thing to do together instead?"],
  ["Sevdiğin biri sana dürüst ama duyması zor bir şey söyleyecek olsa, bunu nasıl söylemesi aranızdaki güveni korurdu?","If someone close to you needed to tell you something honest but hard to hear, how could they say it without damaging your trust?"],
  ["Bir konuda anlaşamadığın biriyle yine de yakın kalmak istesen, neyin aynı kalmasını isterdin?","If you wanted to stay close to someone you disagreed with, what would you want to stay the same between you?"],
  ["Birine yardım etmekle kararı onun yerine vermek arasındaki çizgiyi, sen olsan nereye çizerdin?","Where would you draw the line between helping someone and deciding for them?"],
  ["Bir kararın güzel sonucu hiç ortaya çıkmasaydı bile, hangi durumda “yine aynı şeyi yapardım” derdin?","When would you say “I’d make the same choice again,” even if nothing good came of it?"],
  ["Kalabalık bir masada biri sözünü yarıda bıraksa, onu utandırmadan sözü ona nasıl geri verirdin?","If someone got cut off at a crowded table, how would you give them the floor back without putting them on the spot?"],
  ["Bir hatayı telafi etmek için “özür dilerim” demenin yanına tek bir davranış ekleyecek olsan, ne yapardın?","If you could add one action to the words “I’m sorry” to make things right, what would you do?"],
  ["Biri hayalindeki hayatı değil, sıradan bir salı gününü paylaşmak istese, o salının nasıl geçmesini isterdin?","If someone wanted to share an ordinary Tuesday with you rather than your dream life, what would you want that Tuesday to look like?"],
  ["Aynı cümle birine iltifat, diğerine baskı gibi gelse, sence farkı ne yaratırdı?","If the same comment felt like praise to one person and pressure to another, what might make it land differently?"],
  ["Sana yakıştığını düşündükleri bir rolü bırakma şansın olsa, yerine bir rol seçer miydin, yoksa o yeri boş mu bırakırdın?","If you could step out of a role people think suits you, would you choose a new one or leave the space open?"],
  ["İleride yakınlık kurma biçiminden sadece bir alışkanlığın değişmeden kalsa, hangisi kalsın isterdin?","If just one habit in the way you get close to people stayed the same over time, which one would you keep?"],
  ["Bu masadan bir soruyu alıp yarın başka birine soracak olsan, hangisini seçerdin?","If you could take one question from this table and ask someone else tomorrow, which would you pick?"]
]);
const BOYFRIEND = makeCards('askhim-', [
  ["Bizi bir komedi dizisine koysalar ilk bölümün adı ne olurdu?","If we were in a sitcom, what would the first episode be called?"],
  ["Benimle gülmekten cümleyi bitiremediğin bir an var mı?","When have we laughed so hard you couldn’t finish a sentence?"],
  ["Plansız bir akşamda ikimize nasıl bir mini macera uydururdun?","What little adventure would you dream up for us on an evening with no plans?"],
  ["Beni hangi günlük işte görünce “bunu tam onun gibi yapıyor” diyorsun?","What everyday thing do I do in a way that feels unmistakably like me?"],
  ["Birlikte açtığımız hayali bir dükkânın tabelasında ne yazardı?","What would the sign say on an imaginary shop we opened together?"],
  ["İlk buluşmamızdan hangi ayrıntıyı benim hatırlamadığımı düşünüyorsun?","What detail from our first date do you think I don’t remember?"],
  ["Sevdiğin bir şarkıyı bana ilk kez dinletecek olsan hangisini seçerdin?","If you could play me one of your favorite songs for the first time, which would you choose?"],
  ["En son neyi yaparken “bu ona da iyi gelirdi” diye beni düşündün?","When did you last think of me and go, “They’d enjoy this too”?"],
  ["Birlikte gittiğimiz hangi yere bu kez farklı bir saatte dönmek isterdin?","Which place we’ve been to together would you revisit at a different time of day?"],
  ["İkimizin ortak bir bahanesi olsa, en sık ne yapmak için kullanırdık?","If we had a go-to excuse, what would we use it to do most often?"],
  ["Bu hafta birbirimize atacağımız en neşeli mesaj neyle ilgili olurdu?","What would the cheeriest text we could send each other this week be about?"],
  ["Kendi başına vakit geçirmenle benden uzaklaşman arasındaki farkı bana nasıl anlatırsın?","How would you explain the difference between needing time to yourself and pulling away from me?"],
  ["Bir derdini anlatmaya başladığında, önce senden ne sormam iyi gelir?","When you start telling me what’s bothering you, what would you like me to ask first?"],
  ["Birlikte yeni bir şey öğrenirken benimle nasıl bir ekip olmak hoşuna gider?","When we’re learning something new together, how do you like us to work as a team?"],
  ["Sende fark edip de sesli söylememi istediğin bir çaba var mı?","Is there an effort you’d like me to notice and say something about?"],
  ["Bir planımız iptal olduğunda günün havasını ne kurtarır?","When our plans fall through, what turns the day around for you?"],
  ["Kendinle ilgili daha rahat konuşabildiğin yerler veya anlar hangileri?","Where or when is it easier for you to talk about yourself?"],
  ["İlişkimizde beraber yapmayı sevdiğin ama ayrı yapınca da iyi gelen bir şey ne?","What do you enjoy doing together that also feels good to do on your own?"],
  ["Senin için yardım istemek ne zaman kolaylaşıyor?","What makes it easier for you to ask for help?"],
  ["Birbirimizi görmediğimiz yoğun bir haftada sana yakın hissettiren ne olur?","During a busy week when we barely see each other, what helps you feel close to me?"],
  ["İkimizden birinin fikri değiştiğinde bunu söylemeyi ne kolaylaştırır?","What makes it easier for either of us to say we’ve changed our mind?"],
  ["Hayatında ilişkimizden bağımsız olarak korumak istediğin bir alan ne?","What part of your life would you want to protect as your own, separate from our relationship?"],
  ["Bir tartışmadan sonra konuşmaya hazır olduğunu nasıl anlamamı istersin?","After an argument, how would you like me to know when you’re ready to talk?"],
  ["Birlikte büyük bir karar verirken acele ettiğimizi sana ne belli eder?","What tells you we’re rushing when we’re making a big decision together?"],
  ["İkimizden biri zor bir dönemden geçerken diğerinin kendi hayatına da yer açması nasıl mümkün olur?","When one of us is going through a hard time, how can the other still make room for their own life?"],
  ["Bugünkü hayatımız değişse bile aramızda hangi alışkanlığı korumak isterdin?","Even if our lives changed, what habit between us would you want to keep?"],
  ["Bir anlaşmazlıktan sonra aynı fikirde olmadan birbirimizin yanında durmak nasıl görünürdü?","After a disagreement, what would it look like to stand by each other without sharing the same opinion?"],
  ["Seni korumaya çalışırken fark etmeden karar alan ben olursam, neyi farklı yapmamı istersin?","If I try to protect you and end up making the decision for you, what would you want me to do differently?"],
  ["İlişkimizi başkalarına nasıl anlattığımızla kendi aramızda yaşadığımız şey arasında neyi özel tutmak istersin?","What part of our relationship would you rather keep between us than talk about with other people?"],
  ["Yakın gelecekte birlikte almamız gerekebilecek hangi küçük kararı bugünden konuşmak işe yarardı?","What small decision we might face soon would be easier if we talked about it now?"],
  ["Bir kez yanlış okuduğum bir davranışını bugün bana nasıl açıklamak isterdin?","How would you explain something you did that I once read the wrong way?"],
  ["Şu an birbirimize daha çok vakit mi, daha az acele mi, yoksa başka bir şey mi lazım sence?","Do you think we need more time together, less rushing, or something else right now?"],
  ["Yarın ikimizin gününü kolaylaştıracak, bir dakikada yapabileceğimiz tek şey ne?","What’s one thing we could do in a minute that would make tomorrow easier for both of us?"]
]);
const GIRLFRIEND = makeCards('askher-', [
  ["İkimizin bir fotoğrafını çekmeden saklayabileceğin bir an hangisi olurdu?","What moment of us would you keep without needing to take a photo?"],
  ["Bana göre çok normal olan ama sende gülümseme yaratan bir huyum ne?","What habit of mine feels completely normal to me but makes you smile?"],
  ["Birlikte bir günü yeniden planlasan hangi ayrıntıyı aynen bırakırdın?","If you planned one of our days together all over again, what detail would you leave exactly as it was?"],
  ["Sana “hazırlan, bir yere gidiyoruz” desem nasıl bir sürprizi seversin?","If I said, “Get ready, we’re going somewhere,” what sort of surprise would you enjoy?"],
  ["İkimizin arasındaki bir kelimeyi sözlüğe eklesek tanımına ne yazardın?","If a word we use between us made it into a dictionary, what would its definition be?"],
  ["Benimle bir saatliğine başka bir döneme gidebilsen hangi yıla uğrardın?","If you could take me to another time for an hour, what year would we visit?"],
  ["Kendi dünyandan bana göstermek istediğin, henüz birlikte gitmediğimiz bir yer neresi?","Where’s a place from your own life you’d like to show me that we haven’t visited together yet?"],
  ["Birlikte yaptığımız en iyi “iyi ki planlamamışız” anı neydi?","What’s our best “I’m glad we didn’t plan that” moment?"],
  ["Bana en çok hangi konuda “bunu denesen seversin” dersin?","What’s one thing you’d tell me, “I think you’d like it if you tried it”?"],
  ["İkimize bir pazar geleneği uydursan adı ne olurdu?","What would you call a Sunday tradition you invented for us?"],
  ["Bir günümüzü üç küçük sesle anlatsan hangilerini seçerdin?","If you told the story of one of our days with three little sounds, which would you choose?"],
  ["Sana bir şey anlatırken hangi anda gerçekten fikrini merak ettiğimi hissediyorsun?","When I’m telling you something, what makes you feel I genuinely want to know what you think?"],
  ["Birlikte sessiz kaldığımız bir anı senin için güzel yapan ne?","What makes a quiet moment together feel good to you?"],
  ["Sevindirici bir haber aldığında sana eşlik etmenin en güzel yolu ne?","When you get good news, how would you like me to share the moment with you?"],
  ["Sana bir iltifat ettiğimde, onu sıradan bir söz olmaktan çıkaran ne?","When I give you a compliment, what makes it feel like more than a nice thing to say?"],
  ["Birlikte geçireceğimiz vaktin gerçekten bize ait hissettirmesi için neye ihtiyacın olur?","What makes the time we spend together feel like it really belongs to us?"],
  ["Bir konuda cesaret aradığında seni yüreklendirmem mi, yanında beklemem mi daha iyi gelir? Yoksa başka bir şey mi?","When you’re looking for courage, would you rather I cheer you on, stay beside you, or do something else?"],
  ["İlişkimizde hoşuna giden ama kolayca fark edilmeden geçen bir ayrıntı ne?","What do you love about our relationship that’s easy to overlook?"],
  ["Gün içinde birbirimizden haber alma konusunda sana en rahat gelen düzen nasıl olurdu?","What would feel like an easy rhythm for checking in with each other during the day?"],
  ["Bir şeyi tek başına başarmanın tadını çıkarmak istediğinde sana nasıl alan açabilirim?","How can I give you room to enjoy achieving something on your own?"],
  ["Bazen nazik olmakla net olmak arasında kaldığımızda hangisine daha çok ihtiyaç duyarsın?","When we’re torn between being gentle and being direct, which do you usually need more?"],
  ["Birlikte gülüp geçtiğimiz bir şeyin aslında önemli olduğunu sana ne hissettirir?","What tells you that something we laugh off actually matters to you?"],
  ["Geleceğe dair hayallerimiz farklılaştığında, konuşmaya hangi küçük soruyla başlamak iyi olurdu?","If our hopes for the future start to differ, what small question would be a good place to begin?"],
  ["Bir alışkanlığımız sana artık iyi gelmezse bunu söylemeni ne kolaylaştırır?","If one of our habits stopped feeling good to you, what would make it easier to tell me?"],
  ["İkimiz de yorgunken üzerimize düşenleri paylaşmanın adil geldiğini nasıl anlarız?","When we’re both tired, how can we tell if the way we share responsibilities feels fair?"],
  ["Bir davranışımın niyeti iyi ama etkisi kötü olduğunda, bunu nasıl ele almamı istersin?","If I mean well but something I do hurts, how would you like me to handle it?"],
  ["Birlikte büyürken birbirimizde neyin değişmesine en çok alan açmak isterdin?","As we grow together, what would you most want us to give each other room to change?"],
  ["Senin için güzel bir ortak gelecek nasıl görünüyor; bunun hangi kısmı özellikle sana ait olmalı?","What does a good future together look like to you, and what part should still feel entirely yours?"],
  ["Dışarıdan gelen bir beklentiyle ikimizin istediği şey çatışırsa, neyi önce konuşmak istersin?","If outside expectations clash with what we want, what would you want to talk about first?"],
  ["Aramızda konuşulmadan kaldığında gereğinden fazla büyüyebilecek hangi küçük şey var?","What little thing could take up more space than it needs to if we leave it unsaid?"],
  ["Bana “hayır” dediğinde bile yakınlığımızın değişmediğini sana nasıl hissettirebilirim?","How can I show you that saying no to me doesn’t change how close we are?"],
  ["Birlikte daha çok hatırlamak mı, daha çok yeni şey yaşamak mı istersin; şu sıralar niye?","Right now, would you rather revisit more memories together or make new ones, and why?"],
  ["Bu sohbeti kapatırken birbirimizden yapmasını isteyeceğimiz şey değil, birbirimize teşekkür edeceğimiz şey ne olurdu?","As we end this conversation, what could we thank each other for instead of asking for anything?"]
]);
const FAMILY_ALBUM = makeCards('family-', [
  ["Eski aile fotoğraflarında en komik ayrıntı hangisi?", "What is the funniest detail in an old family photo?"],
  ["Evde birinin ayak sesinden kim olduğunu anlayabilir miydin?", "Could you tell who was coming by their footsteps at home?"],
  ["Aile soframızın en çok duyulan cümlesi ne?", "What sentence comes up most often around our family table?"],
  ["Çocukken evde hangi işi yapmayı bir oyun gibi görürdün?", "What chore felt like a game when you were a child?"],
  ["Aileden birinin hangi tarifini öğrenmek isterdin?", "Whose recipe in the family would you like to learn?"],
  ["Çocukluk evini tek bir kokuyla anlatsan hangisini seçerdin?", "What one smell would you use to describe your childhood home?"],
  ["Evde hangi eşyanın bütün aileyi tanıdığını söyleyebiliriz?", "Which object at home has been around long enough to know us all?"],
  ["Bir aile gezisinin en çok anlatılan aksiliği neydi?", "Which mishap from a family trip gets retold the most?"],
  ["Ailede kim bir hikâyeyi her anlatışında yeni bir ayrıntı ekler?", "Who adds a new detail every time they tell a story?"],
  ["Çocukken bir bayramın başladığını sana ne haber verirdi?", "What made a holiday feel like it had officially begun as a child?"],
  ["Bir aile fotoğrafını yeniden çeksek hangisini canlandırırdın?", "Which family photo would you choose to recreate?"],
  ["Büyüdüğünü ilk ne zaman aileden birinin davranışında fark ettin?", "When did the way someone in the family treated you first make you feel grown up?"],
  ["Evde kendini rahat hissettiğin köşe neresiydi?", "Where was your favorite spot to feel at ease at home?"],
  ["Aileden sana geçtiğini fark ettiğin güzel bir alışkanlık ne?", "What good habit have you noticed you picked up from family?"],
  ["Küçükken bir aile büyüğüne neyi sormak isterdin?", "What would you have liked to ask an older relative as a child?"],
  ["Sonradan anlamını fark ettiğin sıradan bir aile anı hangisi?", "Which ordinary family moment became meaningful to you later?"],
  ["Bir aile buluşmasında daha çok hangi konuyu konuşmak isterdin?", "What would you like us to talk about more at family gatherings?"],
  ["Zor bir günde aileden kimin hangi küçük davranışı aklında kaldı?", "What small gesture from a family member stayed with you after a hard day?"],
  ["Ailemizde en doğal şekilde yardım istemeyi kimden öğrendin?", "Who in the family taught you how to ask for help naturally?"],
  ["Aile içinde sana verilen hangi tavsiyeyi yıllar sonra anladın?", "What piece of family advice made sense only years later?"],
  ["Ailede kimin çocukluğundan bir günü görmek isterdin?", "Whose childhood would you like to see for a day?"],
  ["Ailece yeniden vakit ayırmak istediğin sıradan bir etkinlik ne?", "What ordinary activity would you like us to make time for again as a family?"],
  ["Bir aile hikâyesini gelecek kuşağa anlatacak olsan hangisini seçerdin?", "Which family story would you pass on to the next generation?"],
  ["Ailende her kuşağın farklı anladığı bir değer hangisi?", "What value does each generation in your family understand differently?"],
  ["Aileden sana kalan hangi alışkanlığı kendi hayatına göre değiştirdin?", "Which family habit have you adapted to suit your own life?"],
  ["Aile içinde anlaşmazlık olduğunda yeniden konuşmayı ne kolaylaştırır?", "What makes it easier to talk again after a family disagreement?"],
  ["Bir yakınına daha önce söylemediğin ne için teşekkür ederdin?", "What would you thank a relative for that you have never mentioned before?"],
  ["Ailede herkesin sözünü tamamlayabildiği bir sohbet nasıl olurdu?", "What would a family conversation look like if everyone could finish their thoughts?"],
  ["Bir aile geleneğini daha çok kişiye yer açacak şekilde nasıl değiştirirdin?", "How would you change a family tradition to make room for more people?"],
  ["Aileden aldığın hangi desteği sen de bir başkasına vermek istersin?", "What support you received from family would you like to offer someone else?"],
  ["Sence ailede birine alan tanımak günlük hayatta nasıl görünür?", "What does giving a relative space look like in everyday life?"],
  ["İleride aile buluşmalarımızdan en çok hangi duyguyu hatırlamak istersin?", "What feeling would you most like to remember from our family gatherings years from now?"],
  ["Bugünden başlayarak aileye katabileceğin küçük bir gelenek ne?", "What small family tradition could you start today?"],
]);
const TRAVEL_COMPANIONS = makeCards('travel-', [
  ["Bir yolculuğun ilk saati için hangi şarkıyı seçerdin?", "What song would you pick for the first hour of a trip?"],
  ["Trende cam kenarında olsan dışarıda en çok neyi izlerdin?", "What would you look out for from a train window seat?"],
  ["Bir mola yerinde herkes için hangi atıştırmalığı alırsın?", "What snack would you buy for everyone at a rest stop?"],
  ["Bir yere varınca önce pazarını mı, sahilini mi, ara sokaklarını mı gezersin?", "When you arrive somewhere, would you explore its market, waterfront, or side streets first?"],
  ["Haritada sadece adına bakarak hangi yerde dururdun?", "Where would you stop based only on its name on a map?"],
  ["Yanına aldığın en beklenmedik işe yarayan eşya neydi?", "What is the most unexpectedly useful thing you have packed?"],
  ["Birlikte çıkacağımız bir gezinin fotoğraf albümüne ne ad verirdin?", "What would you call the photo album from a trip we took together?"],
  ["Bir şehirde tek öğünün olsa ne ararsın?", "If you had time for only one meal in a city, what would you look for?"],
  ["Bir yerin tabelalarından mı, seslerinden mi daha çok şey öğrenirsin?", "Do you learn more about a place from its signs or its sounds?"],
  ["Bir günlüğüne hangi ulaşım aracını denemek isterdin?", "What form of transport would you like to try for a day?"],
  ["Hava bozduğunda geziyi kurtaracak planın ne?", "What is your backup plan when the weather spoils an outing?"],
  ["Bir yolculuğu hatırladığında önce kim aklına geliyor?", "Who comes to mind first when you remember a trip?"],
  ["Bir yeri sevdiğini ilk hangi küçük ayrıntıdan anlarsın?", "What small detail first tells you that you like a place?"],
  ["Gezide plan yapmayı mı, planı birine bırakmayı mı daha rahat bulursun?", "On a trip, are you more comfortable making plans or letting someone else handle them?"],
  ["Bir yabancının yolculuğunu kolaylaştırdığı bir anı hatırlıyor musun?", "Do you remember a time a stranger made your journey easier?"],
  ["Bir yol arkadaşının gününü güzelleştirmek için ne yaparsın?", "What do you do to make a travel companion’s day better?"],
  ["Gittiğin bir yerde gördüğün hangi alışkanlığı eve taşımak isterdin?", "What habit from a place you visited would you like to bring home?"],
  ["Kaybolduğunda yardımı en rahat nasıl istersin?", "How do you feel most comfortable asking for directions when you get lost?"],
  ["Bir yolculuğu planlarken kendine ne kadar boş zaman bırakırsın?", "How much unplanned time do you leave yourself on a trip?"],
  ["Bir gezide herkesten ayrı bir saat geçirecek olsan ne yapardın?", "What would you do with an hour away from the group on a trip?"],
  ["Bir yere dönmek istemene mekân mı, oradaki insanlar mı daha çok neden olur?", "What makes you want to return more, the place itself or the people you met there?"],
  ["Şu an bir yere gitmekten çok nasıl bir gün geçirmeye ihtiyacın var?", "What kind of day do you need right now, wherever you spend it?"],
  ["Bir yolculuk evin hakkında sana neyi yeniden fark ettirdi?", "What did a trip help you notice again about home?"],
  ["Grupta herkesin farklı bir şey istediği bir günde nasıl ortak karar alırsın?", "How would you make a group decision on a day when everyone wants something different?"],
  ["Uzun bir yol sana düşünmek için hangi konuyu açar?", "What does a long journey give you space to think about?"],
  ["Bir yere turist gibi görünme kaygısı olmadan gitsen neyi farklı yapardın?", "What would you do differently somewhere if you did not mind looking like a tourist?"],
  ["Bir mekânı iyi tanıdığını söylemek için orada neler yaşamış olman gerekir?", "What would you need to experience before saying you know a place well?"],
  ["Bir yol arkadaşının sınırlarını daha baştan nasıl öğrenmek istersin?", "How would you like to learn a travel companion’s limits before setting out?"],
  ["Bir geziyi güzel yapan anları nasıl olup da planın dışına çıkarıyoruz?", "Why do the best moments of a trip often happen outside the plan?"],
  ["Bir yerden giderken ardında hangi küçük iyiliği bırakmak isterdin?", "What small kindness would you like to leave behind when you go?"],
  ["Bir yolculuktan önceki kendine, döndükten sonra ne söylemek isterdin?", "What would you tell your pre-trip self after coming home?"],
  ["Bir yere bir daha gidemeyeceğini bilsen orada bir günü nasıl geçirirdin?", "How would you spend a day somewhere if you knew you could never return?"],
  ["Bu yolculuk bitince eve hangi hikâyeyi götürmek isterdin?", "What story would you like to take home when this trip ends?"],
]);
export const DECKS: Record<DeckId, Deck> = {
  [CLASSIC_DECK_ID]: {id:CLASSIC_DECK_ID,title:{tr:'Klasik Deste',en:'Classic Deck'},description:{tr:'Hafif başlar, derine iner.',en:'Starts light, goes deeper.'},tint:'#F4CED7',cards:CLASSIC_CARDS},
  'first-impressions': {id:'first-impressions',title:{tr:'İlk Tanışma',en:'First Impressions'},description:{tr:'Yeni tanıştıklarınla buzları kır.',en:'Break the ice with someone new.'},tint:'#F6E6B6',cards:FIRST},
  'among-friends': {id:'among-friends',title:{tr:'Arkadaş Arası',en:'Among Friends'},description:{tr:'Ortak anıları yeniden aç.',en:'Revisit the stories you share.'},tint:'#DDE9D8',cards:FRIENDS},
  'after-hours': {id:'after-hours',title:{tr:'Gece Sohbeti',en:'After Hours'},description:{tr:'Gece uzayınca konuşulanlar.',en:'For when the conversation goes past midnight.'},tint:'#EAE1F4',cards:NIGHT},
  'what-if': {id:'what-if',title:{tr:'Ya Öyle Olsaydı?',en:'What If?'},description:{tr:'Bir ihtimal hayal et. Seçiminin hikâyesini anlat.',en:'Imagine a different possibility and tell the story behind your choice.'},tint:'#DDE8F4',cards:WHAT_IF},
  'ask-boyfriend': {id:'ask-boyfriend',title:{tr:'Erkek Arkadaşına Sor',en:'Ask Your Boyfriend'},description:{tr:'Ortak anılardan başlayıp destek, alan ve geleceği konuşun.',en:'Start with shared memories, then talk about support, space, and the future.'},tint:'#E5DFEF',cards:BOYFRIEND,couple:true},
  'ask-girlfriend': {id:'ask-girlfriend',title:{tr:'Kız Arkadaşına Sor',en:'Ask Your Girlfriend'},description:{tr:'Küçük sürprizlerden başlayıp birbirinizi nasıl duyduğunuzu keşfedin.',en:'Start with little surprises, then explore what helps you feel heard.'},tint:'#F2DAD5',cards:GIRLFRIEND,couple:true},
  'family-album': {
    id: 'family-album',
    title: {tr:'Aile Albümü',en:'Family Album'},
    description: {tr:'Aile anılarından bugüne uzanan bir sohbet.',en:'A conversation from shared family memories to the present.'},
    tint: '#F3DFCB',
    cards: FAMILY_ALBUM,
  },
  'travel-companions': {
    id: 'travel-companions',
    title: {tr:'Yol Arkadaşları',en:'Travel Companions'},
    description: {tr:'Yolculukların küçük ayrıntılarını ve büyük hikâyelerini paylaş.',en:'Share the small details and big stories from your travels.'},
    tint: '#D8EBE8',
    cards: TRAVEL_COMPANIONS,
  },
};
const ALL_CARDS = DECK_IDS.flatMap(id=>DECKS[id].cards);
export function isDeckId(value: unknown): value is DeckId { return typeof value === 'string' && DECK_IDS.some(id=>id===value); }
export function deckForCard(id: string): Deck | undefined { return DECK_IDS.map(key=>DECKS[key]).find(deck=>deck.cards.some(card=>card.id===id)); }

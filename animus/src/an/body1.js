// Body regions, part 1. One block per signal: @id crop {pose} then six lines "English | Türkçe": name, what you see, may mean, may also be, check next, memory hook.
export default String.raw`
#head | Head | Baş | The way the head is held shows interest, doubt and standing. | Başın duruşu ilgiyi, şüpheyi ve kişinin kendini nereye koyduğunu gösterir.
@h-tilt head {"tilt":"left"}
Head tilted to one side | Baş yana eğik
The head leans toward a shoulder and one side of the neck shows. | Baş omza doğru eğilir, boynun bir yanı açılır.
Interest and listening; the person feels no threat. | İlgi ve dinleme; kişi tehdit hissetmiyor.
A habit, a stiff neck, or trouble hearing on one side. | Alışkanlık, boyun tutulması ya da bir kulağın az duyması.
Do the eyes stay on you and does the face move with your story? | Gözler sende kalıyor mu, yüz anlattığınla birlikte değişiyor mu?
An open neck is an open ear. | Açık boyun, açık kulak.
@h-down head {"head":"down","brow":"down","gaze":"up"}
Head lowered, looking from below | Baş öne eğik, alttan bakış
The chin drops and the eyes look at you from under the brows. | Çene iner, gözler kaşların altından sana bakar.
A critical or unconvinced attitude. | Eleştiren ya da ikna olmamış bir tutum.
Tiredness, bright light, reading over glasses. | Yorgunluk, güçlü ışık, gözlüğün üstünden bakma.
Ask what they think and see whether the head comes up. | Ne düşündüğünü sor, başın kalkıp kalkmadığına bak.
Head down, judge in town. | Baş aşağı, yargıç başında.
@h-up head {"head":"up","mouth":"calm"}
Chin raised | Çene yukarıda
The chin lifts and the person looks down the nose. | Çene kalkar, kişi burnunun üstünden bakar.
Feeling above the situation, or pride. | Kendini durumun üstünde görme ya da gurur.
Height difference, glasses with two lenses. | Boy farkı, çift odaklı gözlük.
Compare with how they hold the head with others. | Başkalarıyla konuşurken başını nasıl tuttuğuyla karşılaştır.
Chin up, bar up. | Çene kalktı, çıta kalktı.
@h-nod head {"mouth":"calm","brow":"up"}
Slow nods or quick nods | Yavaş ya da hızlı baş sallama
Slow nods come in the rhythm of your sentences; quick ones run ahead of them. | Yavaş sallama cümlelerinin ritmindedir, hızlısı cümlenin önüne geçer.
Slow: go on, I am with you. Quick: I have got it, or it is my turn. | Yavaş: devam et, seninleyim. Hızlı: anladım ya da sıra bende.
In many people a nod means only "I hear you", not "I agree". | Birçok kişide baş sallama "duyuyorum" demektir, "katılıyorum" değil.
Stop talking after quick nods and see whether they start. | Hızlı sallamadan sonra sus, konuşmaya başlıyor mu bak.
Slow nod: road. Quick nod: exit. | Yavaş sallama yol, hızlı sallama çıkış.
@h-turtle head {"sh":"up","head":"down","mouth":"tight"}
The turtle: head between raised shoulders | Kaplumbağa: baş, kalkan omuzların arasında
The shoulders rise and the neck disappears. | Omuzlar kalkar, boyun kaybolur.
Wanting to be smaller: fear, embarrassment or a sudden loss of confidence. | Küçülme isteği: korku, utanma ya da güvenin birden düşmesi.
Cold weather, a loud noise. | Soğuk hava, yüksek bir ses.
What was said in the second before? | Bir saniye önce ne söylendi?
No neck, no nerve. | Boyun kayboldu, cesaret kayboldu.
@h-shake head {"mouth":"smile","gaze":"left"}
Shaking the head while saying yes | Evet derken başı iki yana sallama
The words agree, the head makes a small no. | Sözler onaylar, baş küçük bir hayır yapar.
Words and body do not match; a doubt may be left. | Söz ile beden uyuşmuyor; içeride bir çekince kalmış olabilir.
Amazement ("incredible!") also shakes the head. | Hayret ("inanılmaz!") de başı sallatır.
Ask an easy question: "What would make this better?" | Kolay bir soru sor: "Bunu ne daha iyi yapardı?"
When mouth and head disagree, ask again. | Ağızla baş ayrı düşerse bir daha sor.

#face | Face and expressions | Yüz ve ifadeler | Seven basic expressions, and how a real one differs from a made one. | Yedi temel ifade ve gerçeğin yapmacıktan farkı.
@f-happy head {"mouth":"wide","eyes":"narrow","brow":"calm"}
Real joy | Gerçek sevinç
The cheeks rise and small lines form beside the eyes. | Yanaklar kalkar, gözlerin yanında ince çizgiler oluşur.
Pleasure that is really felt. | Gerçekten duyulan bir keyif.
Some people can make the eye lines on purpose. | Bazı insanlar göz çizgilerini isteyerek de yapabilir.
Does it fade slowly, or switch off at once? | Yavaşça mı sönüyor, birden mi kapanıyor?
Real joy reaches the eyes. | Gerçek sevinç göze kadar çıkar.
@f-sad head {"mouth":"down","brow":"sad","gaze":"down"}
Sadness | Üzüntü
The inner ends of the brows go up, the lip corners go down, the gaze drops. | Kaşların iç uçları kalkar, dudak köşeleri iner, bakış düşer.
Loss, disappointment, feeling helpless. | Kayıp, hayal kırıklığı, çaresizlik.
Tiredness can look similar. | Yorgunluk da buna benzer.
Give room before you give advice. | Öğüt vermeden önce yer aç.
Inner brows make a small roof of sorrow. | Kaşların iç ucu küçük bir hüzün çatısı kurar.
@f-anger head {"mouth":"tight","brow":"down","eyes":"wide"}
Anger | Öfke
The brows come down and together, the eyes harden, the lips press or square. | Kaşlar aşağı ve ortaya iner, gözler sertleşir, dudaklar sıkılır.
Something is in the way, or a line was crossed. | Bir şey engelliyor ya da bir sınır aşıldı.
Hard thinking and strong light also lower the brows. | Yoğun düşünme ve güçlü ışık da kaşları indirir.
Look at the lips: concentration rarely presses them for long. | Dudaklara bak: dikkat onları uzun süre sıktırmaz.
Low brows, tight lips: heat inside. | Alçak kaş, sıkı dudak: içeride ateş.
@f-fear head {"mouth":"open","brow":"sad","eyes":"wide"}
Fear | Korku
The brows go up and together, the upper lids lift, the mouth pulls sideways. | Kaşlar yukarı ve ortaya gider, üst kapaklar kalkar, ağız yana gerilir.
A threat is felt, real or imagined. | Gerçek ya da hayali bir tehdit hissediliyor.
Fear shows fear, not guilt: an innocent person can fear not being believed. | Korku suçu değil korkuyu gösterir: masum kişi de inanılmamaktan korkar.
What could they lose here? | Burada neyi kaybedebilir?
Wide eyes look for the way out. | Açılan göz çıkış arar.
@f-surprise head {"mouth":"open","brow":"up","eyes":"wide"}
Surprise | Şaşkınlık
Raised curved brows, open eyes, loose jaw, for about a second. | Kalkık kavisli kaşlar, açık gözler, gevşek çene; bir saniye kadar.
Something unexpected happened. | Beklenmedik bir şey oldu.
Held for many seconds, it is usually acted or a joke. | Saniyelerce sürüyorsa çoğu zaman oyun ya da şakadır.
Which feeling follows? The second one says more. | Ardından hangi duygu geliyor? İkincisi daha çok şey söyler.
Real surprise is the shortest guest. | Gerçek şaşkınlık en kısa kalan misafirdir.
@f-disgust head {"mouth":"down","brow":"down","nostril":1,"eyes":"narrow"}
Disgust | İğrenme
The nose wrinkles and the upper lip rises. | Burun kırışır, üst dudak kalkar.
Rejecting a taste, a smell, an idea or a behaviour. | Bir tadı, kokuyu, fikri ya da davranışı reddetme.
Bright sun and a cold also wrinkle the nose. | Güneş ve nezle de burnu kırıştırır.
What exactly did they look at when it came? | O anda tam olarak neye bakıyordu?
The nose closes the door. | Burun kapıyı kapatır.
@f-contempt head {"mouth":"smirk","eyes":"narrow"}
Contempt | Küçümseme
Only one corner of the mouth tightens and rises. | Ağzın yalnız bir köşesi gerilip kalkar.
Feeling better or cleverer than the other. | Karşısındakinden üstün ya da daha akıllı hissetme.
A crooked smile can be a habit, or shyness. | Çarpık gülüş alışkanlık ya da utangaçlık olabilir.
Is it always there, or only after one sentence? | Hep mi var, yoksa yalnız bir cümleden sonra mı geldi?
One corner looks down on two. | Tek köşe, ikisine tepeden bakar.
@f-fake head {"mouth":"smile","eyes":"wide","brow":"calm"}
A made smile | Yapılmış gülümseme
Only the mouth moves; the eyes stay the same, often one side is stronger. | Yalnız ağız oynar, gözler değişmez, çoğu zaman bir taraf daha güçlüdür.
Politeness. It is a social tool, not a lie. | Nezaket. Sosyal bir araçtır, yalan değildir.
Photos, work roles, a tooth problem. | Fotoğraf, iş rolü, diş sorunu.
Cover the mouth in your mind: do the eyes smile? | Aklından ağzı kapat: gözler gülüyor mu?
Cover the mouth, ask the eyes. | Ağzı kapat, göze sor.
@f-micro head {"mouth":"tight","brow":"sad","eyes":"wide"}
A flash of expression | Bir anlık ifade
An expression appears and is gone in less than half a second. | Bir ifade belirir, yarım saniyeden kısa sürede kaybolur.
A feeling the person hides, or has not noticed yet. | Kişinin gizlediği ya da henüz fark etmediği bir duygu.
You only learn that there is a feeling, never why. | Yalnız bir duygunun olduğunu öğrenirsin, nedenini asla.
Return to the topic later, gently, and see if it comes again. | Konuya sonra, yumuşakça dön; yine geliyor mu bak.
You saw the spark, not the cause of the fire. | Kıvılcımı gördün, yangının nedenini değil.

#eyes | Eyes and brows | Gözler ve kaşlar | Contact, blinking, pupils, brows, and what eye direction does not tell you. | Göz teması, kırpma, göz bebeği, kaş ve bakış yönünün söylemedikleri.
@e-contact head {"gaze":""}
How much eye contact | Göz temasının ölçüsü
Most people look more while listening than while speaking. | Çoğu kişi dinlerken, konuşurkenkinden daha çok bakar.
More contact than their usual: interest, or a challenge. Less: load or discomfort. | Kendi normalinden fazlası: ilgi ya da meydan okuma. Azı: yük ya da rahatsızlık.
Culture, shyness and autism change it a lot. Looking away does not show lying. | Kültür, utangaçlık ve otizm bunu çok değiştirir. Göz kaçırma yalanı göstermez.
Learn their normal in easy talk first. | Önce kolay sohbette normalini öğren.
Measure against them, not against you. | Kendine göre değil, ona göre ölç.
@e-blink head {"eyes":"closed"}
Blink rate | Göz kırpma hızı
Count for 15 seconds and multiply by four, or just notice a jump. | 15 saniye say, dörtle çarp; ya da yalnız sıçramayı fark et.
Faster than usual: stress or load. Slower: strong attention. | Normalinden hızlı: stres ya da yük. Yavaş: güçlü dikkat.
Dry air, contact lenses, screens and allergy speed it up. | Kuru hava, lens, ekran ve alerji hızlandırır.
Which topic was on the table when it changed? | Değiştiğinde masada hangi konu vardı?
Blink is a pulse you can see. | Kırpma, gözle görülen nabızdır.
@e-block head {"eyes":"closed","brow":"calm","head":"up"}
Long blink: shutting the view | Uzun kırpma: görüşü kapatma
The lids stay down for a second or more while someone speaks. | Biri konuşurken göz kapakları bir saniye ya da daha uzun kapalı kalır.
Boredom, displeasure, or wanting a pause. | Sıkılma, hoşlanmama ya da ara isteği.
Tired or dry eyes; concentration on a sound. | Yorgun ya da kuru göz; sese odaklanma.
Change the pace or ask a question, then look again. | Tempoyu değiştir ya da soru sor, sonra yeniden bak.
A curtain falls when the show is long. | Oyun uzarsa perde iner.
@e-pupil head {"eyes":"wide","mouth":"smile"}
Pupils grow or shrink | Göz bebeği büyür ya da küçülür
The dark centre changes while the light stays the same. | Işık aynı kalırken ortadaki siyah nokta değişir.
Bigger: arousal, interest or effort. The kind of feeling is not visible. | Büyüme: uyarılma, ilgi ya da zihinsel çaba. Duygunun türü görünmez.
Light is the strongest cause by far; medicine also works. | En güçlü neden açık farkla ışıktır; ilaçlar da etkiler.
Use it only when nothing in the light changed. | Yalnız ışık değişmediyse dikkate al.
First the lamp, then the heart. | Önce lamba, sonra kalp.
@e-brow head {"brow":"up","mouth":"smile"}
Eyebrow flash | Kaş selamı
Both brows jump up and return in a blink. | İki kaş bir anda kalkıp iner.
Greeting: I have seen you, I come in peace. | Selam: seni gördüm, iyi niyetliyim.
Also marks a word, or surprise. | Bir kelimeyi vurgulamak ya da şaşkınlık da olabilir.
Return it with a small smile and watch the answer. | Küçük bir gülümsemeyle karşılık ver, cevabı izle.
Brows up, door open. | Kaş kalktı, kapı açıldı.
@e-side head {"gaze":"left","brow":"calm","mouth":"smile"}
Sideways glance | Yandan bakış
The head stays, only the eyes go to you. | Baş yerinde kalır, yalnız gözler sana gelir.
With a smile and raised brows: interest. With low brows: doubt. | Gülümseme ve kalkık kaşla: ilgi. İnik kaşla: şüphe.
Something moved next to you. | Yanında bir şey hareket etmiştir.
Read the brows and mouth together with it. | Kaşı ve ağzı onunla birlikte oku.
The eyes ask, the brows give the tone. | Göz sorar, tonu kaş verir.
@e-dart head {"gaze":"right","eyes":"wide"}
Eyes that jump around | Gözlerin oradan oraya gitmesi
The gaze moves between people, doors and phone. | Bakış insanlar, kapı ve telefon arasında dolaşır.
Wanting a way out, or feeling unsafe. | Çıkış arama ya da güvende hissetmeme.
A busy room, waiting for someone, attention style. | Kalabalık yer, birini bekleme, dikkat biçimi.
Where do the feet point? | Ayaklar nereye dönük?
Eyes on the exits, mind on the street. | Göz kapıda, akıl sokakta.
@e-myth head {"gaze":"up"}
Eye direction and lying | Bakış yönü ve yalan
The eyes go up, left or right while thinking. | Düşünürken gözler yukarı, sola ya da sağa gider.
Only that the person is thinking or remembering. | Yalnız kişinin düşündüğünü ya da hatırladığını gösterir.
The rule "right means lie" was tested in 2012 and failed. | "Sağa bakan yalan söyler" kuralı 2012'de sınandı ve tutmadı.
Compare with where they look on easy questions. | Kolay sorularda nereye baktığıyla karşılaştır.
The eye looks for a memory, not for a lie. | Göz anı arar, yalan değil.

#mouth | Mouth and lips | Ağız ve dudaklar | Lips react early, before a person finds the words. | Dudaklar, kişi söz bulmadan önce tepki verir.
@m-press head {"mouth":"tight"}
Lips pressed together | Dudakların sıkılması
The lips turn inward and become a thin line. | Dudaklar içe döner, ince bir çizgi olur.
Something is held back: an objection or a worry. | Tutulan bir şey var: itiraz ya da endişe.
Concentration, dry lips. | Dikkat toplama, kuru dudak.
Ask: "What is missing for you here?" | Sor: "Sence burada eksik olan ne?"
Pressed lips keep a sentence inside. | Sıkılan dudak bir cümleyi içeride tutar.
@m-bite head {"mouth":"bite"}
Biting the lip | Dudağı ısırma
Teeth hold the lower lip. | Dişler alt dudağı tutar.
Self-calming under tension, or holding words back. | Gerilimde kendini yatıştırma ya da sözü tutma.
A habit; in flirting it can be playful. | Alışkanlık; flörtte oyun olabilir.
Is there tension anywhere else? | Bedenin başka yerinde gerginlik var mı?
Teeth hold what the tongue wants to say. | Dilin diyeceğini diş tutar.
@m-tightsmile head {"mouth":"tight","brow":"up"}
Smile with closed, tight lips | Kapalı ve gergin dudakla gülümseme
A stretched line without teeth. | Diş görünmeden gerilen bir çizgi.
Politeness with something unsaid. | Söylenmemiş bir şeyle birlikte nezaket.
Hiding teeth, a formal place. | Dişlerini gizleme, resmi ortam.
Does the smile open when the topic changes? | Konu değişince gülümseme açılıyor mu?
Closed lips, closed note. | Kapalı dudak, kapalı not.
@m-down head {"mouth":"down"}
Corners pulled down | Dudak köşelerinin inmesi
The corners sink, sometimes with a small shrug. | Köşeler aşağı iner, bazen küçük bir omuz silkmeyle.
Sadness, or "I do not know, not convinced". | Üzüntü ya da "bilmem, ikna olmadım".
Some faces rest this way. | Bazı yüzlerin dinlenme hali böyledir.
Compare with the face when nobody talks. | Kimse konuşmazken yüzü nasıl, karşılaştır.
Corners sink when trust sinks. | Güven inince köşeler iner.
@m-object head {"a":"mouth","mouth":"calm"}
Something at the lips: pen, glasses, finger | Dudakta bir şey: kalem, gözlük, parmak
An object or fingertip touches or enters the mouth. | Bir nesne ya da parmak ucu ağza değer.
Needs reassurance or time to think. | Güvence ya da düşünme süresi istiyor.
Hunger, habit, stopping smoking. | Açlık, alışkanlık, sigarayı bırakma.
Give one clear piece of information and a pause. | Tek bir net bilgi ver ve bekle.
Pen in, answer not yet out. | Kalem ağızda, cevap yolda.
@m-swallow head {"mouth":"tight","head":"up"}
Hard swallow, dry mouth | Zor yutkunma, ağız kuruması
The throat moves clearly, the tongue wets the lips. | Boğaz belirgin oynar, dil dudağı ıslatır.
Stress makes the mouth dry. | Stres ağzı kurutur.
Thirst, coffee, medicine, a long talk. | Susuzluk, kahve, ilaç, uzun konuşma.
Offer water; see whether it stays with one topic. | Su ikram et; yalnız bir konuda mı oluyor bak.
A dry mouth is a wet forehead's cousin. | Kuru ağız, terli alnın kuzenidir.

#handface | Hand to face | El ve yüz | The most over-read family of gestures: evaluation, doubt or comfort, not proof of lying. | En çok yanlış okunan jest ailesi: değerlendirme, şüphe ya da yatışma; yalan kanıtı değil.
@hf-mouth top {"a":"mouth"}
Hand over the mouth | Elle ağzı kapatma
Fingers or a fist rest on the lips, sometimes with a small cough. | Parmaklar ya da yumruk dudakta durur, bazen küçük bir öksürükle.
Words are being held back: the speaker's, or yours are doubted. | Söz tutuluyor: kendi sözü ya da seninkinden şüphe.
Bad breath worry, laughing, thinking. | Nefes kokusu kaygısı, gülme, düşünme.
If listeners do it, stop and invite questions. | Dinleyen yapıyorsa dur, soru iste.
A hand on the mouth is a finger on "pause". | Ağızdaki el, "duraklat" düğmesindeki parmaktır.
@hf-nose top {"a":"nose"}
Touching the nose | Buruna dokunma
One or a few quick touches under or beside the nose. | Burnun altına ya da yanına bir iki hızlı dokunuş.
Some discomfort in the moment. | O anda bir rahatsızlık.
An itch, a cold, warm air. No sound study makes it a lie sign. | Kaşıntı, nezle, sıcak hava. Bunu yalan işareti yapan sağlam bir çalışma yok.
Count it only if two other signs came with it. | Yanında iki işaret daha geldiyse say.
A nose is often only a nose. | Burun çoğu zaman yalnız burundur.
@hf-eye top {"a":"eye","eyes":"closed"}
Rubbing the eye | Gözü ovuşturma
A finger rubs the lid, often with a look away. | Parmak göz kapağını ovar, çoğu zaman bakış kayar.
"I would rather not see this", or fatigue. | "Bunu görmesem iyiydi" ya da yorgunluk.
Dust, allergy, screens. | Toz, alerji, ekran.
What was on show at that moment? | O anda ortada ne vardı?
What the eye dislikes, the finger wipes. | Gözün istemediğini parmak siler.
@hf-ear top {"a":"ear"}
Pulling the ear | Kulağı çekme
The hand goes to the lobe or behind the ear. | El kulak memesine ya da kulağın arkasına gider.
Heard enough, or wants to speak. | Yeterince duydu ya da konuşmak istiyor.
An earring, an itch, a habit. | Küpe, kaşıntı, alışkanlık.
Leave a pause; do they take the word? | Boşluk bırak; sözü alıyor mu?
Hand at the ear: change the channel. | El kulakta: kanalı değiştir.
@hf-cheek top {"a":"cheek","brow":"up"}
Hand at the cheek, finger up | El yanakta, parmak yukarı
A closed hand touches the cheek, the index finger points up. | Kapalı el yanağa değer, işaret parmağı yukarıdadır.
Evaluating what you say. | Söylediğini değerlendiriyor.
If the head's weight lies on the hand: tired or bored. | Başın ağırlığı ele binmişse: yorgun ya da sıkılmış.
Is the hand touching or carrying? | El dokunuyor mu, taşıyor mu?
Touching thinks, carrying sleeps. | Dokunan düşünür, taşıyan uyur.
@hf-chin top {"a":"chin","b":"arm"}
Stroking the chin | Çeneyi sıvazlama
Thumb and fingers move along the chin. | Başparmak ve parmaklar çenede gezinir.
A decision is being made now. | Şu anda karar veriliyor.
Beard habit, a new shave. | Sakal alışkanlığı, yeni tıraş.
Be silent. The next movement tells: forward or back? | Sus. Sonraki hareket söyler: öne mi, geriye mi?
Hand on the chin: keep your words in. | El çenede: sözünü içeride tut.

#neck | Neck and throat | Boyun ve boğaz | The place people protect and calm first. | İnsanın ilk koruduğu ve yatıştırdığı yer.
@n-side top {"a":"neck"}
Rubbing or scratching the neck | Boynu ovma ya da kaşıma
The hand goes to the side or back of the neck. | El boynun yanına ya da arkasına gider.
Discomfort or doubt; the body calms itself. | Rahatsızlık ya da şüphe; beden kendini yatıştırır.
Stiff muscles, an itchy label, heat. | Tutulan kas, kaşındıran etiket, sıcak.
Which word came just before? | Hemen önce hangi kelime geldi?
Pain in the neck, literally. | Derdi boynunda taşır.
@n-throat top {"a":"throat","mouth":"tight"}
Covering the hollow of the throat | Boğaz çukurunu kapatma
Fingers rest on the front of the neck or play with a necklace. | Parmaklar boynun önünde durur ya da kolyeyle oynar.
Feeling worried or unsafe. | Endişe ya da güvensizlik.
Cold, a new necklace, a sore throat. | Üşüme, yeni kolye, boğaz ağrısı.
Slow down, give space, make things predictable. | Yavaşla, alan bırak, ne olacağını açık söyle.
The hand guards the open gate. | El açık kapıyı bekler.
@n-collar top {"a":"collar","mouth":"tight"}
Pulling the collar | Yakayı çekiştirme
A finger loosens the collar or lifts hair from the neck. | Parmak yakayı gevşetir ya da saçı enseden kaldırır.
Heat from stress, anger or embarrassment. | Stres, öfke ya da utanmanın verdiği sıcaklık.
A hot room, a tight shirt. | Sıcak oda, dar gömlek.
Is everyone warm, or only this person now? | Herkes mi terliyor, yalnız o mu, şimdi mi?
Let the steam out at the collar. | Buhar yakadan çıkar.
@n-expose top {"tilt":"right","mouth":"smile","gaze":"left"}
Showing the neck | Boynu gösterme
The head leans and the hair is moved from the neck. | Baş eğilir, saç boyundan çekilir.
Ease with the person near. | Yanındakiyle rahatlık.
Warm weather, fixing the hair. | Sıcak hava, saç düzeltme.
Are the feet and body turned to you as well? | Ayaklar ve gövde de sana dönük mü?
Trust shows its softest side. | Güven, en yumuşak yanını gösterir.
`;

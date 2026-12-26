// Formula book 2: angles and π, probability, calculus and several variables, stochastic calculus.
export default String.raw`
#ang
@rad¦Degrees to radians¦Dereceden radyana
f¦\theta_{rad}=\frac{\theta^\circ}{57.3}
i¦A radian is the angle whose arc is as long as the radius. A full circle has 2π of them, so one is about 57.3 degrees.¦Radyan, yayı yarıçapı kadar olan açıdır. Tam çemberde 2π tane vardır; biri yaklaşık 57.3 derecedir.
p¦57.3¦180 / π.¦180 / π.
p¦\theta^\circ¦The angle in degrees.¦Derece olarak açı.
d¦Half a circle¦Yarım çember¦180^\circ=\pi
b¦Quick feel: 60° is just over 1 radian, 6° is about 0.1.¦Hızlı his: 60°, 1 radyanın biraz üstü; 6° yaklaşık 0.1.
h¦One radian, 57 degrees.¦Bir radyan, 57 derece.
v¦a=6,12,18,30,45,60,90
q¦{a} degrees in radians ≈ ?¦{a} derece kaç radyan?
s¦Divide by 57.3¦57.3'e böl¦a/57.3
e¦a×π/180
@sna¦Sine of a small angle¦Küçük açının sinüsü
f¦\sin x\approx x-\frac{x^3}6
i¦Close to zero the curve and the straight line are the same. The cube is the first small bend.¦Sıfırın yanında eğri ile düz çizgi aynıdır. Küp terimi ilk küçük büküntüdür.
p¦x¦The angle in radians: arc and height are almost equal.¦Radyan olarak açı: yay ile yükseklik neredeyse eşittir.
p¦\frac{x^3}6¦The height falls behind the arc.¦Yükseklik yaydan geri kalır.
d¦The series¦Seri¦\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots
b¦Without the cube: 1% off at 14°, 5% at 30°. With it: 1% at 57°. The angle must be in radians.¦Küpsüz: 14°'de %1, 30°'de %5 sapar. Küple 57°'de yalnız %1. Açı radyan olmalı.
h¦Small angle: sine is the angle.¦Küçük açı: sinüs açının kendisi.
v¦x=0.1,0.2,0.3,0.4,0.5
q¦sin({x}) ≈ ? (radians)¦sin({x}) ≈ ? (radyan)
s¦Cube over six¦Küp bölü altı¦x^3/6¦k
s¦Take it off¦Çıkar¦x − k
e¦sin(x)
@csa¦Cosine of a small angle¦Küçük açının kosinüsü
f¦\cos x\approx1-\frac{x^2}2
i¦Turning a little hardly shortens the shadow: the loss is only the square, halved.¦Biraz dönmek gölgeyi pek kısaltmaz: kayıp yalnız karenin yarısıdır.
p¦\frac{x^2}2¦The loss. Second order, so small angles cost almost nothing.¦Kayıp. İkinci dereceden; küçük açının bedeli neredeyse yok.
d¦From Pythagoras¦Pisagor'dan¦\cos x=\sqrt{1-\sin^2x}\approx1-\tfrac{x^2}2
b¦0.4% off at 30°, 7% at 57°.¦30°'de %0.4, 57°'de %7 sapar.
h¦One minus half the square.¦Bir eksi karenin yarısı.
v¦x=0.1,0.2,0.3,0.4,0.5
q¦cos({x}) ≈ ? (radians)¦cos({x}) ≈ ? (radyan)
s¦Half the square¦Karenin yarısı¦x^2/2¦k
s¦From one¦Birden çıkar¦1 − k
e¦cos(x)
@spv¦Sine of the known angles¦Bilinen açıların sinüsü
f¦\sin\{0,30,45,60,90\}^\circ=\frac{\sqrt0,\sqrt1,\sqrt2,\sqrt3,\sqrt4}2
i¦One pattern for all five: the roots of 0, 1, 2, 3, 4, each over two. Cosine runs backwards.¦Beşi için tek desen: 0, 1, 2, 3, 4'ün kökleri, hepsi bölü iki. Kosinüs tersten gider.
p¦\sqrt k¦k counts the steps: 0°, 30°, 45°, 60°, 90°.¦k adımı sayar: 0°, 30°, 45°, 60°, 90°.
p¦2¦The long side of the standard triangle.¦Standart üçgenin uzun kenarı.
d¦Half a square and half an equal triangle¦Yarım kare ve yarım eşkenar üçgen¦45^\circ:\tfrac{1}{\sqrt2},\quad60^\circ:\tfrac{\sqrt3}2
b¦Exact. In decimals 0, 0.5, 0.71, 0.87, 1.¦Tamdır. Ondalık hali 0, 0.5, 0.71, 0.87, 1.
h¦Root of the step, over two.¦Adımın kökü bölü iki.
v¦k=1,2,3,4;a:=pick(k,30,45,60,90)
q¦sin {a}° = ?¦sin {a}° = ?
s¦Root of the step k¦k adımının kökü¦√(k)¦m
s¦Over two¦Bölü iki¦m/2
e¦sin(a×π/180)
@pyt¦The longest side, quickly¦En uzun kenar, hızlıca
f¦\sqrt{a^2+b^2}\approx a+0.4\,b\quad(a\ge b)
i¦The long side of a right triangle, without squaring. The same sum combines two independent risks.¦Dik üçgenin uzun kenarı, kare almadan. Bağımsız iki risk de aynı toplamla birleşir.
p¦a¦The larger side counts fully.¦Büyük kenar tam sayılır.
p¦0.4\,b¦The smaller side adds less than half of itself.¦Küçük kenar yarısından azını ekler.
d¦At a = b the answer is 1.414 a¦a = b iken cevap 1.414 a¦\sqrt2-1\approx0.41
b¦At most 8% too high, near b = 0.4a. If b is under a quarter of a, use a + b²/(2a).¦En fazla %8 yüksek, b = 0.4a civarında. b, a'nın çeyreğinden azsa a + b²/(2a) kullan.
h¦Big one plus 0.4 of the small one.¦Büyük artı küçüğün 0.4'ü.
v¦a=10,20,30,40;f=60,80,100;b:=a×f%
q¦Two independent risks, {a} and {b}. Total ≈ ?¦Bağımsız iki risk, {a} ve {b}. Toplam ≈ ?
s¦0.4 of the smaller¦Küçüğün 0.4'ü¦0.4×b¦k
s¦Add to the larger¦Büyüğe ekle¦a + k
e¦√(a^2+b^2)
t¦8
@pol¦Angles of a polygon¦Çokgenin açıları
f¦\text{sum}=(n-2)\times180^\circ
i¦Cut the shape from one corner into triangles. There are n − 2 of them, 180° each.¦Şekli bir köşeden üçgenlere böl. n − 2 tane çıkar, her biri 180°.
p¦n-2¦The number of triangles.¦Üçgen sayısı.
p¦180^\circ¦The angles of a triangle.¦Bir üçgenin açıları.
d¦Each inner angle of a regular shape¦Düzgün şekilde her iç açı¦\frac{(n-2)180}n=180-\frac{360}n
b¦Exact. The outer angles always add up to 360°.¦Tamdır. Dış açıların toplamı hep 360°'dir.
h¦Two less than the sides, times 180.¦Kenardan iki eksik, çarpı 180.
v¦n=5,6,8,9,10,12
q¦One inner angle of a regular shape with {n} sides, in degrees?¦{n} kenarlı düzgün şeklin bir iç açısı kaç derece?
s¦Outer angle¦Dış açı¦360/n¦k
s¦The rest of 180¦180'e kalan¦180 − k
u¦°
@clk¦Angle between clock hands¦Saatin kolları arasındaki açı
f¦\left|30h-5.5m\right|
i¦The hour hand moves 30° an hour, and half a degree every minute. The minute hand moves 6° a minute. An interview classic.¦Saat kolu saatte 30°, dakikada yarım derece gider. Dakika kolu dakikada 6° gider. Mülakat klasiği.
p¦30h¦Where the hour hand stands at the full hour.¦Tam saatte saat kolunun yeri.
p¦5.5m¦The minute hand gains 6 − 0.5 = 5.5° every minute.¦Dakika kolu her dakika 6 − 0.5 = 5.5° kazanır.
d¦Difference of the two positions¦İki konumun farkı¦(30h+0.5m)-6m
b¦Exact. If the result is above 180, take 360 minus it.¦Tamdır. Sonuç 180'i geçerse 360'tan çıkar.
h¦Thirty an hour, five and a half a minute.¦Saate otuz, dakikaya beş buçuk.
v¦h=3,4,5,6;m=10,20,30,40
q¦Angle between the hands at {h}:{m}, in degrees?¦Saat {h}:{m} iken kollar arasındaki açı kaç derece?
s¦Hour part¦Saat kısmı¦30×h¦A
s¦Minute part¦Dakika kısmı¦5.5×m¦B
s¦Difference¦Fark¦|A − B|
u¦°
@pi7¦π in the head¦Kafadan π
f¦\pi\approx\frac{22}7,\qquad\pi^2\approx10
i¦Two stand-ins for π. The fraction for lengths and areas, the ten for anything with π squared.¦π için iki yedek. Uzunluk ve alanda kesir, π kare geçen yerde on.
p¦\frac{22}7¦3.1429: 0.04% high.¦3.1429: %0.04 yüksek.
p¦10¦π² = 9.87: 1.3% high.¦π² = 9.87: %1.3 yüksek.
d¦A better fraction if you ever need it¦Gerekirse daha iyi bir kesir¦\frac{355}{113}=3.1415929
b¦Good for every estimate you make in your head.¦Kafadan yaptığın her tahmine yeter.
h¦Twenty-two sevenths; squared, ten.¦Yirmi iki bölü yedi; karesi on.
v¦r=7,14,21,3.5
q¦Area of a circle with radius {r} ≈ ?¦Yarıçapı {r} olan dairenin alanı ≈ ?
s¦Radius squared¦Yarıçapın karesi¦r^2¦k
s¦Times 22/7¦22/7 ile çarp¦k×22/7
e¦π×r^2
@cor¦Correlation is a cosine¦Korelasyon bir kosinüstür
f¦\rho=\cos\theta
i¦Draw two returns as arrows. Same direction: correlation 1. Right angle: 0. Opposite: −1.¦İki getiriyi ok gibi çiz. Aynı yön: korelasyon 1. Dik açı: 0. Zıt yön: −1.
p¦\theta¦The angle between the arrows. 60° is a correlation of 0.5.¦Oklar arasındaki açı. 60°, 0.5 korelasyondur.
p¦\cos¦How much of one arrow lies along the other.¦Bir okun ne kadarının diğerinin boyunca uzandığı.
d¦The part you cannot hedge is the sine¦Hedge edemediğin kısım sinüstür¦\sqrt{1-\rho^2}=\sin\theta
b¦Exact. A high correlation still leaves a lot: 0.9 leaves 44% of the risk.¦Tamdır. Yüksek korelasyon bile çok şey bırakır: 0.9'da riskin %44'ü kalır.
h¦Cosine is what you hedge, sine is what you keep.¦Kosinüs hedge ettiğin, sinüs elinde kalan.
v¦r=60,80,90,95
q¦You hedge with an asset correlated {r}%. What share of the volatility stays, in %?¦Korelasyonu %{r} olan bir varlıkla hedge ediyorsun. Oynaklığın yüzde kaçı kalır?
s¦Square of the correlation¦Korelasyonun karesi¦(r%)^2¦k
s¦Root of the rest, in %¦Kalanın kökü, %¦100×√(1 − k)
u¦%
#prb
@onc¦At least once¦En az bir kere
f¦P\approx1-e^{-np}
x¦1-(1-p)^n
i¦Do not count the ways it happens. Count the one way it never happens and take that from 1.¦Olma yollarını sayma. Hiç olmama yolunu hesapla, 1'den çıkar.
p¦np¦The number of hits you expect.¦Beklediğin isabet sayısı.
p¦e^{-np}¦The chance of no hit at all.¦Hiç isabet olmama şansı.
d¦Each try misses with 1 − p¦Her deneme 1 − p ile ıskalar¦(1-p)^n\approx e^{-np}
b¦Good for p below about 10%. For large p use the exact power.¦p yaklaşık %10'un altındayken iyi. Büyük p'de tam kuvveti kullan.
h¦One minus "never".¦Bir eksi "hiç".
v¦p=1,2,3,5;n=10,20,40,50
q¦{p}% chance a day, {n} days. Chance in % of at least one?¦Günde %{p} olasılık, {n} gün. En az bir kere olma şansı yüzde kaç?
s¦Expected hits¦Beklenen isabet¦n×p%¦k
s¦One minus never¦Bir eksi hiç¦100×(1 − e^(−k))
e¦100×(1−(1−p%)^n)
u¦%
t¦4
@bir¦Birthday problem¦Doğum günü problemi
f¦P\approx1-e^{-n^2/2N},\qquad n_{50\%}\approx1.2\sqrt N
i¦Pairs grow with the square. With 23 people there are 253 pairs, enough for 365 days.¦Çift sayısı kareyle büyür. 23 kişide 253 çift vardır; 365 güne yeter.
p¦\frac{n^2}2¦About the number of pairs, n(n−1)/2.¦Yaklaşık çift sayısı, n(n−1)/2.
p¦N¦The number of equal boxes, for example days.¦Eşit kutu sayısı, örneğin günler.
d¦Each pair matches with 1/N¦Her çift 1/N ile eşleşir¦np=\frac{n^2}{2N}
b¦A little high because n² counts people with themselves. Use n(n−1) for small n.¦Biraz yüksek çıkar, çünkü n² kişiyi kendisiyle de sayar. Küçük n'de n(n−1) kullan.
h¦1.2 times the root of the boxes.¦Kutu sayısının kökünün 1.2 katı.
v¦N=100,365,400,1000,10000
q¦{N} equally likely values. After how many draws is a repeat about 50% likely?¦Eşit olasılıklı {N} değer. Kaç çekilişten sonra tekrar olasılığı yaklaşık %50 olur?
s¦Root of N¦N'nin kökü¦√(N)¦k
s¦Times 1.2¦1.2 ile çarp¦1.2×k
e¦0.5+√(0.25+2×N×ln(2))
t¦8
@bin¦Spread of a count¦Bir sayımın dağılımı
f¦\text{mean}=np,\qquad\sigma=\sqrt{np(1-p)}
i¦Count successes. The average is easy; the usual miss is the root of it, a bit less.¦Başarıları say. Ortalama kolay; olağan sapma onun kökünün biraz altıdır.
p¦np¦The expected count.¦Beklenen sayı.
p¦1-p¦Close to 1 for rare events, ½ for coins.¦Seyrek olayda 1'e yakın, yazı turada ½.
d¦Variance of one try is p(1−p), and they add up¦Tek denemenin varyansı p(1−p), bunlar toplanır¦\sigma^2=n\,p(1-p)
b¦Exact for independent tries. For coins it is simply √n / 2.¦Bağımsız denemede tamdır. Yazı turada kısaca √n / 2.
h¦Coins: half the root of n.¦Yazı tura: n'nin kökünün yarısı.
v¦n=100,400,900,1600;p=10,20,50
q¦{n} tries with a {p}% chance each. Standard deviation of the number of hits?¦Her biri %{p} olasılıklı {n} deneme. İsabet sayısının standart sapması?
s¦Variance¦Varyans¦n×p%×(1 − p%)¦k
s¦Root¦Kök¦√(k)
@poi¦Rare events¦Seyrek olaylar
f¦P(k)=e^{-\lambda}\,\frac{\lambda^k}{k!}
i¦Many chances, each tiny. Only the expected number matters.¦Çok sayıda, her biri küçücük şans. Yalnız beklenen sayı önemlidir.
p¦\lambda¦The expected number of events.¦Beklenen olay sayısı.
p¦e^{-\lambda}¦The chance of none.¦Hiç olmama şansı.
p¦k!¦The order of the k events does not count.¦k olayın sırası sayılmaz.
d¦Limit of the count above with small p¦Yukarıdaki sayımın küçük p'deki sınırı¦np=\lambda
b¦Needs independent events. Trades and crashes come in clusters, so real tails are fatter.¦Olaylar bağımsız olmalı. İşlemler ve çöküşler kümelenir; gerçek kuyruk daha kalındır.
h¦None: e to the minus expected.¦Hiç: e üssü eksi beklenen.
v¦l=1,2,3,0.5;k=1,2
q¦You expect {l} events. Chance in % of exactly {k}?¦Ortalama {l} olay bekliyorsun. Tam {k} olay olasılığı yüzde kaç?
s¦Chance of none¦Hiç olmaması¦e^(−l)¦a
s¦Times λᵏ / k!¦λᵏ / k! ile çarp¦100×a×l^k/k!
u¦%
@nrm¦Normal tail in the head¦Kafadan normal kuyruk
f¦N(-1)=16\%,\quad N(-1.28)=10\%,\quad N(-1.65)=5\%,\quad N(-2)=2.3\%
i¦Four anchors cover the desk. Between two of them walk in a straight line.¦Dört dayanak masaya yeter. İkisinin arasında düz çizgiyle yürü.
p¦16\%¦One sigma: one side of the 68%.¦Bir sigma: %68'in bir yanı.
p¦2.3\%¦Two sigma: one side of the 95%.¦İki sigma: %95'in bir yanı.
d¦Near the middle use the bell's height¦Ortada çanın yüksekliğini kullan¦N(z)\approx0.5+0.4z\quad(|z|<0.5)
b¦Straight lines run a little high in the tail. Markets are fatter than normal beyond 2σ.¦Kuyrukta düz çizgi biraz yüksek verir. 2σ'dan sonra piyasa normalden kalındır.
h¦16, 10, 5, 2.3.¦16, 10, 5, 2.3.
v¦z=0.1,0.2,0.25,0.3,0.4,0.5
q¦Chance in % that a normal value ends below +{z}σ?¦Normal bir değerin +{z}σ altında bitme şansı yüzde kaç?
s¦Bell height times z¦Çanın yüksekliği çarpı z¦0.4×z¦k
s¦Add to a half¦Yarıma ekle¦100×(0.5 + k)
e¦100×N(z)
u¦%
@bay¦Bayes with odds¦Oranla Bayes
f¦\frac{P(A|x)}{P(B|x)}=\frac{P(A)}{P(B)}\times\frac{P(x|A)}{P(x|B)}
i¦Keep the two stories as odds. New evidence multiplies the odds by how much better it fits one story.¦İki hikâyeyi oran olarak tut. Yeni kanıt, bir hikâyeye ne kadar daha iyi uyduğu kadar oranı çarpar.
p¦\frac{P(A)}{P(B)}¦The odds before you looked.¦Bakmadan önceki oran.
p¦\frac{P(x|A)}{P(x|B)}¦How much more likely the evidence is under A.¦Kanıtın A altında kaç kat daha olası olduğu.
d¦From odds a : b back to a chance¦a : b oranından olasılığa¦P=\frac a{a+b}
b¦Exact. The trap is forgetting the first factor when A is rare.¦Tamdır. Tuzak, A seyrekken ilk çarpanı unutmaktır.
h¦Old odds times evidence.¦Eski oran çarpı kanıt.
v¦p=1,2,5,10;t=90,95,80;f=5,10
q¦{p}% of signals are real. The alarm rings for {t}% of real ones and {f}% of false ones. It rings. Chance in % that it is real?¦Sinyallerin %{p}'i gerçek. Alarm gerçeklerin %{t}'inde, sahtelerin %{f}'inde çalıyor. Çaldı. Gerçek olma şansı yüzde kaç?
s¦Weight of "real"¦"Gerçek" ağırlığı¦p×t¦A
s¦Weight of "false"¦"Sahte" ağırlığı¦(100 − p)×f¦B
s¦Share of the real¦Gerçeğin payı¦100×A/(A + B)
u¦%
@thr¦Rule of three¦Üç kuralı
f¦p_{max}\approx\frac3n
i¦You watched n times and it never happened. With 95% confidence the true chance is below 3/n.¦n kere baktın, hiç olmadı. %95 güvenle gerçek olasılık 3/n'nin altındadır.
p¦3¦−ln(0.05) = 2.996.¦−ln(0.05) = 2.996.
p¦n¦The number of quiet observations.¦Sessiz gözlem sayısı.
d¦The chance that saw nothing falls to 5%¦Hiç görmeme şansı %5'e iner¦e^{-np}=0.05
b¦Good from n = 30. "It never happened" is not zero.¦n = 30'dan sonra iyi. "Hiç olmadı", sıfır demek değildir.
h¦Never in n means up to three in n.¦n'de hiç, n'de üçe kadar demektir.
v¦n=50,100,250,500,1000
q¦No loss in {n} days. The largest daily chance in % you cannot rule out (95%)?¦{n} günde hiç zarar yok. Dışlayamadığın en büyük günlük olasılık yüzde kaç (%95)?
s¦Three over n¦Üç bölü n¦100×3/n
e¦100×(1−0.05^(1/n))
u¦%
@ner¦How wrong is a sample¦Örneklem ne kadar yanılır
f¦\text{error}=\frac{\sigma}{\sqrt n},\qquad\text{share}:\ \frac1{\sqrt n}\ (95\%)
i¦Averages settle slowly: four times the data halves the error.¦Ortalamalar yavaş oturur: dört kat veri hatayı yarıya indirir.
p¦\sqrt n¦Errors cancel each other, but only by the root.¦Hatalar birbirini götürür, ama yalnız kök kadar.
p¦\frac1{\sqrt n}¦For a share near 50%, two errors of ½/√n each.¦%50 civarındaki bir oran için iki adet ½/√n hata.
d¦Two sigma for a share at 50%¦%50 oranda iki sigma¦2\sqrt{\frac{0.25}n}=\frac1{\sqrt n}
b¦Worst case at 50%. For small shares use √(p/n) twice.¦En kötü durum %50'dedir. Küçük oranda iki kere √(p/n) kullan.
h¦100 trades: ± 10 points.¦100 işlem: ± 10 puan.
v¦n=100,400,625,2500,10000
q¦You won 55% of {n} trades. By how many points can that be luck (95%)?¦{n} işlemin %55'ini kazandın. Kaç puanı şans olabilir (%95)?
s¦Root of the count¦Adedin kökü¦√(n)¦k
s¦One over it, in points¦Bir bölü bu, puan¦100/k
e¦100×1.96×√(0.25/n)
t¦3
@wai¦Waiting time¦Bekleme süresi
f¦E[N]=\frac1p,\qquad\text{median}\approx\frac{0.7}p
i¦If it happens once in 20 tries, you wait 20 on average. But half of the time you wait only 14.¦20 denemede bir oluyorsa ortalama 20 beklersin. Ama yarısında yalnız 14 beklersin.
p¦\frac1p¦The average wait.¦Ortalama bekleme.
p¦0.7¦ln 2: the point where half of the waits are over.¦ln 2: beklemelerin yarısının bittiği nokta.
d¦Half still waiting¦Yarısı hâlâ bekliyor¦(1-p)^n=\tfrac12
b¦The median rule is good for p below 10%. The wait has no memory.¦Medyan kuralı p %10'un altında iyi. Beklemenin hafızası yoktur.
h¦Average one over p, half by 0.7 of it.¦Ortalama bir bölü p, yarısı bunun 0.7'sinde.
v¦p=1,2,4,5
q¦A {p}% event per day. After how many days has it happened with 50% chance?¦Günde %{p} olasılıklı olay. Kaç günde %50 ihtimalle olmuş olur?
s¦Average wait¦Ortalama bekleme¦100/p¦k
s¦0.7 of it¦Bunun 0.7'si¦0.7×k
e¦ln(0.5)/ln(1−p%)
t¦4
@vsu¦Adding risks¦Riskleri toplamak
f¦\sigma_{a+b}=\sqrt{\sigma_a^2+\sigma_b^2+2\rho\sigma_a\sigma_b}
i¦Variances add, volatilities do not. Correlation decides how much of the plain sum you keep.¦Varyanslar toplanır, oynaklıklar toplanmaz. Düz toplamın ne kadarının kalacağını korelasyon belirler.
p¦\sigma_a^2+\sigma_b^2¦What each brings alone.¦Her birinin tek başına getirdiği.
p¦2\rho\sigma_a\sigma_b¦What they do together. Zero when independent.¦Birlikte yaptıkları. Bağımsızsa sıfır.
d¦Square of a sum¦Toplamın karesi¦(a+b)^2=a^2+b^2+2ab
b¦Exact. For a spread (a − b) the last sign is minus.¦Tamdır. Spread (a − b) için son işaret eksidir.
h¦Squares plus twice the link.¦Kareler artı iki kere bağ.
v¦a=10,20,30;b=10,15,40;r=0,50,80,−50
q¦Risks {a} and {b} with correlation {r}%. Total risk?¦Korelasyonu %{r} olan {a} ve {b} riskleri. Toplam risk?
s¦Squares¦Kareler¦a^2 + b^2¦A
s¦Link¦Bağ¦2×r%×a×b¦B
s¦Root of the sum¦Toplamın kökü¦√(A + B)
@kex¦Average of the best of n¦n taneden en iyisinin ortalaması
f¦E[\max]=\frac n{n+1}\ (\text{uniform}),\qquad\approx\sigma\sqrt{2\ln n}\ (\text{normal})
i¦n random points cut the line into n + 1 equal pieces on average. The best one sits one piece from the end.¦n rastgele nokta çizgiyi ortalama n + 1 eşit parçaya böler. En iyisi, sondan bir parça uzaktadır.
p¦n+1¦The number of pieces.¦Parça sayısı.
p¦\sqrt{2\ln n}¦For normal values the best of n grows very slowly. This is an upper guide, 20–40% high for small n.¦Normal değerlerde en iyi çok yavaş büyür. Bu bir üst rehberdir; küçük n'de %20–40 yüksek verir.
d¦By symmetry all pieces are equal¦Simetriden bütün parçalar eşittir¦\frac1{n+1}\text{ each}
b¦The uniform one is exact. The best of many back-tests looks good by luck alone.¦Düzgün dağılımdaki tamdır. Çok sayıda geriye dönük testin en iyisi yalnız şansla bile güzel görünür.
h¦n points, n + 1 gaps.¦n nokta, n + 1 aralık.
v¦n=2,3,4,5,9;H=100,60
q¦The best of {n} random numbers between 0 and {H}, on average?¦0 ile {H} arasında {n} rastgele sayının en büyüğü ortalama kaçtır?
s¦One piece¦Bir parça¦H/(n + 1)¦k
s¦One piece below the top¦Tepeden bir parça aşağı¦H − k
#cal
@der¦Change is slope times step¦Değişim, eğim çarpı adımdır
f¦\Delta f\approx f'(x)\,\Delta x
i¦Zoom in and every smooth curve is a straight line. Delta, duration and DV01 are all this one idea.¦Yakından bakınca her düzgün eğri düz çizgidir. Delta, durasyon ve DV01 hep bu tek fikirdir.
p¦f'(x)¦How steep it is where you stand.¦Durduğun yerdeki diklik.
p¦\Delta x¦How far you step.¦Ne kadar adım attığın.
d¦For a power, the exponent comes down¦Kuvvette üs aşağı iner¦(x^n)'=n\,x^{n-1}
b¦Error grows with the square of the step. Then add the gamma term.¦Hata adımın karesiyle büyür. O zaman gamma terimini ekle.
h¦Slope times step.¦Eğim çarpı adım.
v¦x=10,20,50;d=0.1,0.2,0.5;n=2,3;y:=x+d
q¦x to the power {n}: x goes from {x} to {y}. Change ≈ ?¦x üssü {n}: x, {x}'ten {y}'ye gidiyor. Değişim ≈ ?
s¦Slope¦Eğim¦n×x^(n − 1)¦k
s¦Times the step¦Çarpı adım¦k×d
e¦y^n−x^n
t¦6
@tay¦Slope plus curve (Taylor)¦Eğim artı eğrilik (Taylor)
f¦\Delta f\approx f'\Delta x+\tfrac12f''\Delta x^2
i¦The line misses the bend. Half the curvature times the square puts it back. Delta plus gamma.¦Çizgi büküntüyü kaçırır. Eğriliğin yarısı çarpı kare onu geri koyar. Delta artı gamma.
p¦f'\Delta x¦The straight part: delta.¦Düz kısım: delta.
p¦\tfrac12¦The slope grows along the way; on average only half of the growth was there.¦Eğim yol boyunca büyür; ortalama yalnız yarısı oradaydı.
p¦f''\Delta x^2¦The bend: gamma. The square makes it help in both directions.¦Büküntü: gamma. Kare, iki yönde de işe yaramasını sağlar.
d¦Average slope over the step¦Adım boyunca ortalama eğim¦f'+\tfrac12f''\Delta x
b¦The next term is Δx³/6 times the third derivative.¦Sonraki terim, Δx³/6 çarpı üçüncü türevdir.
h¦Delta, plus half gamma square.¦Delta, artı yarım gamma kare.
v¦D=20,50,−30;G=2,5,8;d=1,2,3
q¦Delta {D}, gamma {G} per point. P&L for a move of {d}?¦Delta {D}, puan başına gamma {G}. {d} puanlık harekette K/Z?
s¦Straight part¦Düz kısım¦D×d¦A
s¦Half the bend¦Büküntünün yarısı¦G×d^2/2¦B
s¦Add¦Topla¦A + B
@ide¦Integral of a decay¦Azalan akışın integrali
f¦\int_0^Te^{-rt}dt=\frac{1-e^{-rT}}r\approx T\left(1-\frac{rT}2\right)
i¦A steady flow of 1 a year, discounted. It is worth T years minus what the waiting costs, on average half the time.¦Yılda 1'lik düzenli akışın bugünkü değeri. T yıl eksi beklemenin bedeli; ortalama bekleme sürenin yarısıdır.
p¦T¦The plain total without interest.¦Faizsiz düz toplam.
p¦\frac{rT}2¦The average payment waits T/2.¦Ortalama ödeme T/2 bekler.
d¦Integrate the exponential¦Üsteli integralle¦\left[-\frac{e^{-rt}}r\right]_0^T
b¦Good for rT below 0.4. For ever, it is 1/r.¦rT 0.4'ün altında iyi. Sonsuzda 1/r olur.
h¦Time, less half the interest.¦Süre, eksi faizin yarısı.
v¦r=2,3,4,5;T=2,4,5
q¦Value of a steady 1 a year for {T} years at {r}% (continuous)?¦%{r} sürekli faizde, {T} yıl boyunca yılda 1'lik düzenli akışın değeri?
s¦Half the interest¦Faizin yarısı¦r%×T/2¦k
s¦Time less that share¦Süreden bu payı düş¦T×(1 − k)
e¦(1−e^(−r%×T))/(r%)
@tot¦Many things move at once¦Aynı anda çok şey değişirse
f¦df\approx f_x\,dx+f_y\,dy
i¦Move one thing at a time and add up. That is the whole P&L explain.¦Her seferinde bir şeyi oynat, sonra topla. K/Z açıklamasının tamamı budur.
p¦f_x¦The slope when only x moves (for example delta).¦Yalnız x oynarken eğim (örneğin delta).
p¦f_y¦The slope when only y moves (for example vega).¦Yalnız y oynarken eğim (örneğin vega).
d¦Next in line is the cross term¦Sıradaki terim çapraz terimdir¦f_{xy}\,dx\,dy
b¦Small moves. When both are large add the cross term (vanna) too.¦Küçük hareketler için. İkisi de büyükse çapraz terimi (vanna) da ekle.
h¦One at a time, then add.¦Birer birer, sonra topla.
v¦D=40,−60;h=1,2;V=15,30;w=2,−1;T=−8,−12
q¦Delta {D}, vega {V}, theta {T}. Spot +{h}, vol {w} points, one day. P&L?¦Delta {D}, vega {V}, theta {T}. Spot +{h}, vol {w} puan, bir gün. K/Z?
s¦Spot part¦Spot kısmı¦D×h¦A
s¦Vol part¦Vol kısmı¦V×w¦B
s¦Add the day¦Günü ekle¦A + B + T
@crs¦The cross term¦Çapraz terim
f¦\Delta f\approx f_x\Delta x+f_y\Delta y+f_{xy}\Delta x\Delta y
i¦When spot moves, vega and delta change too. The cross term pays for moves that come together.¦Spot oynayınca vega ve delta da değişir. Çapraz terim, birlikte gelen hareketlerin parasıdır.
p¦f_{xy}¦How much one slope changes when the other thing moves. In options: vanna.¦Öbür şey oynayınca bir eğimin ne kadar değiştiği. Opsiyonda: vanna.
p¦\Delta x\Delta y¦Only counts when both move. Sign: same way plus, opposite ways minus.¦Yalnız ikisi birden oynarsa sayılır. Aynı yön artı, zıt yön eksi.
d¦For a product the cross term is exact¦Çarpımda çapraz terim tamdır¦(x+a)(y+b)=xy+ay+bx+ab
b¦Exact for a product. For options there are also the two square terms.¦Çarpımda tamdır. Opsiyonda iki kare terimi de vardır.
h¦Both move: one more term.¦İkisi oynarsa bir terim daha.
v¦x=50,51,40;y=1000,2000;a=1,2,−2;b=50,−100
q¦You hold {y} units at {x}. Price moves by {a} and size by {b}. Change of the total value?¦{x} fiyattan {y} adet var. Fiyat {a}, adet {b} değişiyor. Toplam değerdeki değişim?
s¦Price part¦Fiyat kısmı¦a×y¦A
s¦Size part¦Adet kısmı¦b×x¦B
s¦With the cross term¦Çapraz terimle¦A + B + a×b
e¦(x+a)×(y+b)−x×y
@grd¦Gradient: total sensitivity¦Gradyan: toplam duyarlılık
f¦|\nabla f|=\sqrt{f_x^2+f_y^2}
i¦The gradient points the steepest way up. Its length is your risk per one unit of move in the worst direction.¦Gradyan en dik çıkışı gösterir. Boyu, en kötü yöndeki bir birim hareketin riskidir.
p¦f_x,f_y¦The slopes along each axis.¦Her eksendeki eğimler.
p¦\sqrt{\cdot}¦Pythagoras: the axes are at right angles (independent factors).¦Pisagor: eksenler diktir (bağımsız faktörler).
d¦Moving along an angle¦Bir açıyla ilerlemek¦f_x\cos\theta+f_y\sin\theta
b¦Exact for unit moves of independent factors with the same volatility.¦Aynı oynaklıkta bağımsız faktörlerin birim hareketi için tamdır.
h¦Root of the squared slopes.¦Eğim karelerinin kökü.
v¦k=1,2,5,10;m=3,4,5;a:=k×pick(m−2,3,5,8);b:=k×pick(m−2,4,12,6)
q¦Risk per sigma: {a} from rates and {b} from spot, independent. Risk of one sigma in total?¦Sigma başına risk: faizden {a}, spottan {b}, bağımsız. Toplam bir sigmalık risk?
s¦Squares¦Kareler¦a^2 + b^2¦A
s¦Root¦Kök¦√(A)
@lag¦Best split (Lagrange)¦En iyi bölüşüm (Lagrange)
f¦\frac{f_x}{g_x}=\frac{f_y}{g_y}=\lambda
i¦At the best split the last unit of money earns the same everywhere. If not, move money from the worse to the better.¦En iyi bölüşümde paranın son birimi her yerde aynı kazandırır. Kazandırmıyorsa kötüden iyiye para taşı.
p¦f_x¦What one more unit in x earns.¦x'e bir birim fazlasının kazandırdığı.
p¦g_x¦What that unit costs from the budget.¦O birimin bütçedeki maliyeti.
p¦\lambda¦The price of the limit: what one more unit of budget would bring.¦Sınırın fiyatı: bütçe bir birim artsa ne getirirdi.
d¦For x·y with x + y fixed the slopes are y and x¦x + y sabitken x·y için eğimler y ve x'tir¦y=x
b¦Exact for smooth problems. Limits such as "no short" need a check at the edge.¦Düzgün problemlerde tamdır. "Açığa satış yok" gibi sınırlarda uca da bak.
h¦Equal at the margin.¦Son birimde eşitlik.
v¦P=20,40,60,100
q¦A fence of {P} m makes a rectangle. The largest area in m²?¦{P} m çitle dikdörtgen yapılıyor. En büyük alan kaç m²?
s¦Equal sides¦Eşit kenarlar¦P/4¦k
s¦Area¦Alan¦k^2
@mvw¦Lowest risk mix of two¦İkilinin en düşük riskli karışımı
f¦w_a=\frac{\sigma_b^2-\rho\sigma_a\sigma_b}{\sigma_a^2+\sigma_b^2-2\rho\sigma_a\sigma_b}\quad\xrightarrow{\rho=0}\quad\frac{\sigma_b^2}{\sigma_a^2+\sigma_b^2}
i¦Give each asset the other one's variance as its weight. The calm one gets more.¦Her varlığa, diğerinin varyansını ağırlık olarak ver. Sakin olan daha çok alır.
p¦\sigma_b^2¦The risk of the other one: the more it shakes, the more a you hold.¦Öbürünün riski: ne kadar sallanırsa a'dan o kadar çok tutarsın.
p¦-\rho\sigma_a\sigma_b¦The shared part cannot be spread away.¦Ortak kısım dağıtarak yok edilemez.
d¦Set the slope of the variance to zero¦Varyansın eğimini sıfıra eşitle¦\frac{d\sigma_p^2}{dw}=0
b¦Exact. If ρ is above σ_a/σ_b the weight leaves 0–100%.¦Tamdır. ρ, σ_a/σ_b oranını geçerse ağırlık %0–100 dışına çıkar.
h¦Weigh by the other one's variance.¦Öbürünün varyansıyla ağırlıkla.
v¦a=10,20,15;b=20,30,40
q¦Volatilities {a}% and {b}%, no correlation. Weight of the first in % for the lowest risk?¦Oynaklıklar %{a} ve %{b}, korelasyon yok. En düşük risk için ilkinin ağırlığı yüzde kaç?
s¦Variance of the other¦Öbürünün varyansı¦b^2¦B
s¦Both variances¦İki varyans¦a^2 + B¦T
s¦Share¦Pay¦100×B/T
u¦%
@det¦Two equations in the head¦Kafadan iki denklem
f¦x=\frac{e\,d-b\,f}{ad-bc},\qquad\begin{cases}ax+by=e\\cx+dy=f\end{cases}
i¦Two hedges for two risks: a small system. The determinant tells whether the hedges are really different.¦İki riske iki hedge: küçük bir denklem sistemi. Determinant, hedge'lerin gerçekten farklı olup olmadığını söyler.
p¦ad-bc¦The determinant. Near zero: the two tools do the same job and sizes explode.¦Determinant. Sıfıra yakınsa iki araç aynı işi yapıyor, miktarlar patlar.
p¦ed-bf¦Put the right side in the column of the unknown.¦Sağ tarafı bilinmeyenin sütununa koy.
d¦Remove y by crossing¦Çapraz çarpıp y'yi yok et¦(ad-bc)x=ed-bf
b¦Exact. Check by putting x back.¦Tamdır. x'i yerine koyarak sına.
h¦Cross product, minus cross product.¦Çapraz çarpım eksi çapraz çarpım.
v¦a=2,3;b=1,2;c=1,4;d=3,5;x=2,4,5;y=1,3;s:=a×x+b×y;f:=c×x+d×y
q¦{a}x + {b}y = {s} and {c}x + {d}y = {f}. x = ?¦{a}x + {b}y = {s} ve {c}x + {d}y = {f}. x = ?
s¦Determinant¦Determinant¦a×d − b×c¦D
s¦Top¦Üst¦s×d − b×f¦U
s¦Divide¦Böl¦U/D
@jen¦Curves like volatility (Jensen)¦Eğri, oynaklığı sever (Jensen)
f¦E[f(X)]-f(E[X])\approx\tfrac12f''\sigma^2
i¦If a payoff bends up, the average of the outcomes beats the outcome of the average. That is the value of an option.¦Getiri yukarı bükülüyorsa, sonuçların ortalaması ortalamanın sonucunu geçer. Opsiyonun değeri budur.
p¦f''¦How much it bends. Zero for a straight line: no gain.¦Ne kadar büküldüğü. Düz çizgide sıfır: kazanç yok.
p¦\sigma^2¦How much X moves around.¦X'in ne kadar oynadığı.
p¦\tfrac12¦The same half as in Taylor.¦Taylor'daki yarımla aynı.
d¦Average the Taylor line; the slope part vanishes¦Taylor satırının ortalamasını al; eğim kısmı yok olur¦E[\Delta x]=0,\ E[\Delta x^2]=\sigma^2
b¦Exact for a square. Rough when σ is large.¦Kare fonksiyonda tamdır. σ büyükse kaba kalır.
h¦Half the bend times the variance.¦Yarım büküntü çarpı varyans.
v¦m=100,50,20;d=2,5,10
q¦X is {m} + {d} or {m} − {d}, half and half. By how much is the average of X² above {m}²?¦X, yarı yarıya {m} + {d} ya da {m} − {d}. X²'nin ortalaması {m}²'nin ne kadar üstünde?
s¦Bend of the square¦Karenin büküntüsü¦2¦c
s¦Half times the variance¦Yarısı çarpı varyans¦c/2×d^2
e¦((m+d)^2+(m−d)^2)/2−m^2
@eig¦One driver behind many (eigenvalue)¦Çoğunun arkasındaki tek sürücü (özdeğer)
f¦\lambda_1=1+(n-1)\rho,\qquad\text{share}=\frac{1+(n-1)\rho}n
i¦If n assets all have correlation ρ, one common factor explains most of the risk. The rest is small change.¦n varlığın hepsi ρ korelasyonluysa riskin çoğunu tek ortak faktör açıklar. Gerisi bozuk paradır.
p¦1¦The own variance of one asset.¦Bir varlığın kendi varyansı.
p¦(n-1)\rho¦What the others add in the same direction.¦Diğerlerinin aynı yönde eklediği.
d¦Hold one of each and look at the variance¦Hepsinden bir tane tut, varyansa bak¦n+n(n-1)\rho
b¦Exact for equal correlations. For real books it is a good first guess with the average ρ.¦Eşit korelasyonda tamdır. Gerçek portföyde ortalama ρ ile iyi bir ilk tahmindir.
h¦One plus the others' share.¦Bir artı diğerlerinin payı.
v¦n=2,5,10,20;r=30,50,60,80
q¦{n} assets, all pairs correlated {r}%. Share of the variance in % that the common factor explains?¦{n} varlık, her çift %{r} korelasyonlu. Ortak faktör varyansın yüzde kaçını açıklar?
s¦First eigenvalue¦İlk özdeğer¦1 + (n − 1)×r%¦L
s¦Over n¦n'ye böl¦100×L/n
u¦%
@qdf¦Risk of a book (wᵀΣw)¦Portföy riski (wᵀΣw)
f¦\sigma_p=\sigma\sqrt{\frac1n+\left(1-\frac1n\right)\rho}\ \to\ \sigma\sqrt\rho
i¦Spread money over many equal assets. The own risks die out, the shared one stays.¦Parayı çok sayıda eşit varlığa dağıt. Kendi riskleri söner, ortak olan kalır.
p¦\frac1n¦Own risk: gone with enough names.¦Kendine özgü risk: yeterince isimle yok olur.
p¦\rho¦Shared risk: no number of names removes it.¦Ortak risk: kaç isim olursa olsun gitmez.
d¦n variances and n(n−1) covariances¦n varyans ve n(n−1) kovaryans¦\frac{n\sigma^2+n(n-1)\rho\sigma^2}{n^2}
b¦Exact for equal weights and equal correlation.¦Eşit ağırlık ve eşit korelasyonda tamdır.
h¦The floor is the root of ρ.¦Taban, ρ'nun köküdür.
v¦s=20,30,40;n=4,10,20,50;r=25,36,50
q¦{n} equal positions, volatility {s}% each, correlation {r}%. Portfolio volatility in %?¦{n} eşit pozisyon, her biri %{s} oynaklık, korelasyon %{r}. Portföy oynaklığı yüzde kaç?
s¦Own part¦Kendi kısmı¦1/n¦A
s¦Shared part¦Ortak kısım¦(1 − A)×r%¦B
s¦Root times sigma¦Kök çarpı sigma¦s×√(A + B)
u¦%
#sto
@sqt¦Root of time¦Zamanın kökü
f¦\sigma_T=\sigma\sqrt T
i¦Steps are independent, so variances add, and the size grows with the root.¦Adımlar bağımsızdır; varyanslar toplanır, boy kökle büyür.
p¦\sigma¦The move over one unit of time.¦Bir birim zamandaki hareket.
p¦\sqrt T¦Four times the time, twice the move.¦Dört kat süre, iki kat hareket.
d¦Variances add over the steps¦Varyanslar adımlarda toplanır¦\sigma_T^2=\sigma^2T
b¦Breaks when moves pull back (rates, spreads) or trend.¦Hareketler geri çekiliyorsa (faiz, spread) ya da trend varsa bozulur.
h¦Four times longer, twice as far.¦Dört kat uzun, iki kat uzak.
v¦d=0.5,1,2;n=4,9,16,25,100
q¦One day is {d}%. How much is {n} days, in %?¦Bir gün %{d}. {n} gün yüzde kaç?
s¦Root of the days¦Günlerin kökü¦√(n)¦k
s¦Times one day¦Çarpı bir gün¦k×d
u¦%
@dw2¦(dW)² = dt¦(dW)² = dt
f¦(dW)^2=dt,\quad dW\,dt=0,\quad dt^2=0
i¦A random step is of size √dt. Its square is dt: small, but not smaller than time itself. So it stays, and all other products vanish.¦Rastgele bir adımın boyu √dt'dir. Karesi dt'dir: küçük ama zamanın kendisinden küçük değil. Bu yüzden kalır, diğer çarpımlar yok olur.
p¦(dW)^2¦The squares add up to T without any luck: the noise averages out.¦Kareler şans olmadan T'ye toplanır: gürültü ortalamada kaybolur.
p¦dt^2=0¦Smaller than time, so its sum goes to zero.¦Zamandan küçük; toplamı sıfıra gider.
d¦Average of a squared step¦Adım karesinin ortalaması¦E[(dW)^2]=dt
b¦True in the limit. With daily data the sum of squares still wobbles: about √(2/n).¦Sınırda doğrudur. Günlük veride kareler toplamı hâlâ oynar: yaklaşık √(2/n).
h¦Square of the noise is the clock.¦Gürültünün karesi saattir.
v¦n=50,100,200,800
q¦You estimate a variance from {n} daily squares. Relative error (one sigma) in %?¦{n} günlük kareden varyans tahmin ediyorsun. Oransal hata (bir sigma) yüzde kaç?
s¦Two over n¦İki bölü n¦2/n¦k
s¦Root, in %¦Kökü, %¦100×√(k)
u¦%
@ito¦Itô's rule¦İtô kuralı
f¦df=f'\,dX+\tfrac12f''\sigma^2dt
i¦Ordinary calculus drops the square. Here the square of the noise is dt, so half the curvature turns into a steady drift.¦Alışılmış türevde kare atılır. Burada gürültünün karesi dt'dir; bu yüzden büküntünün yarısı düzenli bir sürüklenmeye döner.
p¦f'\,dX¦The normal slope part.¦Bildiğin eğim kısmı.
p¦\tfrac12f''\sigma^2dt¦Taylor's second term with (dW)² = dt. This is gamma paying you.¦Taylor'ın ikinci terimi, (dW)² = dt ile. Gammanın sana ödediği para.
d¦Taylor to the second order¦İkinci dereceye kadar Taylor¦f'dX+\tfrac12f''(dX)^2
b¦Needs a smooth f. At a kink (a strike) the bend sits in one point.¦f düzgün olmalı. Kırılmada (kullanım fiyatı) büküntü tek noktada toplanır.
h¦Slope, plus half the bend times variance.¦Eğim, artı yarım büküntü çarpı varyans.
v¦s=1,2,3;T=1,2,4
q¦X starts at 0 and is pure noise with volatility {s} per year. The average of X² after {T} years?¦X sıfırdan başlıyor, yılda {s} oynaklıklı saf gürültü. {T} yıl sonra X²'nin ortalaması?
s¦Half the bend of X²¦X²'nin yarım büküntüsü¦2/2¦h
s¦Times variance and time¦Çarpı varyans ve süre¦h×s^2×T
@drg¦Volatility drag¦Oynaklık kaybı
f¦\text{growth}=\mu-\frac{\sigma^2}2
i¦The average return is not what you live through. Ups and downs cost half the variance every year.¦Ortalama getiri yaşadığın getiri değildir. İniş çıkış her yıl varyansın yarısına mal olur.
p¦\mu¦The average simple return.¦Ortalama basit getiri.
p¦\frac{\sigma^2}2¦Up 10, down 10 leaves 99. This is that loss, all year.¦10 çık 10 in, 99 kalır. Bu, o kaybın yıl boyu toplamıdır.
d¦Itô with f = ln S¦f = ln S ile İtô¦f''=-\frac1{S^2}
b¦Exact in the model. It is why leverage has a best size.¦Modelde tamdır. Kaldıracın en iyi bir boyu olmasının sebebi budur.
h¦30 vol costs 4.5% a year.¦30 vol yılda %4.5'e mal olur.
v¦m=10,20,40;s=20,30,40,50
q¦Average return {m}%, volatility {s}%. The typical growth in %?¦Ortalama getiri %{m}, oynaklık %{s}. Tipik büyüme yüzde kaç?
s¦Half the variance, in %¦Varyansın yarısı, %¦s^2/200¦k
s¦Take it off¦Çıkar¦m − k
u¦%
@lgn¦Average and middle of a lognormal¦Lognormalin ortalaması ve ortancası
f¦E[S_T]=\text{median}\times e^{\sigma^2T/2}
i¦Prices have a long tail upwards. A few huge winners pull the average above the middle.¦Fiyatların yukarı uzun kuyruğu vardır. Birkaç büyük kazanan, ortalamayı ortancanın üstüne çeker.
p¦\text{median}¦Half of the paths end below it.¦Yolların yarısı bunun altında biter.
p¦e^{\sigma^2T/2}¦The pull of the tail.¦Kuyruğun çekişi.
d¦Average of an exponential of a normal¦Normalin üstelinin ortalaması¦E[e^X]=e^{m+s^2/2}
b¦Exact for the lognormal. For small σ²T the factor is 1 + σ²T/2.¦Lognormalde tamdır. Küçük σ²T'de çarpan 1 + σ²T/2'dir.
h¦The average is above the middle by half the variance.¦Ortalama, ortancanın varyansın yarısı kadar üstündedir.
v¦s=20,30,40;T=1,2;F=100,50
q¦Forward {F}, volatility {s}%, {T} years. The median price?¦Forward {F}, oynaklık %{s}, {T} yıl. Ortanca fiyat?
s¦Half the variance¦Varyansın yarısı¦(s%)^2×T/2¦k
s¦Below the forward¦Forwardın altında¦F×(1 − k)
e¦F×e^(−(s%)^2×T/2)
@mar¦Fair game (martingale)¦Adil oyun (martingale)
f¦E[X_T\mid\text{today}]=X_0
i¦In a fair game the best forecast of tomorrow is today. Discounted prices under the pricing measure are such a game.¦Adil oyunda yarının en iyi tahmini bugündür. Fiyatlama ölçüsünde iskontolu fiyatlar böyle bir oyundur.
p¦E¦The average over all paths, not a promise about one.¦Bütün yolların ortalaması; tek bir yol için söz değildir.
p¦X_0¦Where you are now. The past does not help.¦Şimdi durduğun yer. Geçmiş yardım etmez.
d¦The chance to reach the upper wall first¦Önce üst duvara varma olasılığı¦p\,b-(1-p)\,a=0
b¦No stopping rule beats a fair game, as long as you cannot wait or borrow for ever.¦Sonsuza kadar bekleyemediğin ya da borçlanamadığın sürece hiçbir durma kuralı adil oyunu yenmez.
h¦Tomorrow's average is today.¦Yarının ortalaması bugündür.
v¦a=10,20,30;b=10,30,60,90
q¦A fair price stops at +{b} or −{a}. Chance in % to reach +{b} first?¦Adil bir fiyat +{b} ya da −{a}'da duruyor. Önce +{b}'ye varma şansı yüzde kaç?
s¦Whole width¦Toplam genişlik¦a + b¦w
s¦Far wall is less likely¦Uzak duvar daha az olası¦100×a/w
u¦%
@ext¦How long until it leaves¦Çıkması ne kadar sürer
f¦E[\tau]=\frac{a\,b}{\sigma^2}
i¦A fair walk between two walls. The time grows with the product of the distances.¦İki duvar arasında adil yürüyüş. Süre, uzaklıkların çarpımıyla büyür.
p¦a\,b¦Distance down times distance up.¦Aşağı uzaklık çarpı yukarı uzaklık.
p¦\sigma^2¦Variance collected per unit of time.¦Birim zamanda toplanan varyans.
d¦X² − σ²t is a fair game¦X² − σ²t adil oyundur¦E[X_\tau^2]=\sigma^2E[\tau]
b¦Exact for continuous watching. Drift shortens it.¦Sürekli izlemede tamdır. Sürüklenme süreyi kısaltır.
h¦Product of the walls over the variance.¦Duvarların çarpımı bölü varyans.
v¦a=2,4,5;b=2,6,10;s=1,2
q¦Stop at −{a}% or +{b}%, daily volatility {s}%. How many days on average?¦−%{a} ya da +%{b}'de duruyorsun, günlük oynaklık %{s}. Ortalama kaç gün?
s¦Product of the walls¦Duvarların çarpımı¦a×b¦k
s¦Over the variance¦Varyansa böl¦k/s^2
@rfl¦Reflection: touching is twice¦Yansıma: dokunmak iki kattır
f¦P(\text{touch }B)=2\,P(S_T>B)
i¦Once it touches the level, it ends above or below with equal chance. So for every path that ends above, one more touched and came back.¦Seviyeye bir kere dokunduktan sonra üstte ya da altta bitme şansı eşittir. Yani üstte biten her yol için, dokunup dönen bir yol daha vardır.
p¦P(S_T>B)¦The chance to end beyond.¦Ötesinde bitme şansı.
p¦2¦The mirror path that came back.¦Geri dönen ayna yolu.
d¦Mirror the path after the touch¦Dokunuştan sonra yolu aynala¦P(\text{touch, below})=P(\text{above})
b¦Exact for no drift and continuous watching. Daily watching touches less often.¦Sürüklenme yokken ve sürekli izlemede tamdır. Günlük izlemede daha az dokunur.
h¦Touch is twice the finish.¦Dokunma, bitmenin iki katı.
v¦p=5,10,16,25,30
q¦The chance to end above a level is {p}%. Chance in % to touch it before?¦Bir seviyenin üstünde bitme şansı %{p}. Vadeye kadar dokunma şansı yüzde kaç?
s¦Twice¦İki katı¦2×p
u¦%
@ouh¦Half-life of mean reversion¦Ortalamaya dönüşün yarı ömrü
f¦t_{1/2}=\frac{\ln2}\kappa\approx\frac{0.7}\kappa
i¦A spread that is pulled back loses half of its distance every half-life, whatever the distance.¦Geri çekilen bir spread, uzaklık ne olursa olsun, her yarı ömürde uzaklığının yarısını kaybeder.
p¦\kappa¦The speed of the pull: the share of the gap closed per unit of time.¦Çekişin hızı: birim zamanda kapanan fark payı.
p¦0.7¦ln 2, the size of one halving.¦ln 2, bir yarılanmanın boyu.
d¦The gap decays like \(e^{-\kappa t}\)¦Fark \(e^{-\kappa t}\) gibi söner¦e^{-\kappa t}=\tfrac12
b¦Estimate κ from data with care: short samples show too much reversion.¦κ'yı veriden dikkatle tahmin et: kısa örneklem fazla geri dönüş gösterir.
h¦0.7 over the speed.¦0.7 bölü hız.
v¦k=2,5,7,10,20
q¦A spread closes {k}% of its gap per day. Half-life in days?¦Bir spread her gün farkının %{k}'sini kapatıyor. Yarı ömür kaç gün?
s¦0.7 over the speed¦0.7 bölü hız¦0.7/(k%)
e¦ln(2)/(k%)
@ous¦How wide does it swing¦Ne kadar geniş salınır
f¦\sigma_\infty=\frac{\sigma}{\sqrt{2\kappa}}
i¦Noise pushes out, the pull brings back. The balance sets the usual width of the spread.¦Gürültü dışarı iter, çekiş geri getirir. Denge, spreadin olağan genişliğini belirler.
p¦\sigma¦The noise per unit of time.¦Birim zamandaki gürültü.
p¦2\kappa¦The variance is pulled back twice as fast as the value.¦Varyans, değerden iki kat hızlı geri çekilir.
d¦In balance: noise in equals pull out¦Dengede: giren gürültü, çıkan çekişe eşit¦\sigma^2=2\kappa\,\sigma_\infty^2
b¦Exact in the model. κ and σ must use the same time unit.¦Modelde tamdır. κ ile σ aynı zaman biriminde olmalı.
h¦Noise over the root of twice the pull.¦Gürültü bölü iki kat çekişin kökü.
v¦s=1,2,4,10;k=2,8,12.5
q¦Noise {s} bp a day, the pull is {k}% a day. Usual width (one sigma) in bp?¦Günlük gürültü {s} bp, çekiş günde %{k}. Olağan genişlik (bir sigma) kaç bp?
s¦Twice the pull¦Çekişin iki katı¦2×k%¦a
s¦Noise over its root¦Gürültü bölü kökü¦s/√(a)
u¦bp
@cvb¦Two times on one path¦Aynı yolda iki zaman
f¦\operatorname{Cov}(W_s,W_t)=\min(s,t),\qquad\rho=\sqrt{\frac st}
i¦Two dates on one path share the part up to the earlier date. That shared part is the link.¦Aynı yoldaki iki tarih, erken tarihe kadarki kısmı paylaşır. Bağ, bu ortak kısımdır.
p¦\min(s,t)¦The shared variance.¦Ortak varyans.
p¦\sqrt{s/t}¦The shared part measured in both volatilities.¦Ortak kısmın iki oynaklıkla ölçülmüş hali.
d¦What comes after s is independent¦s'den sonrası bağımsızdır¦W_t=W_s+(W_t-W_s)
b¦Exact. Used for calendar spreads and Asian options.¦Tamdır. Takvim spreadinde ve Asya opsiyonunda kullanılır.
h¦They share the shorter one.¦Kısa olanı paylaşırlar.
v¦s=1,2,3,4;m=4,9,2.25;t:=s×m
q¦Correlation in % between the price move after {s} months and after {t} months?¦{s} ay sonraki ve {t} ay sonraki fiyat hareketi arasındaki korelasyon yüzde kaç?
s¦Share of the time¦Sürenin payı¦s/t¦k
s¦Root, in %¦Kökü, %¦100×√(k)
u¦%
@gir¦Change of measure (Girsanov)¦Ölçü değişimi (Girsanov)
f¦dW^Q=dW^P+\lambda\,dt,\qquad\lambda=\frac{\mu-r}\sigma
i¦To price, you do not change the paths, you change their weights until every asset earns the riskless rate.¦Fiyatlarken yolları değiştirmezsin; ağırlıklarını değiştirirsin, ta ki her varlık risksiz faizi kazansın.
p¦\mu-r¦The extra return people ask for.¦İnsanların istediği fazladan getiri.
p¦\lambda¦That extra per unit of risk: the Sharpe ratio.¦Birim risk başına bu fazlalık: Sharpe oranı.
d¦Move the drift into the noise¦Sürüklenmeyi gürültüye taşı¦\mu-\lambda\sigma=r
b¦Volatility does not change. That is why options do not need μ.¦Oynaklık değişmez. Opsiyonun μ'ye ihtiyaç duymamasının sebebi budur.
h¦Drift changes, volatility stays.¦Sürüklenme değişir, oynaklık kalır.
v¦m=20,46,50;r=10,36,30;s=20,25,40
q¦Expected return {m}%, riskless {r}%, volatility {s}%. Market price of risk λ?¦Beklenen getiri %{m}, risksiz %{r}, oynaklık %{s}. Riskin fiyatı λ?
s¦Extra return¦Fazladan getiri¦m − r¦k
s¦Per unit of risk¦Birim risk başına¦k/s
@qnt¦Quanto drift¦Quanto sürüklenmesi
f¦\text{drift change}=-\rho\,\sigma_S\,\sigma_{FX}
i¦A payoff in the wrong currency has a hidden hedge cost: when stock and currency move together, the hedge always trades at a bad moment.¦Yanlış para biriminde ödenen getirinin gizli bir hedge maliyeti vardır: hisse ile kur birlikte oynarsa hedge hep kötü anda işlem yapar.
p¦\rho¦Correlation between the asset and the currency it is quoted in, seen from the payout currency.¦Varlık ile kendi para birimi arasındaki korelasyon, ödeme para biriminden bakınca.
p¦\sigma_S\sigma_{FX}¦Both must move for the cost to exist.¦Maliyet için ikisinin de oynaması gerekir.
d¦The product of two noises is dt¦İki gürültünün çarpımı dt'dir¦dW_S\,dW_{FX}=\rho\,dt
b¦The sign depends on how the currency is quoted. Say it in words first.¦İşaret, kurun nasıl yazıldığına bağlıdır. Önce sözle söyle.
h¦Minus rho, vol, vol.¦Eksi ro, vol, vol.
v¦r=20,50,−30;s=30,40;f=10,20
q¦Correlation {r}%, stock vol {s}%, currency vol {f}%. Quanto drift change per year in %?¦Korelasyon %{r}, hisse vol %{s}, kur vol %{f}. Yıllık quanto sürüklenme farkı yüzde kaç?
s¦Product of the vols, in %¦Vollerin çarpımı, %¦s×f/100¦k
s¦Minus correlation times it¦Eksi korelasyon çarpı bu¦−r%×k
u¦%
`;

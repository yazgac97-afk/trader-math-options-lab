// Formula book 1: algebra, mental arithmetic, powers and roots (e, ln, log, √).
export default String.raw`
#alg
@dsq¦Difference of squares¦İki kare farkı
f¦(m-d)(m+d)=m^2-d^2
i¦Two numbers at the same distance from a round middle: square the middle and take the small square away.¦Yuvarlak bir ortanın iki yanında, eşit uzaklıkta duran iki sayı: ortanın karesini al, küçük kareyi çıkar.
p¦m¦The round middle. Its square is one you know by heart.¦Yuvarlak orta sayı. Karesini ezbere bilirsin.
p¦d^2¦What is lost because one side grew and the other shrank by d.¦Bir taraf d kadar büyürken öbür taraf d kadar küçüldüğü için kaybedilen küçük parça.
d¦Multiply out; the middle terms cancel¦Çarpımı aç; ortadaki terimler birbirini götürür¦m^2+md-md-d^2
b¦Exact, always. It only helps when the middle is easy to square.¦Her zaman tamdır. Yalnız ortanın karesi kolaysa işe yarar.
h¦Square the middle, take off the gap squared.¦Ortanın karesi eksi farkın karesi.
v¦m=20,30,40,50,60,70,100;d=1,2,3,4,6;a:=m−d;c:=m+d
q¦{a} × {c} = ?¦{a} × {c} = ?
s¦Middle squared¦Ortanın karesi¦m^2¦M
s¦Gap squared¦Farkın karesi¦d^2¦D
s¦Subtract¦Çıkar¦M − D
e¦a×c
@sqa¦Square of a number near a round one¦Yuvarlak sayıya yakın bir sayının karesi
f¦(m+d)^2=m^2+2md+d^2
i¦Start from a square you know and walk to the next one: two strips and one small corner.¦Bildiğin bir kareden başla ve yürü: iki şerit ve bir küçük köşe eklersin.
p¦2md¦Two strips, each m long and d wide. Nearly all of the change.¦Boyu m, eni d olan iki şerit. Değişimin neredeyse tamamı.
p¦d^2¦The small corner. Drop it when d is tiny against m.¦Küçük köşe. d, m'nin yanında çok küçükse at gitsin.
d¦The same strips give the first order rule¦Aynı şeritler birinci derece kuralı verir¦(1+x)^2\approx1+2x
b¦Exact. For a number below m, d is negative and the strips are taken off.¦Tamdır. Sayı m'nin altındaysa d eksi olur ve şeritler çıkarılır.
h¦Known square, two strips, one corner.¦Bilinen kare, iki şerit, bir köşe.
v¦m=20,30,40,50,60,80;d=1,2,3,4;a:=m+d
q¦{a}² = ?¦{a}² = ?
s¦Known square¦Bilinen kare¦m^2¦M
s¦Two strips¦İki şerit¦2×m×d¦T
s¦Add the corner too¦Köşeyi de ekle¦M + T + d^2
e¦a^2
@inv¦Dividing by 1 + x¦1 + x'e bölmek
f¦\frac1{1+x}\approx1-x+x^2
i¦Dividing by a bit more than one is almost the same as taking that bit off. The square repairs the small overshoot.¦Birden biraz büyük bir sayıya bölmek, o fazlalığı çıkarmaya çok yakındır. Kare terim, fazla çıkarılanı geri verir.
p¦-x¦The first correction: 4% more below, 4% less above.¦İlk düzeltme: altta %4 fazla, üstte %4 eksik.
p¦+x^2¦You took x off the full 1, but it should come off the smaller result. This gives it back.¦x'i tam 1'den çıkardın; oysa küçülmüş sonuçtan çıkmalıydı. Bu terim fazlayı geri verir.
d¦Geometric series with ratio −x¦Ortak çarpanı −x olan geometrik seri¦\frac1{1+x}=1-x+x^2-x^3+\dots
b¦The error is about x³: 0.1% at x = 10%, 3% at 30%. For Turkish rates near 36% keep the exact division.¦Hata x³ kadardır: x = %10'da %0.1, %30'da %3. %36 gibi TL faizlerinde tam bölmeyi yap.
h¦Divide by 1.04: take 4 off, give 0.16 back.¦1.04'e böl: 4 çıkar, 0.16 geri ver.
v¦x=2,3,4,5,8,10;P=100,200,500
q¦{P} / (1 + {x}%) = ?¦{P} / (1 + %{x}) = ?
s¦Take x off, add its square¦x'i çıkar, karesini ekle¦1 − x% + (x%)^2¦k
s¦Times the amount¦Tutarla çarp¦P×k
e¦P/(1+x%)
@pwn¦Small rate, many periods¦Küçük oran, çok dönem
f¦(1+x)^n\approx1+nx+\frac{(nx)^2}2
i¦Growth on growth. The first term is simple interest, the second is the first layer of interest on interest.¦Büyümenin üstüne büyüme. İlk terim basit faizdir, ikincisi faizin faizinin ilk katıdır.
p¦nx¦Simple interest: n times the rate.¦Basit faiz: n kere oran.
p¦\frac{(nx)^2}{2}¦Interest on interest. Half, because early gains work long and late gains hardly at all.¦Faizin faizi. Yarım, çünkü ilk kazançlar uzun, son kazançlar neredeyse hiç çalışmaz.
d¦Write it as a power of e¦e'nin kuvveti olarak yaz¦(1+x)^n\approx e^{nx}
b¦Good while n·x is below about 0.3. Beyond that use \(e^{nx}\).¦n·x yaklaşık 0.3'ün altındayken iyi. Üstünde \(e^{nx}\) kullan.
h¦Simple, plus half the square.¦Basit faiz artı karesinin yarısı.
v¦x=1,2,3;n=4,5,6,8,10
q¦1 grows by {x}% per period for {n} periods. To what?¦1, her dönem %{x} büyüyor, {n} dönem. Ne olur?
s¦n times x¦n kere x¦n×x%¦y
s¦Add half the square¦Karesinin yarısını ekle¦1 + y + y^2/2
e¦(1+x%)^n
@sqx¦Root of a number near 1¦1'e yakın sayının kökü
f¦\sqrt{1+x}\approx1+\frac x2-\frac{x^2}8
i¦A root halves small changes. If the price is up 6%, its root is up about 3%.¦Kök, küçük değişimleri yarıya indirir. Fiyat %6 arttıysa kökü yaklaşık %3 artar.
p¦\frac x2¦Half the change, because squaring doubles it.¦Değişimin yarısı, çünkü kare almak onu iki katına çıkarır.
p¦-\frac{x^2}8¦The half was slightly too much. Needed only from about 10% up.¦Yarım biraz fazlaydı. Ancak %10'dan sonra gerekir.
d¦Check by squaring¦Karesini alarak sına¦\left(1+\tfrac x2\right)^2=1+x+\tfrac{x^2}4
b¦For large x, move to a known root first: √(130) = √(121) × √(1.074).¦Büyük x'te önce bilinen köke geç: √(130) = √(121) × √(1.074).
h¦Root = half the percent.¦Kök = yüzdenin yarısı.
v¦x=4,6,8,10,12,20
q¦√(1.00 + {x}%) = ?¦√(1.00 + %{x}) = ?
s¦Half the change¦Değişimin yarısı¦x%/2¦h
s¦Small correction¦Küçük düzeltme¦(x%)^2/8¦k
s¦Put together¦Birleştir¦1 + h − k
e¦√(1+x%)
@updn¦Up x%, then down x%¦%x çık, sonra %x in
f¦(1+x)(1-x)=1-x^2
i¦A rise and a fall of the same percent do not cancel. You always end a little below the start, by the square.¦Aynı yüzdeyle çıkıp inmek birbirini götürmez. Her zaman başlangıcın biraz altında, karesi kadar aşağıda kalırsın.
p¦x^2¦The loss. The fall is taken from a larger number than the rise was.¦Kayıp. Düşüş, yükselişten daha büyük bir sayı üzerinden alınır.
d¦Averaged over many days this is volatility drag¦Çok güne yayılınca oynaklık kaybı olur¦\text{drag}\approx\frac{\sigma^2}2
b¦Exact. The order does not matter.¦Tamdır. Sıra fark etmez.
h¦Up 10, down 10: you are at 99.¦10 çık, 10 in: 99'dasın.
v¦x=5,10,20,30,40;P=100,200,500
q¦{P} rises {x}% and then falls {x}%. Where is it?¦{P} önce %{x} yükselip sonra %{x} düşüyor. Kaçta?
s¦Square of the percent¦Yüzdenin karesi¦(x%)^2¦k
s¦Take it off¦Onu çıkar¦P×(1 − k)
e¦P×(1+x%)×(1−x%)
@rec¦Gain needed after a loss¦Kaybı geri almak için gereken kazanç
f¦g=\frac{L}{1-L}
i¦After a loss you work with less money, so the way back is longer than the way down.¦Zarardan sonra daha az parayla çalışırsın; bu yüzden dönüş yolu düşüşten uzundur.
p¦L¦The loss you must win back.¦Geri kazanman gereken kayıp.
p¦1-L¦The money that is left to do the work.¦İşi yapacak olan, elde kalan para.
d¦Solve for the gain¦Kazancı yalnız bırak¦(1-L)(1+g)=1
b¦Exact. For small losses g ≈ L + L².¦Tamdır. Küçük kayıplarda g ≈ L + L².
h¦Lose 50, need 100.¦50 kaybet, 100 gerekir.
v¦L=10,20,25,40,50,60
q¦You lose {L}%. What gain in % brings you back?¦%{L} kaybettin. Başa dönmek için yüzde kaç kazanmalısın?
s¦What is left¦Elde kalan¦100 − L¦k
s¦Loss over what is left¦Kayıp bölü kalan¦L/k×100
u¦%
@gau¦Sum of 1 to n¦1'den n'ye toplam
f¦1+2+\dots+n=\frac{n(n+1)}2
i¦Pair the first with the last. Every pair gives n + 1, and there are n/2 pairs.¦İlk sayıyı sonuncuyla eşle. Her çift n + 1 verir, n/2 çift vardır.
p¦n+1¦First plus last: the value of each pair.¦İlk artı son: her çiftin değeri.
p¦\frac n2¦The number of pairs.¦Çift sayısı.
d¦Write the sum twice, once backwards¦Toplamı iki kere yaz, biri tersten¦2T=n(n+1)
b¦Exact. For any evenly spaced list: average of first and last, times the count.¦Tamdır. Eşit aralıklı her listede: ilk ile sonun ortalaması çarpı adet.
h¦First plus last, half as many times.¦İlk artı son, adedin yarısı kadar.
v¦n=10,12,20,25,36,50,100
q¦1 + 2 + … + {n} = ?¦1 + 2 + … + {n} = ?
s¦First plus last¦İlk artı son¦n + 1¦k
s¦Times half the count¦Adedin yarısıyla çarp¦k×n/2
@ssq¦Sum of squares¦Kareler toplamı
f¦1^2+2^2+\dots+n^2\approx\frac{\left(n+\frac12\right)^3}3
x¦\frac{n(n+1)(2n+1)}6
i¦Adding squares is like filling a pyramid, and a pyramid is one third of its box.¦Kareleri toplamak piramit doldurmak gibidir; piramit de kutusunun üçte biridir.
p¦\frac13¦The pyramid's share of its box.¦Piramidin kutusundaki payı.
p¦n+\frac12¦The half step corrects for the stairs on the side.¦Yarım adım, kenardaki basamakları düzeltir.
d¦Integral from ½ to n + ½¦½'den n + ½'ye integral¦\int x^2\,dx=\frac{x^3}3
b¦Under 1% off from n = 4 up.¦n = 4'ten sonra sapma %1'in altında.
h¦Cube over three, half a step further.¦Yarım adım ileri, küp bölü üç.
v¦n=5,6,8,10,12,20
q¦1² + 2² + … + {n}² ≈ ?¦1² + 2² + … + {n}² ≈ ?
s¦Half a step further¦Yarım adım ileri¦n + 0.5¦k
s¦Cube over three¦Küp bölü üç¦k^3/3
e¦n×(n+1)×(2×n+1)/6
@geo¦Endless shrinking series¦Sonsuz küçülen seri
f¦a+ar+ar^2+\dots=\frac a{1-r}
i¦Each term keeps the share r of the last one. The total is the first term divided by the share that is lost each time.¦Her terim öncekinin r kadarını korur. Toplam, ilk terim bölü her adımda kaybedilen paydır.
p¦a¦The first payment or term.¦İlk ödeme ya da terim.
p¦1-r¦The share lost at every step. The smaller it is, the longer the tail.¦Her adımda kaybolan pay. Küçüldükçe kuyruk uzar.
d¦The total is the first term plus r times itself¦Toplam, ilk terim artı kendisinin r katıdır¦T=a+rT
b¦Only for |r| below 1. It is the base of perpetuities and of "how long until it happens".¦Yalnız |r| 1'in altındayken. Sonsuz ödemenin ve "ne zaman olur" sorusunun temelidir.
h¦First over what is lost.¦İlk terim bölü kaybolan pay.
v¦a=1,2,5,10;r=50,75,80,90,95
q¦The first term is {a} and each next term is {r}% of the last. The endless sum?¦İlk terim {a}, her sonraki öncekinin %{r}'i. Sonsuz toplam?
s¦Share lost each time¦Her adımda kaybolan¦1 − r%¦k
s¦First over that¦İlk terim bölü bu¦a/k
@wav¦Weighted average by distance¦Uzaklıkla ağırlıklı ortalama
f¦\bar x=a+w\,(b-a)
i¦Do not multiply both numbers. Start at one and walk the weight's share of the gap.¦İki sayıyı da çarpma. Birinden başla, aradaki farkın ağırlık kadarını yürü.
p¦b-a¦The gap, usually a small number.¦Aradaki fark, çoğu zaman küçük bir sayı.
p¦w¦The weight of the second number: how far you walk.¦İkinci sayının ağırlığı: ne kadar yürüyeceğin.
d¦Collect the terms¦Terimleri topla¦(1-w)a+wb=a+w(b-a)
b¦Exact. It is also linear interpolation between two dates or two strikes.¦Tamdır. İki vade ya da iki kullanım arasında doğrusal ara değer de budur.
h¦Start at one, walk the share.¦Birinden başla, payın kadar yürü.
v¦a=40,42,50,96;g=2,5,8,10;w=20,25,30,60,75;b:=a+g
q¦{w}% of the size traded at {b}, the rest at {a}. Average price?¦Miktarın %{w}'i {b}, kalanı {a} fiyattan geçti. Ortalama fiyat?
s¦The gap¦Aradaki fark¦b − a¦k
s¦Walk the share¦Pay kadar yürü¦a + w%×k
@lgr¦Log return and simple return¦Log getiri ve basit getiri
f¦\ln(1+R)\approx R-\frac{R^2}2
i¦Log returns add up over time, simple returns do not. The two differ by half the square.¦Log getiriler zaman içinde toplanır, basit getiriler toplanmaz. Aralarındaki fark karenin yarısıdır.
p¦R¦The simple return.¦Basit getiri.
p¦\frac{R^2}2¦What compounding adds for free. The same half as in Itô's correction.¦Bileşiğin kendiliğinden eklediği. İtô düzeltmesindeki yarımla aynı.
d¦Invert e^y ≈ 1 + y + y²/2¦e^y ≈ 1 + y + y²/2 ifadesini ters çevir¦y\approx R-\tfrac12R^2
b¦Error about R³/3: 0.03% at 10%, 0.9% at 30%.¦Hata R³/3 kadar: %10'da %0.03, %30'da %0.9.
h¦Log is a little less: half the square.¦Log biraz azdır: karenin yarısı kadar.
v¦R=5,8,10,12,20
q¦A stock rises {R}%. Its log return in %?¦Hisse %{R} yükseldi. Log getirisi yüzde kaç?
s¦Half the square, in %¦Karenin yarısı, % olarak¦R^2/200¦k
s¦Take it off¦Çıkar¦R − k
e¦100×ln(1+R%)
u¦%
#men
@m11¦Times 11¦11 ile çarpma
f¦\overline{ab}\times11=100a+10(a+b)+b
i¦Write the two digits apart and put their sum in the middle.¦İki rakamı ayır, ortasına toplamlarını yaz.
p¦a+b¦The middle digit. If it is 10 or more, carry 1 to the left.¦Ortadaki rakam. 10 ya da fazlaysa 1'i sola aktar.
d¦11 is 10 + 1¦11, 10 + 1'dir¦n\times11=10n+n
b¦Exact. For longer numbers add each digit to its neighbour.¦Tamdır. Uzun sayılarda her rakamı komşusuyla topla.
h¦Split and drop the sum in.¦Ayır, ortaya toplamı koy.
v¦a=2,3,4,5,7;b=1,2,3,4,6;n:=10×a+b
q¦{n} × 11 = ?¦{n} × 11 = ?
s¦Sum of the digits¦Rakamların toplamı¦a + b¦k
s¦Hundreds, tens, ones¦Yüzler, onlar, birler¦100×a + 10×k + b
e¦n×11
@m5¦Times 5, 25, 125¦5, 25, 125 ile çarpma
f¦n\times25=\frac{n\times100}4
i¦5, 25 and 125 are pieces of 10, 100 and 1000. Add zeros and halve once, twice or three times.¦5, 25 ve 125; 10, 100 ve 1000'in parçalarıdır. Sıfır ekle, bir, iki ya da üç kere yarıla.
p¦100¦The round number that 25 belongs to.¦25'in ait olduğu yuvarlak sayı.
p¦\frac14¦Halve twice. For 5 halve once, for 125 three times.¦İki kere yarıla. 5 için bir, 125 için üç kere.
d¦25 is a quarter of 100¦25, 100'ün çeyreğidir¦25=\frac{100}4
b¦Exact. Dividing works backwards: n / 25 = 4n / 100.¦Tamdır. Bölme tersine çalışır: n / 25 = 4n / 100.
h¦Quarter it, add two zeros.¦Çeyreğini al, iki sıfır ekle.
v¦n=12,16,24,28,36,44,68,84
q¦{n} × 25 = ?¦{n} × 25 = ?
s¦A quarter¦Çeyreği¦n/4¦k
s¦Two zeros¦İki sıfır¦k×100
e¦n×25
@sq5¦Square of a number that ends in 5¦5 ile biten sayının karesi
f¦(10a+5)^2=100\,a(a+1)+25
i¦Multiply the tens digit by the next digit and write 25 behind it.¦Onlar rakamını bir sonrakiyle çarp, arkasına 25 yaz.
p¦a(a+1)¦The tens digit times its follower.¦Onlar rakamı çarpı bir fazlası.
p¦25¦Five squared, always the last two digits.¦Beşin karesi, hep son iki rakam.
d¦Multiply out and collect¦Aç ve topla¦100a^2+100a+25
b¦Exact. Also works for 2.5, 0.35 and so on: only the decimal point moves.¦Tamdır. 2.5, 0.35 gibi sayılarda da çalışır: yalnız virgül kayar.
h¦Digit times next digit, then 25.¦Rakam çarpı bir fazlası, sonra 25.
v¦a=2,3,4,6,7,8,9,10,11;n:=10×a+5
q¦{n}² = ?¦{n}² = ?
s¦Digit times the next one¦Rakam çarpı bir fazlası¦a×(a + 1)¦k
s¦Write 25 behind it¦Arkasına 25 yaz¦100×k + 25
e¦n^2
@pcs¦Swap the percent¦Yüzdeyi ters çevir
f¦a\%\text{ of }b=b\%\text{ of }a
i¦A percent is only a multiplication, and multiplication does not care about order. Pick the easier side.¦Yüzde yalnızca çarpmadır; çarpmada sıra fark etmez. Kolay tarafı seç.
p¦a\times b¦The same product both ways.¦İki yönde de aynı çarpım.
p¦\frac1{100}¦The percent sign. It can sit on either number.¦Yüzde işareti. İki sayıdan herhangi birinde durabilir.
d¦Both are the same product¦İkisi de aynı çarpım¦\frac{a\,b}{100}
b¦Exact.¦Tamdır.
h¦18% of 50 is 50% of 18.¦50'nin %18'i, 18'in %50'sidir.
v¦a=12,16,18,24,32,44,68;b=25,50,75
q¦{a}% of {b} = ?¦{b}'in %{a}'i = ?
s¦Swap: take b% of a¦Ters çevir: a'nın %b'si¦b%×a
@n100¦Two numbers near 100¦100'e yakın iki sayı
f¦(100-a)(100-b)=100\,(100-a-b)+ab
i¦Look at what is missing from 100. Take both gaps off, then add the product of the gaps.¦100'den eksik olana bak. İki eksiği de çıkar, sonra eksiklerin çarpımını ekle.
p¦100-a-b¦The first digits: take both gaps off 100.¦İlk rakamlar: 100'den iki eksiği de çıkar.
p¦ab¦The last two digits: the corner taken off twice.¦Son iki rakam: iki kere çıkarılan köşe.
d¦Multiply out¦Aç¦10000-100a-100b+ab
b¦Exact. It is also the chance that two unlikely things both do not happen.¦Tamdır. İki düşük olasılıklı olayın ikisinin de olmama şansı da budur.
h¦Gaps off, corner back.¦Eksikleri çıkar, köşeyi geri ver.
v¦a=2,3,4,6,7;b=1,3,5,8;m:=100−a;n:=100−b
q¦{m} × {n} = ?¦{m} × {n} = ?
s¦Both gaps off 100¦100'den iki eksiği çıkar¦100 − a − b¦k
s¦Two zeros plus the product¦İki sıfır artı çarpım¦100×k + a×b
e¦m×n
@dv9¦Dividing by 9, 11, 99¦9, 11, 99'a bölmek
f¦\frac n9=\frac n{10}\left(1+\frac19\right)\approx0.111\,n
i¦Ninths repeat their own digit: 1/9 = 0.111…, 5/9 = 0.555…¦Dokuzda birler kendi rakamını tekrarlar: 1/9 = 0.111…, 5/9 = 0.555…
p¦0.111¦One ninth: 0.1 plus a tenth of it, and so on.¦Dokuzda bir: 0.1, artı onun onda biri, böyle gider.
p¦n¦How many ninths.¦Kaç tane dokuzda bir.
d¦Endless series with ratio 1/10¦Ortak çarpanı 1/10 olan seri¦\frac19=\frac{0.1}{1-0.1}
b¦Three digits are enough on a desk: 0.1% off. 1/11 = 0.0909…, 1/99 = 0.0101…¦Masada üç basamak yeter: %0.1 sapar. 1/11 = 0.0909…, 1/99 = 0.0101…
h¦Ninths stutter.¦Dokuzda birler kekeler.
v¦n=2,4,5,7,8,20,50
q¦{n} / 9 = ?¦{n} / 9 = ?
s¦n times 0.111¦n kere 0.111¦n×0.111
e¦n/9
@sev¦Sevenths¦Yedide birler
f¦\frac17=0.\overline{142857}
i¦All sevenths use the same six digits in the same circle. Only the starting digit changes.¦Bütün yedide birler aynı altı rakamı aynı çemberde kullanır. Yalnız başlangıç rakamı değişir.
p¦14\;28\;57¦Double and double again: 14, 28, 56 plus the carry gives 57.¦Katla, bir daha katla: 14, 28, 56 ve eldeyle 57.
p¦\text{start}¦Order the starting digits: 1, 2, 4, 5, 7, 8 for 1/7 to 6/7.¦Başlangıç rakamları sırayla 1, 2, 4, 5, 7, 8: 1/7'den 6/7'ye.
d¦999999 is seven times this number¦999999, bu sayının yedi katıdır¦142857\times7=999999
b¦0.143 per seventh is enough in the head.¦Kafadan her yedide bir için 0.143 yeter.
h¦14, 28, 57 in a circle.¦Çember halinde 14, 28, 57.
v¦n=1,2,3,4,5,6,10,20
q¦{n} / 7 = ?¦{n} / 7 = ?
s¦n times 0.143¦n kere 0.143¦n×0.143
e¦n/7
@dnr¦Dividing by a number near a round one¦Yuvarlağa yakın sayıya bölmek
f¦\frac{a}{m(1+x)}\approx\frac am\,(1-x)
i¦Divide by the round number, then repair by the same percent the other way.¦Yuvarlak sayıya böl, sonra aynı yüzdeyle ters yönde düzelt.
p¦m¦The round divisor you wish you had.¦Keşke bölen o olsaydı dediğin yuvarlak sayı.
p¦1-x¦The divisor is x% larger, so the answer is x% smaller.¦Bölen %x büyük, demek ki cevap %x küçük.
d¦From the rule for 1/(1+x)¦1/(1+x) kuralından¦\frac1{1+x}\approx1-x
b¦Good to 0.3% while x stays within 5%.¦x %5 içinde kaldıkça %0.3 hassas.
h¦Round first, then bend it back.¦Önce yuvarla, sonra geri bük.
v¦a=120,150,300,480;m=50,100;x=2,3,4;k:=m×(1+x%)
q¦{a} / {k} = ?¦{a} / {k} = ?
s¦By the round number¦Yuvarlak sayıyla¦a/m¦y
s¦Take x% off¦%x düş¦y×(1 − x%)
e¦a/k
@add¦Percents that follow each other¦Art arda gelen yüzdeler
f¦(1+a)(1+b)-1=a+b+ab
i¦Two percents in a row: add them, then add the product as the extra.¦Art arda iki yüzde: topla, sonra çarpımlarını fazlalık olarak ekle.
p¦a+b¦The plain sum, nearly all of it.¦Düz toplam, neredeyse tamamı.
p¦ab¦The second percent also works on the first gain.¦İkinci yüzde, ilk kazancın üstünde de çalışır.
d¦Multiply out¦Aç¦1+a+b+ab
b¦Exact. Signs count: a fall is a negative percent.¦Tamdır. İşaret önemli: düşüş eksi yüzdedir.
h¦Sum plus product.¦Toplam artı çarpım.
v¦a=5,10,20,30;b=4,10,20,36
q¦Up {a}%, then up {b}%. In total, %?¦Önce %{a}, sonra %{b} artış. Toplam yüzde kaç?
s¦Product, in %¦Çarpım, % olarak¦a×b/100¦k
s¦Sum plus product¦Toplam artı çarpım¦a + b + k
e¦100×((1+a%)×(1+b%)−1)
u¦%
@bps¦Basis points to money¦Baz puandan paraya
f¦1\text{ bp of }1\text{ million}=100
i¦A basis point is one hundredth of a percent. On a million that is 100. Everything else is counting millions.¦Baz puan, yüzdenin yüzde biridir. Bir milyonda 100 eder. Gerisi milyonları saymaktır.
p¦100¦One million over ten thousand.¦Bir milyon bölü on bin.
p¦\text{days}/365¦A yearly rate is earned only for the days held.¦Yıllık oran yalnız taşınan gün kadar kazandırır.
d¦One bp is 0.0001¦Bir bp 0.0001'dir¦10^6\times10^{-4}=100
b¦For a rate, scale by the days. For a price or a fee, do not.¦Oransa günle ölçekle. Fiyat ya da komisyonsa ölçekleme.
h¦A bp on a million is a hundred.¦Milyonda bir bp, yüz.
v¦N=5,10,25,50;b=5,20,40,100;d=30,73,91,365
q¦{b} bp a year on {N} million for {d} days (365 basis). How much?¦{N} milyon üstünde yılda {b} bp, {d} gün (365 bazı). Kaç para?
s¦For a full year¦Tam yıl için¦100×N×b¦Y
s¦Only for the days¦Yalnız bu günler için¦Y×d/365
@nin¦Check by nines¦Dokuzla sağlama
f¦n\equiv\text{digit sum}\pmod 9
i¦A number and the sum of its digits leave the same remainder by 9. Check a product in two seconds.¦Bir sayı ile rakamlarının toplamı 9'a bölününce aynı kalanı verir. Çarpımı iki saniyede sına.
p¦\text{digit sum}¦Add the digits until one digit is left. A 9 counts as 0.¦Tek rakam kalana kadar rakamları topla. 9, sıfır sayılır.
p¦9¦10, 100 and 1000 all leave remainder 1, so the place of a digit does not matter.¦10, 100 ve 1000'in hepsi 1 kalanı verir; rakamın yeri fark etmez.
d¦Every power of ten is a multiple of nine plus one¦Her on kuvveti, dokuzun katı artı birdir¦10^k=9m+1
b¦It finds wrong digits, but not two digits that changed places.¦Yanlış rakamı bulur, yer değiştirmiş iki rakamı bulamaz.
h¦Add the digits, throw out the nines.¦Rakamları topla, dokuzları at.
v¦a=4,5,7,8;b=2,3,6;c=1,5,8;n:=100×a+10×b+c
q¦What does {n} leave when divided by 9?¦{n}, 9'a bölününce kaç kalır?
s¦Digit sum¦Rakam toplamı¦a + b + c¦k
s¦Take the nines out¦Dokuzları at¦mod9(k)
#exp
@eul¦Estimating e¦e sayısını tahmin etmek
f¦e\approx1+1+\frac12+\frac16+\frac1{24}+\frac1{120}
x¦e=\lim_{n\to\infty}\left(1+\frac1n\right)^n
i¦Put 1 in a bank at 100% a year. Paid once, you have 2. Paid every instant, you have e = 2.71828. The series adds the layers: capital, interest, interest on interest.¦1'i yılda %100 faizle bankaya koy. Bir kere ödenirse 2 olur. Her an ödenirse e = 2.71828. Seri katları toplar: ana para, faiz, faizin faizi.
p¦1+1¦The capital and the simple interest.¦Ana para ve basit faiz.
p¦\frac12¦Interest on interest: on average it worked only half of the year.¦Faizin faizi: ortalama yarım yıl çalıştı.
p¦\frac1{n!}¦Each deeper layer has to wait for all layers before it, so it shrinks fast: 1/6, 1/24, 1/120.¦Her derin kat, öncekilerin hepsini bekler; bu yüzden hızla küçülür: 1/6, 1/24, 1/120.
d¦Divide each term by the next whole number¦Her terimi bir sonraki tam sayıya böl¦\frac12\xrightarrow{\div3}\frac16\xrightarrow{\div4}\frac1{24}
b¦Three terms give 2.5, four 2.667, five 2.708, six 2.717. The direct way is slow: \((1+\frac1n)^n\) is short by about e/(2n).¦Üç terim 2.5, dört 2.667, beş 2.708, altı 2.717 verir. Doğrudan yol yavaştır: \((1+\frac1n)^n\) yaklaşık e/(2n) eksik kalır.
h¦2.7, then 1828 twice: 2.718281828. And 19/7 = 2.714.¦2.7, sonra iki kere 1828: 2.718281828. Bir de 19/7 = 2.714.
v¦n=4,5,6
q¦Add the first {n} terms of 1 + 1 + 1/2 + 1/6 + 1/24 + 1/120. Which estimate of e do you get?¦1 + 1 + 1/2 + 1/6 + 1/24 + 1/120 serisinin ilk {n} terimini topla. e için hangi tahmin çıkar?
s¦First three terms¦İlk üç terim¦1 + 1 + 1/2¦a
s¦The later terms¦Sonraki terimler¦etail(n)¦b
s¦Together¦Hepsi¦a + b
e¦e
t¦3
@epw¦e to a whole power¦e'nin tam kuvveti
f¦e^1=2.72,\quad e^2=7.39,\quad e^3=20.1,\quad e^{2.3}=10
i¦Know three anchors and build the rest. e³ is almost exactly 20 and e^2.3 is 10.¦Üç dayanağı bil, gerisini kur. e³ neredeyse tam 20, e^2.3 ise 10'dur.
p¦e^3\approx20¦The best anchor: 20.09. Each step of 3 multiplies by 20.¦En iyi dayanak: 20.09. Her 3 adım 20 ile çarpar.
p¦e^{0.7}\approx2¦ln 2 = 0.693. Each step of 0.7 doubles.¦ln 2 = 0.693. Her 0.7 adım ikiye katlar.
d¦Powers add in the exponent¦Üsler toplanır¦e^{a+b}=e^a\,e^b
b¦e³ ≈ 20 is 0.4% low. Used three times (e⁹) it is 1.3% low.¦e³ ≈ 20, %0.4 düşüktür. Üç kere kullanınca (e⁹) %1.3 düşük olur.
h¦e cubed is twenty.¦e küp yirmidir.
v¦k=1,2,3;c=0,1,2;x:=3×k+c
q¦e to the power {x} ≈ ?¦e üssü {x} ≈ ?
s¦Threes: 20 for each¦Üçlükler: her biri 20¦20^k¦a
s¦The rest: 1, 2.72 or 7.39¦Kalan: 1, 2.72 ya da 7.39¦ew(c)¦b
s¦Multiply¦Çarp¦a×b
e¦e^x
@exs¦e to a small power¦e'nin küçük kuvveti
f¦e^x\approx1+x+\frac{x^2}2
i¦For small x the exponential is a straight line plus a small bend.¦Küçük x'te üstel fonksiyon, düz bir çizgi artı küçük bir büküntüdür.
p¦1+x¦The straight line: simple growth.¦Düz çizgi: basit büyüme.
p¦\frac{x^2}2¦The bend: growth on growth.¦Büküntü: büyümenin üstüne büyüme.
d¦The first terms of the series for e¦e serisinin ilk terimleri¦e^x=\sum\frac{x^n}{n!}
b¦The error is x³/6: 0.02% at 0.1, 0.5% at 0.3, 2% at 0.5.¦Hata x³/6: 0.1'de %0.02, 0.3'te %0.5, 0.5'te %2.
h¦One, plus x, plus half the square.¦Bir, artı x, artı karenin yarısı.
v¦x=0.05,0.1,0.15,0.2,0.3
q¦e to the power {x} ≈ ?¦e üssü {x} ≈ ?
s¦Half the square¦Karenin yarısı¦x^2/2¦k
s¦Add up¦Topla¦1 + x + k
e¦e^x
@exn¦e to a minus power¦e'nin eksi kuvveti
f¦e^{-x}\approx2^{-x/0.7}
i¦Decay is halving. Every 0.7 in the exponent halves the number.¦Azalma, yarılanmadır. Üsteki her 0.7 sayıyı yarıya indirir.
p¦0.7¦ln 2 = 0.693, the size of one halving.¦ln 2 = 0.693, bir yarılanmanın boyu.
p¦\frac x{0.7}¦How many halvings you pass.¦Kaç yarılanma geçtiğin.
d¦Write e as a power of 2¦e'yi 2'nin kuvveti olarak yaz¦e^{-x}=2^{-x/\ln2}
b¦About 1% off per halving. Learn e^−1 = 0.37, e^−2 = 0.135, e^−3 = 0.05.¦Her yarılanmada yaklaşık %1 sapar. e^−1 = 0.37, e^−2 = 0.135, e^−3 = 0.05 değerlerini ezberle.
h¦0.7 is a half, 1.4 a quarter, 2.1 an eighth.¦0.7 yarım, 1.4 çeyrek, 2.1 sekizde bir.
v¦x=0.7,1.4,2.1,2.8,3.5
q¦e to the power −{x} ≈ ?¦e üssü −{x} ≈ ?
s¦Number of halvings¦Yarılanma sayısı¦x/0.7¦k
s¦Halve that often¦O kadar yarıla¦1/2^k
e¦e^(−x)
@e37¦The 37% and 63% rule¦%37 ve %63 kuralı
f¦\left(1-\frac1n\right)^n\approx e^{-1}\approx0.37
i¦Try something with chance 1/n exactly n times. About 37% of the time it never happens, 63% it happens at least once.¦Olasılığı 1/n olan bir şeyi tam n kere dene. Yaklaşık %37 hiç olmaz, %63 en az bir kere olur.
p¦\frac1n¦The chance of one try.¦Tek denemenin olasılığı.
p¦n¦The number of tries, chosen so that you expect one hit.¦Deneme sayısı; ortalama bir isabet beklenecek kadar.
p¦e^{-1}¦The limit. For small n the true value is a little lower: 0.335 at n = 6.¦Sınır değer. Küçük n'de gerçek değer biraz düşüktür: n = 6'da 0.335.
d¦Take the log of the power¦Kuvvetin logunu al¦n\ln\left(1-\tfrac1n\right)\approx-1
b¦Short by 1/(2n): 5% at n = 10, 1% at n = 50.¦1/(2n) kadar sapar: n = 10'da %5, n = 50'de %1.
h¦One expected hit still misses 37% of the time.¦Ortalama bir isabet beklesen bile %37 hiç gelmez.
v¦n=20,38,52,100
q¦A 1-in-{n} event, {n} tries. Chance in % that it happens at least once?¦{n}'de 1 olasılıklı olay, {n} deneme. En az bir kere olma şansı yüzde kaç?
s¦Never¦Hiç olmaması¦100×0.37¦k
s¦At least once¦En az bir kere¦100 − k
e¦100×(1−(1−1/n)^n)
u¦%
@lnk¦ln from three numbers¦Üç sayıdan ln
f¦\ln2=0.69,\quad\ln3=1.10,\quad\ln10=2.30
i¦Split the number into 2s, 3s and 10s. Logs turn the product into a sum.¦Sayıyı 2, 3 ve 10 çarpanlarına ayır. Log, çarpımı toplama çevirir.
p¦\ln2=0.69¦One doubling. Also the reason for the rule of 70.¦Bir ikiye katlama. 70 kuralının sebebi de bu.
p¦\ln3=1.10¦One tripling.¦Bir üçe katlama.
p¦\ln10=2.30¦One more zero.¦Bir sıfır daha.
d¦The log of a product¦Çarpımın logu¦\ln(ab)=\ln a+\ln b
b¦Use 0.693, 1.099, 2.303 when the third digit counts. ln 7 = 1.95 and ln 5 = 1.61 complete the set.¦Üçüncü basamak önemliyse 0.693, 1.099, 2.303 kullan. ln 7 = 1.95 ve ln 5 = 1.61 seti tamamlar.
h¦Two: 0.69, three: 1.1, ten: 2.3.¦İki: 0.69, üç: 1.1, on: 2.3.
v¦a=1,2,3;b=1,2;c=0,1;n:=2^a×3^b×10^c
q¦ln {n} ≈ ?¦ln {n} ≈ ?
s¦Twos in the number¦Sayıdaki ikiler¦a×0.69¦A
s¦Threes¦Üçler¦b×1.1¦B
s¦Add the tens¦Onları da ekle¦A + B + c×2.3
e¦ln(n)
@lna¦ln of a ratio near 1¦1'e yakın oranın ln'i
f¦\ln\frac KS\approx\frac{K-S}{(K+S)/2}
i¦The log distance between two prices is the gap divided by the middle, not by either end.¦İki fiyat arasındaki log uzaklık, farkın uçlara değil ortaya bölünmesidir.
p¦K-S¦The gap in points.¦Puan olarak fark.
p¦\frac{K+S}2¦The middle. It cancels the x²/2 error that dividing by S would leave.¦Orta nokta. S'ye bölmenin bırakacağı x²/2 hatasını yok eder.
d¦The slope of ln at the middle¦ln'in ortadaki eğimi¦\frac{d\ln x}{dx}=\frac1x
b¦0.1% off for a 10% gap, 1% off for 40%.¦%10 farkta %0.1, %40 farkta %1 sapar.
h¦Gap over the middle.¦Fark bölü orta.
v¦S=100,50,80;x=5,10,15,20;K:=S×(1+x%)
q¦ln({K} / {S}) ≈ ?¦ln({K} / {S}) ≈ ?
s¦The middle¦Orta¦(K + S)/2¦m
s¦Gap over the middle¦Fark bölü orta¦(K − S)/m
e¦ln(K/S)
@lg10¦log₁₀ in the head¦Kafadan log₁₀
f¦\log_{10}2=0.30,\quad\log_{10}3=0.48,\quad\log_{10}7=0.845
i¦The whole part counts the zeros, the rest comes from the first digits.¦Tam kısım sıfırları sayar, gerisi baştaki rakamlardan gelir.
p¦0.30¦log of 2, from 2¹⁰ ≈ 10³.¦2'nin logu; 2¹⁰ ≈ 10³'ten gelir.
p¦0.48¦log of 3. Nine is 0.95, just under one.¦3'ün logu. Dokuz 0.95'tir, birin hemen altı.
d¦From ln to log₁₀ divide by 2.3¦ln'den log₁₀'a 2.3'e bölerek geç¦\log_{10}x=\frac{\ln x}{2.303}
b¦Two digits are enough to know how many digits an answer has.¦Bir cevabın kaç basamaklı olduğunu bilmek için iki basamak yeter.
h¦Two is 0.30, three is 0.48, five is 0.70.¦İki 0.30, üç 0.48, beş 0.70.
v¦a=1,2,3;c=1,2,3,6;n:=2^a×10^c
q¦log₁₀ of {n} ≈ ?¦{n} sayısının log₁₀'u ≈ ?
s¦From the twos¦İkilerden¦a×0.3¦A
s¦Add the zeros¦Sıfırları ekle¦A + c
e¦ln(n)/ln(10)
@p10¦2¹⁰ ≈ 1000¦2¹⁰ ≈ 1000
f¦2^{10}=1024\approx10^3
i¦Ten doublings are a factor of a thousand. Turns any power of two into zeros.¦On kere ikiye katlamak bin kattır. İkinin her kuvvetini sıfırlara çevirir.
p¦10^3¦Each ten in the exponent gives three zeros.¦Üsteki her on, üç sıfır verir.
p¦1.024¦The 2.4% you leave out each time. Add it back for large powers.¦Her seferinde dışarıda bıraktığın %2.4. Büyük kuvvette geri ekle.
d¦Split the exponent¦Üssü ayır¦2^{23}=2^{20}\cdot2^3\approx8\cdot10^6
b¦2.4% low per ten: 5% at 2²⁰, 7% at 2³⁰.¦Her onda %2.4 düşük: 2²⁰'de %5, 2³⁰'da %7.
h¦Ten twos, three zeros.¦On iki, üç sıfır.
v¦k=1,2;c=0,1,2,3,4,5;x:=10×k+c
q¦2 to the power {x} ≈ ?¦2 üssü {x} ≈ ?
s¦Tens give zeros¦Onluklar sıfır verir¦1000^k¦A
s¦The rest¦Kalan¦2^c¦B
s¦Multiply¦Çarp¦A×B
e¦2^x
t¦6
@rot¦Any square root¦Herhangi bir karekök
f¦\sqrt n\approx a+\frac{n-a^2}{2a}
i¦Take the nearest square you know, then share the rest over two sides.¦Bildiğin en yakın kareyi al, artanı iki kenara paylaştır.
p¦a¦The root of the nearest square.¦En yakın karenin kökü.
p¦n-a^2¦What is left over (or missing).¦Artan (ya da eksik) kısım.
p¦2a¦The square grows on two sides, each a long.¦Kare iki kenardan büyür, her birinin boyu a.
d¦Leave the small corner out¦Küçük köşeyi bırak¦(a+x)^2\approx a^2+2ax
b¦Always a hair too high. With the nearest square the error is below 0.5% from n = 20 up.¦Hep çok az yüksek çıkar. En yakın kareyle n = 20'den sonra hata %0.5'in altındadır.
h¦Nearest square, rest over twice the root.¦En yakın kare, artan bölü iki kök.
v¦a=5,6,7,8,9,10,12,16;g=−4,−3,2,3,5;n:=a^2+g
q¦√{n} ≈ ?¦√{n} ≈ ?
s¦Left over from the nearest square¦En yakın kareden artan¦n − a^2¦k
s¦Over twice the root¦İki köke böl¦a + k/(2×a)
e¦√(n)
@rtk¦Roots worth knowing¦Bilinmesi gereken kökler
f¦\sqrt2=1.41,\ \sqrt3=1.73,\ \sqrt5=2.24,\ \sqrt{10}=3.16
i¦Pull out a square and use one of four roots.¦Bir tam kareyi dışarı çıkar, dört kökten birini kullan.
p¦\sqrt2=1.41¦Doubling the time multiplies the move by this.¦Süreyi ikiye katlamak hareketi bununla çarpar.
p¦\sqrt{10}=3.16¦For an odd number of zeros. Close to π.¦Tek sayıda sıfır için. π'ye çok yakındır.
d¦Roots split over products¦Kök, çarpıma dağılır¦\sqrt{a^2b}=a\sqrt b
b¦Three digits: under 0.3% off.¦Üç basamak: %0.3'ten az sapar.
h¦1.41, 1.73, 2.24, 3.16.¦1.41, 1.73, 2.24, 3.16.
v¦a=2,3,4,5,10,20;b=2,3,5,10;n:=a^2×b
q¦√{n} ≈ ? (pull out {a})¦√{n} ≈ ? ({a} dışarı çıkar)
s¦The known root¦Bilinen kök¦rt(b)¦k
s¦Times what you pulled out¦Dışarı çıkanla çarp¦a×k
e¦√(n)
@bel¦The bell's constants¦Çanın sabitleri
f¦\frac1{\sqrt{2\pi}}\approx0.40,\quad\sqrt{\frac2\pi}\approx0.80,\quad\sqrt{\frac\pi2}\approx1.25
i¦Three numbers that come from π and rule option pricing in the head.¦π'den gelen ve kafadan opsiyon fiyatlamayı yöneten üç sayı.
p¦0.40¦Height of the bell. An ATM option is 0.4 of the move.¦Çanın yüksekliği. ATM opsiyon hareketin 0.4'üdür.
p¦0.80¦The average move without its sign. The ATM straddle.¦İşaretsiz ortalama hareket. ATM straddle.
p¦1.25¦The way back: from straddle to one sigma.¦Dönüş yolu: straddle'dan bir sigmaya.
d¦√(2π) ≈ 2.507¦√(2π) ≈ 2.507¦\frac1{2.507}=0.399
b¦All three are 0.3% off, far less than the noise in any volatility.¦Üçü de %0.3 sapar; herhangi bir oynaklıktaki belirsizlikten çok daha az.
h¦0.4, 0.8, 1.25.¦0.4, 0.8, 1.25.
v¦A=5,8,10,12,20,25
q¦One sigma is {A} points. How large is the average move without its sign?¦Bir sigma {A} puan. İşaretsiz ortalama hareket kaç puan?
s¦0.8 of a sigma¦Bir sigmanın 0.8'i¦0.8×A
e¦A×√(2/π)
@fac¦Large factorials (Stirling)¦Büyük faktöriyel (Stirling)
f¦n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n
i¦The product 1·2·…·n behaves like n copies of n/e, with a slowly growing factor in front.¦1·2·…·n çarpımı, n tane n/e gibi davranır; önünde yavaş büyüyen bir çarpan vardır.
p¦\frac ne¦The typical (geometric average) factor in the product.¦Çarpımdaki tipik (geometrik ortalama) çarpan.
p¦\sqrt{2\pi n}¦Corrects the ends. The same √(2π) as in the bell.¦Uçları düzeltir. Çandaki √(2π) ile aynı.
d¦The log is a sum, the sum is almost an integral¦Log bir toplamdır, toplam neredeyse integraldir¦\ln n!\approx n\ln n-n
b¦Short by 1/(12n): 1.7% at n = 5, 0.8% at 10.¦1/(12n) kadar eksik: n = 5'te %1.7, 10'da %0.8.
h¦n over e, n times.¦n bölü e, n kere.
v¦n=4,5,6,7,8
q¦{n}! by Stirling ≈ ?¦Stirling ile {n}! ≈ ?
s¦n over e¦n bölü e¦n/2.718¦k
s¦Factor in front¦Öndeki çarpan¦√(6.283×n)¦c
s¦Put together¦Birleştir¦c×k^n
e¦n!
`;

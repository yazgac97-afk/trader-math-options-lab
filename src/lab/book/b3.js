// Formula book 3: interest and loans, options (texts are in dtx.js, here the numbers), futures and forwards.
export default String.raw`
#int
@r72¦Rule of 72 (and 70)¦72 kuralı (ve 70)
f¦n\approx\frac{72}{r\%}
x¦n=\frac{\ln2}{\ln(1+r)}
i¦How many years until money doubles? Divide 72 by the rate. It is ln 2 in disguise, with a number that is easy to divide.¦Para kaç yılda ikiye katlanır? 72'yi faize böl. Bu, bölmesi kolay bir sayıyla giyinmiş ln 2'dir.
p¦72¦ln 2 is 69.3. Yearly compounding needs a little more, and 72 divides by 2, 3, 4, 6, 8, 9, 12.¦ln 2, 69.3'tür. Yıllık bileşik biraz fazlasını ister; 72 ise 2, 3, 4, 6, 8, 9, 12'ye bölünür.
p¦r\%¦The rate per period, in percent. Years or months, both work.¦Dönem başına faiz, yüzde. Yıl da olur ay da.
d¦Solve for the time¦Süreyi yalnız bırak¦(1+r)^n=2
b¦Best near 8%. For low or continuous rates use 70. At 36% it says 2.0 years, the truth is 2.25: add 1 to the 72 for every 3 points above 8.¦En iyi %8 civarında. Düşük ya da sürekli faizde 70 kullan. %36'da 2.0 yıl der, doğrusu 2.25'tir: %8'in üstündeki her 3 puan için 72'ye 1 ekle.
h¦72 over the rate.¦72 bölü faiz.
v¦r=4,6,8,9,12
q¦Money grows {r}% a year. Years to double?¦Para yılda %{r} büyüyor. Kaç yılda ikiye katlanır?
s¦72 over the rate¦72 bölü faiz¦72/r
e¦ln(2)/ln(1+r%)
@r72h¦Doubling at high rates¦Yüksek faizde ikiye katlama
f¦n\approx\frac{72+\frac{r-8}3}{r}
i¦At Turkish rates the plain 72 is too quick. One extra for every three points above eight repairs it.¦TL faizlerinde düz 72 fazla hızlıdır. Sekizin üstündeki her üç puan için bir ekle, düzelir.
p¦\frac{r-8}3¦The repair. 72 is tuned to 8%.¦Düzeltme. 72, %8'e göre ayarlıdır.
p¦r¦The rate in percent.¦Yüzde olarak faiz.
d¦ln(1+r) falls behind r as r grows¦r büyüdükçe ln(1+r), r'nin gerisinde kalır¦\frac{r}{\ln(1+r)}\approx1+\frac r2
b¦Under 1% off from 3% up to 60%.¦%3'ten %60'a kadar sapma %1'in altında.
h¦Three points up, one more on the 72.¦Üç puan yukarı, 72'ye bir ekle.
v¦r=20,26,35,38,44,50
q¦Money grows {r}% a year. Years to double?¦Para yılda %{r} büyüyor. Kaç yılda ikiye katlanır?
s¦Adjusted 72¦Düzeltilmiş 72¦72 + (r − 8)/3¦k
s¦Over the rate¦Faize böl¦k/r
e¦ln(2)/ln(1+r%)
@r114¦Tripling and quadrupling¦Üçe ve dörde katlama
f¦\times3:\ \frac{114}{r},\qquad\times4:\ \frac{144}{r},\qquad\times10:\ \frac{240}{r}
i¦The same rule with another log: 110 for three, two doublings for four, 230 for ten, each a little enlarged.¦Aynı kuralın başka logu: üç için 110, dört için iki katlama, on için 230; hepsi biraz büyütülmüş.
p¦114¦ln 3 = 1.10 with the same 4% extra as in 72.¦ln 3 = 1.10, 72'deki %4 fazlalıkla.
p¦240¦ln 10 = 2.30 with that extra.¦ln 10 = 2.30, o fazlalıkla.
d¦Any multiple M¦Herhangi bir M katı¦n=\frac{\ln M}{\ln(1+r)}
b¦Best between 6% and 10%.¦En iyi %6 ile %10 arasında.
h¦72, 114, 144, 240.¦72, 114, 144, 240.
v¦r=5,6,8,10,12
q¦At {r}% a year, years until money triples?¦Yılda %{r} ile para kaç yılda üçe katlanır?
s¦114 over the rate¦114 bölü faiz¦114/r
e¦ln(3)/ln(1+r%)
@sim¦Simple interest for days¦Gün faizi (basit)
f¦I=P\times r\times\frac{d}{365}
i¦One percent for a year is one 365th of a percent per day. Take 1% of the capital first and count from there.¦Yıllık yüzde, günde onun 365'te biridir. Önce ana paranın %1'ini bul, oradan say.
p¦P¦The capital.¦Ana para.
p¦\frac d{365}¦The share of the year. 73 days are a fifth, 91 a quarter, 30 a twelfth.¦Yılın payı. 73 gün beşte bir, 91 gün dörtte bir, 30 gün on ikide bir.
d¦Interest per day¦Günlük faiz¦\frac{P\,r}{365}
b¦Exact when the basis is 365. With 360 the interest is 1.4% larger.¦Baz 365 ise tamdır. 360'ta faiz %1.4 daha büyüktür.
h¦Share of the year times yearly interest.¦Yılın payı çarpı yıllık faiz.
v¦P=100000,250000,1000000;r=30,36,40;d=30,32,73,91
q¦{P} TL at {r}% simple for {d} days. Interest in TL?¦{P} TL, basit %{r}, {d} gün. Faiz kaç TL?
s¦Interest for a year¦Bir yıllık faiz¦P×r%¦Y
s¦Share of the year¦Yılın payı¦Y×d/365
@pri¦Principal from the final amount¦Vade sonu tutardan ana para
f¦P=\frac{A}{1+rT}\approx A\,\left(1-rT+(rT)^2\right)
i¦You know what comes back and want what was put in. Take the interest off, then give the square back.¦Ne döneceğini biliyorsun, ne yatırıldığını arıyorsun. Faizi çıkar, sonra karesini geri ver.
p¦A¦The amount at the end.¦Vade sonundaki tutar.
p¦rT¦Interest for the period as a share.¦Dönemin faizi, oran olarak.
p¦(rT)^2¦The interest was earned on P, not on A. This repairs it.¦Faiz A'nın değil P'nin üstünde kazanıldı. Bu onu düzeltir.
d¦Rule for 1/(1+x)¦1/(1+x) kuralı¦\frac1{1+x}\approx1-x+x^2
b¦0.1% off for rT = 10%, 1% for 22%. Above that divide exactly.¦rT = %10'da %0.1, %22'de %1 sapar. Üstünde tam böl.
h¦Off the interest, back the square.¦Faizi düş, karesini geri ver.
v¦A=100000,500000,1000000;r=30,36,40;d=32,46,73
q¦You receive {A} TL after {d} days at {r}% simple. What was the principal?¦{d} gün sonra basit %{r} ile {A} TL alıyorsun. Ana para neydi?
s¦Interest for the period¦Dönem faizi¦r%×d/365¦x
s¦Factor¦Çarpan¦1 − x + x^2¦k
s¦Principal¦Ana para¦A×k
e¦A/(1+r%×d/365)
@cmp¦Simple rate to yearly compound¦Basit faizden yıllık bileşiğe
f¦r_{comp}\approx r+\frac{r^2}2\left(1-\frac1m\right)
x¦r_{comp}=\left(1+\frac rm\right)^m-1
i¦Rolling a simple rate m times earns interest on interest. The extra is half the square, a little less when you roll rarely.¦Basit faizi m kere çevirmek faizin faizini kazandırır. Fazlalık karenin yarısıdır; az çeviriyorsan biraz daha az.
p¦\frac{r^2}2¦Interest on interest over the year.¦Yıl boyunca faizin faizi.
p¦1-\frac1m¦The first period earns nothing extra.¦İlk dönem fazladan bir şey kazanmaz.
d¦Second term of the power¦Kuvvetin ikinci terimi¦\binom m2\frac{r^2}{m^2}
b¦At 36% monthly the third term adds another 0.6 points: 42.6 is the truth, 41.9 the rule.¦%36 aylıkta üçüncü terim 0.6 puan daha ekler: doğrusu 42.6, kural 41.9.
h¦Rate plus half its square.¦Faiz artı karesinin yarısı.
v¦r=20,24,30,36,40;m=2,4,12
q¦{r}% simple, rolled {m} times a year. Yearly compound rate in %?¦Basit %{r}, yılda {m} kere çevriliyor. Yıllık bileşik yüzde kaç?
s¦Half the square, in %¦Karenin yarısı, %¦r^2/200¦k
s¦Less the first period¦İlk dönemi çıkar¦k×(1 − 1/m)¦j
s¦Add to the rate¦Faize ekle¦r + j
e¦100×((1+r%/m)^m−1)
u¦%
@rea¦Real interest rate¦Reel faiz
f¦r_{real}=\frac{1+r}{1+\pi}-1=\frac{r-\pi}{1+\pi}
i¦What is left after prices have grown. At high inflation you must also divide by the grown prices.¦Fiyatlar arttıktan sonra elde kalan. Yüksek enflasyonda büyümüş fiyatlara da bölmen gerekir.
p¦r-\pi¦The plain difference, right at low inflation.¦Düz fark; düşük enflasyonda yeterlidir.
p¦1+\pi¦The gain is paid in money that is worth less.¦Kazanç, değeri azalmış parayla ödenir.
d¦Growth of goods you can buy¦Alabildiğin malın büyümesi¦1+r_{real}=\frac{1+r}{1+\pi}
b¦Exact. The plain difference overstates it by a third at 33% inflation.¦Tamdır. %33 enflasyonda düz fark üçte bir fazla gösterir.
h¦Difference over grown prices.¦Fark bölü büyümüş fiyat.
v¦r=36,40,45,50;p=25,30,32
q¦Compound rate {r}%, inflation {p}%. Real rate in %?¦Bileşik faiz %{r}, enflasyon %{p}. Reel faiz yüzde kaç?
s¦Difference¦Fark¦r − p¦k
s¦Over grown prices¦Büyümüş fiyata böl¦k/(1 + p%)
u¦%
@pmt¦Loan payment in the head¦Kafadan kredi taksiti
f¦M\approx\frac Pn+\frac{P\,i}2\left(1+\frac1n\right)
x¦M=\frac{P\,i}{1-(1+i)^{-n}}
i¦Each month you pay back a slice of the capital, and interest on the debt that is left. On average half of the debt is left.¦Her ay ana paranın bir dilimini ve kalan borcun faizini ödersin. Ortalama borcun yarısı kalır.
p¦\frac Pn¦The slice of the capital.¦Ana para dilimi.
p¦\frac{P\,i}2¦Interest on the average debt, half of the capital.¦Ortalama borcun, yani ana paranın yarısının faizi.
p¦1+\frac1n¦The debt only falls after a payment, so the average is a bit above half.¦Borç ancak ödemeden sonra düşer; ortalama yarımın biraz üstündedir.
d¦Average debt over n months¦n ayın ortalama borcu¦\frac P2\left(1+\frac1n\right)
b¦Too low once n·i passes about 0.4: 1% low at 12 × 3%, 6% low at 36 × 3%. Then use the exact form.¦n·i yaklaşık 0.4'ü geçince düşük kalır: 12 × %3'te %1, 36 × %3'te %6. O zaman tam formül.
h¦A slice, plus interest on half.¦Bir dilim, artı yarının faizi.
v¦P=100000,120000,240000;n=6,12;i=2,3,4
q¦Loan of {P} TL, {n} months, {i}% a month. Monthly payment ≈ ?¦{P} TL kredi, {n} ay, aylık %{i}. Aylık taksit ≈ ?
s¦Slice of the capital¦Ana para dilimi¦P/n¦A
s¦Interest on half¦Yarının faizi¦P×i%/2×(1 + 1/n)¦B
s¦Payment¦Taksit¦A + B
e¦P×i%/(1−(1+i%)^(−n))
@flt¦Flat rate to true rate¦Düz faizden gerçek faize
f¦r_{true}\approx2\,r_{flat}\,\frac n{n+1}
i¦"2% flat a month" is charged on the full loan although half is already paid back. The true rate is almost double.¦"Aylık düz %2" faiz, borcun yarısı ödenmiş olsa da tamamından alınır. Gerçek faiz neredeyse iki katıdır.
p¦2¦You have only half of the money on average.¦Ortalama paranın yalnız yarısı sendedir.
p¦\frac n{n+1}¦Average debt is slightly more than half.¦Ortalama borç yarımın biraz üstündedir.
d¦Same interest on the average debt¦Ortalama borç üzerinden aynı faiz¦P\,r_{flat}=\frac P2\left(1+\tfrac1n\right)r_{true}
b¦A little too high for long loans at high rates.¦Uzun ve yüksek faizli kredide biraz yüksek verir.
h¦Flat times two, nearly.¦Düz faiz çarpı iki, az eksiği.
v¦f=1,1.5,2;n=6,12
q¦Flat {f}% a month over {n} equal payments. True monthly rate in %?¦{n} eşit taksitte aylık düz %{f}. Gerçek aylık faiz yüzde kaç?
s¦Double¦İki katı¦2×f¦k
s¦Average debt¦Ortalama borç¦k×n/(n + 1)
e¦irrflat(f,n)
u¦%
t¦9
@per¦Perpetuity¦Sonsuz ödeme
f¦PV=\frac Cr,\qquad\text{growing: }\frac{C}{r-g}
i¦A payment for ever is worth the capital that would produce it as interest.¦Sonsuza kadar gelen ödeme, onu faiz olarak üretecek ana para kadar eder.
p¦C¦The payment one year from now.¦Bir yıl sonraki ödeme.
p¦r-g¦Growth works against discounting.¦Büyüme, iskontonun tersine çalışır.
d¦Endless shrinking series¦Sonsuz küçülen seri¦\frac C{1+r}+\frac{C(1+g)}{(1+r)^2}+\dots
b¦Exact, but only for r above g. Very sensitive when they are close.¦Tamdır, ama yalnız r, g'den büyükken. İkisi yakınsa çok duyarlıdır.
h¦Payment over the rate.¦Ödeme bölü faiz.
v¦C=5,10,40;r=8,10,12,40;g=0,2,4
q¦{C} next year, growing {g}% a year for ever, discount rate {r}%. Value?¦Gelecek yıl {C}, sonsuza kadar yılda %{g} büyüyor, iskonto %{r}. Değeri?
s¦Rate less growth¦Faiz eksi büyüme¦r − g¦k
s¦Payment over it¦Ödeme bölü bu¦100×C/k
@ann¦Annuity in the head¦Kafadan anüite
f¦PV\approx\frac{C\,n}{1+r\,\frac{n+1}2}
x¦PV=C\,\frac{1-(1+r)^{-n}}r
i¦n payments. On average you wait half of the time, so discount the total for the average wait.¦n ödeme. Ortalama sürenin yarısını beklersin; toplamı ortalama bekleme kadar iskonto et.
p¦C\,n¦All payments without interest.¦Faizsiz bütün ödemeler.
p¦\frac{n+1}2¦The average waiting time: the middle payment.¦Ortalama bekleme: ortadaki ödeme.
d¦Put all payments on their average date¦Bütün ödemeleri ortalama tarihe koy¦\frac{1+2+\dots+n}n=\frac{n+1}2
b¦About 1.6% high when r·n is 0.5. Good for quick swap annuities at low rates.¦r·n 0.5 iken yaklaşık %1.6 yüksek verir. Düşük faizde hızlı swap anüitesi için iyidir.
h¦Total, discounted to the middle.¦Toplam, ortaya kadar iskontolu.
v¦C=10,100;n=3,5,10;r=2,3,4,5
q¦{n} yearly payments of {C}, rate {r}%. Present value ≈ ?¦Yılda {C}'lik {n} ödeme, faiz %{r}. Bugünkü değer ≈ ?
s¦Discount for the average wait¦Ortalama bekleme iskontosu¦1 + r%×(n + 1)/2¦k
s¦Total over it¦Toplam bölü bu¦C×n/k
e¦C×(1−(1+r%)^(−n))/(r%)
@dis¦Discount rate and yield¦İskonto oranı ve getiri
f¦y=\frac{d}{1-d\,T}
i¦A discount is taken off the end value, a yield is earned on the money you put in. The yield is always larger.¦İskonto vade sonu değerinden düşülür, getiri yatırdığın para üzerinden kazanılır. Getiri hep daha büyüktür.
p¦d\,T¦What is taken off for the period.¦Dönem için düşülen kısım.
p¦1-d\,T¦The money you really put in.¦Gerçekten yatırdığın para.
d¦Same cash seen from both ends¦Aynı nakde iki uçtan bakış¦\frac{100}{100(1-dT)}=1+yT
b¦Exact with the same day basis.¦Aynı gün bazıyla tamdır.
h¦Over what you paid, not what you get.¦Aldığına değil, ödediğine böl.
v¦d=20,30,36;n=73,91,182.5
q¦A paper is sold at a {d}% discount for {n} days (365). Simple yield in %?¦Bir kâğıt {n} gün için %{d} iskontoyla satılıyor (365). Basit getiri yüzde kaç?
s¦Share of the year¦Yılın payı¦n/365¦T
s¦Price of 1¦1'in fiyatı¦1 − d%×T¦k
s¦Yield¦Getiri¦d/k
u¦%
@net¦Rate after tax¦Vergi sonrası faiz
f¦r_{net}=r\,(1-t)
i¦Tax takes its share of the interest, not of the capital. To compare with a tax-free rate, go back with a division.¦Vergi ana paradan değil faizden pay alır. Vergisiz bir faizle karşılaştırmak için bölerek geri dön.
p¦1-t¦The share of the interest you keep.¦Faizden sende kalan pay.
p¦r¦The gross simple rate.¦Brüt basit faiz.
d¦The gross rate you need¦Gereken brüt faiz¦r=\frac{r_{net}}{1-t}
b¦Exact for simple interest. Tax rates change; type today's.¦Basit faizde tamdır. Vergi oranı değişir; bugünkünü yaz.
h¦Keep one minus the tax.¦Bir eksi vergi kadarı senin.
v¦r=36,38,40;t=5,10,15,17.5
q¦Gross {r}%, tax on interest {t}%. Net rate in %?¦Brüt %{r}, faiz vergisi %{t}. Net faiz yüzde kaç?
s¦Tax takes¦Verginin aldığı¦r×t%¦k
s¦You keep¦Sana kalan¦r − k
u¦%
@bas¦360 and 365 days¦360 ve 365 gün
f¦r_{365}=r_{360}\times\frac{365}{360}\approx r_{360}\,(1+1.4\%)
i¦A 360-day rate pays a bit more, because every day earns 1/360 instead of 1/365.¦360 günlük faiz biraz fazla öder, çünkü her gün 1/365 yerine 1/360 kazandırır.
p¦1.4\%¦5 days in 360.¦360'ta 5 gün.
p¦r_{360}¦The money market quote (USD, EUR).¦Para piyasası kotasyonu (USD, EUR).
d¦Same interest per day¦Günlük faiz aynı¦\frac{r_{360}}{360}=\frac{r_{365}}{365}
b¦Exact with the fraction. It matters in CIP: TL counts 365, USD 360.¦Kesirle tamdır. CIP'te önemlidir: TL 365, USD 360 sayar.
h¦Add 1.4% of the rate itself.¦Faizin kendisinin %1.4'ünü ekle.
v¦r=3.6,4.2,4.5,5.4
q¦{r}% on a 360 basis. As a 365 rate in %?¦360 bazında %{r}. 365 bazında yüzde kaç?
s¦1.4% of it¦Bunun %1.4'ü¦r×0.014¦k
s¦Add¦Ekle¦r + k
e¦r×365/360
u¦%
@rol¦Overnight rolled over days¦Gecelik faizi gün gün çevirmek
f¦r_{term}\approx r\left(1+\frac{r\,T}2\right)
i¦Rolling overnight pays interest on interest every day. A term rate must pay a bit more to match it.¦Gecelikte her gün faizin faizini alırsın. Vadeli faizin eşit olması için biraz yüksek olması gerekir.
p¦r¦The overnight simple rate.¦Gecelik basit faiz.
p¦\frac{rT}2¦Half of the interest collected so far, on average, is working too.¦Ortalama olarak o ana kadarki faizin yarısı da çalışır.
d¦Growth of a daily roll¦Günlük çevirmenin büyümesi¦e^{rT}\approx1+rT+\tfrac12(rT)^2
b¦Weekends are not compounded, so the truth is slightly lower.¦Hafta sonu bileşiklenmez; gerçek biraz daha düşüktür.
h¦Rate, plus half its own interest.¦Faiz, artı kendi faizinin yarısı.
v¦r=30,36,40;d=32,60,91
q¦Overnight {r}% rolled for {d} days. Equivalent simple term rate in %?¦Gecelik %{r}, {d} gün çevriliyor. Eşit basit vadeli faiz yüzde kaç?
s¦Interest over the term¦Dönem faizi¦r%×d/365¦k
s¦Half of it on top¦Yarısı üstüne¦r×(1 + k/2)
e¦100×((1+r%/365)^d−1)×365/d
u¦%
#opt
@day
v¦v=16,20,24,32,40,48,60
q¦IV {v}%. One-day move (1σ) in %?¦IV %{v}. Bir günlük hareket (1σ) yüzde kaç?
s¦Over 16¦16'ya böl¦v/16
u¦%
@abs
v¦v=16,20,30,40,50
q¦IV {v}%. Average daily move without sign, in %?¦IV %{v}. İşaretsiz ortalama günlük hareket yüzde kaç?
s¦Over 20¦20'ye böl¦v/20
u¦%
@wk
v¦v=18,21.6,28.8,36,45
q¦IV {v}%. One-week move (1σ) in %?¦IV %{v}. Bir haftalık hareket (1σ) yüzde kaç?
s¦Over 7.2¦7.2'ye böl¦v/7.2
u¦%
@A
v¦S=100,50,250;v=20,30,40;n=30,60,91
q¦S = {S}, IV {v}%, {n} days. Movement scale A in points?¦S = {S}, IV %{v}, {n} gün. Hareket ölçeği A kaç puan?
s¦~T
s¦Price times vol times root¦Fiyat çarpı vol çarpı kök¦S×v%×u
t¦15
@call
v¦S=100,50,250;v=20,30,40;n=30,60,91,182
q¦S = K = {S}, IV {v}%, {n} days, no interest. Option price?¦S = K = {S}, IV %{v}, {n} gün, faizsiz. Opsiyon fiyatı?
s¦~A
s¦0.4 of the move¦Hareketin 0.4'ü¦0.4×A
@str
v¦S=100,50,250;v=20,30,40;n=30,60,91,182
q¦S = K = {S}, IV {v}%, {n} days. ATM straddle price?¦S = K = {S}, IV %{v}, {n} gün. ATM straddle fiyatı?
s¦~A
s¦0.8 of the move¦Hareketin 0.8'i¦0.8×A
@strA
v¦S=100,200;v=20,30,40;n=30,60,91;R:=@str
q¦Price {S}, the ATM straddle costs {R}. One sigma to expiry in points?¦Fiyat {S}, ATM straddle {R}. Vadeye kadar bir sigma kaç puan?
s¦1.25 straddles¦1.25 straddle¦1.25×R
@iv
v¦S=100,200;v=20,30,40;n=30,60,91;C:=@call
q¦S = K = {S}, {n} days, the option costs {C}. IV in %?¦S = K = {S}, {n} gün, opsiyon {C}. IV yüzde kaç?
s¦~T
s¦Price per unit of move¦Hareket birimi¦S×u¦k
s¦2.5 premiums over it¦2.5 prim bölü bu¦100×2.5×C/k
u¦%
@t4
v¦S=100,200;v=20,30,40;n=14,30,45;C:=@call
q¦ATM option with {n} days: {C}. The same option with four times the days?¦{n} günlük ATM opsiyon {C}. Süre dört katı olsa?
s¦Twice the price¦Fiyatın iki katı¦2×C
@near
v¦S=100;v=20,30,40;n=60,91;K=97,102,103,105
q¦S = {S}, K = {K}, IV {v}%, {n} days. Call price?¦S = {S}, K = {K}, IV %{v}, {n} gün. Call fiyatı?
s¦~A
s¦~z
s¦Unit price¦Birim fiyat¦0.4 − z/2 + 0.2×z^2¦w
s¦Times A¦A ile çarp¦A×w
t¦7
@wing
v¦S=100;v=20,30,40;n=30,60,91;K=105,108,110
q¦S = {S}, K = {K}, IV {v}%, {n} days. OTM call price?¦S = {S}, K = {K}, IV %{v}, {n} gün. OTM call fiyatı?
s¦~A
s¦~z
s¦Bell height¦Çanın yüksekliği¦0.4×e^(−z^2/2)¦f
s¦Tail chance¦Kuyruk olasılığı¦N(−z)¦q
s¦Unit price¦Birim fiyat¦f − z×q¦w
s¦Times A¦A ile çarp¦A×w
t¦25
@one
v¦S=100,200;v=20,30;n=30,60;C:=@call
q¦The ATM option costs {C}. The call one sigma out ≈ ?¦ATM opsiyon {C}. Bir sigma uzaktaki call ≈ ?
s¦A fifth¦Beşte biri¦C/5
t¦25
@strg¦Strangle, one sigma each side¦Strangle, iki yanda bir sigma
f¦\text{strangle}_{1\sigma}\approx\frac R5
v¦S=100,200;v=20,30;n=30,60;R:=@str
q¦The ATM straddle costs {R}. The strangle one sigma out on both sides ≈ ?¦ATM straddle {R}. İki yanda bir sigma uzaktaki strangle ≈ ?
s¦A fifth¦Beşte biri¦R/5
t¦14
@csp
v¦S=100;v=20,30,40;n=60,91;K=100,102,105;w:=5;m:=K+w/2
q¦S = {S}, IV {v}%, {n} days. Call spread {K} / {K} + {w} ≈ ?¦S = {S}, IV %{v}, {n} gün. Call spread {K} / {K} + {w} ≈ ?
s¦~A
s¦Distance of the middle strike¦Orta kullanımın uzaklığı¦(m − S)/A¦z
s¦Chance to end above it¦Üstünde bitme olasılığı¦N(−z − v%×√(n/365)/2)¦p
s¦Width times chance¦Genişlik çarpı olasılık¦w×p
t¦7
@fly
v¦S=100;v=20,30,40;n=60,91;K=100,103,106;w:=2
q¦S = {S}, IV {v}%, {n} days. Butterfly around {K} with wings {w} apart ≈ ?¦S = {S}, IV %{v}, {n} gün. {K} çevresinde, kanatları {w} uzakta butterfly ≈ ?
s¦~A
s¦~z
s¦Bell over A¦Çan bölü A¦0.4×e^(−z^2/2)/A¦f
s¦Times the width squared¦Genişliğin karesiyle çarp¦w^2×f
t¦14
@itm¦In-the-money option¦Parada opsiyon
f¦C_{ITM}\approx D(F-K)+P_{OTM}
v¦S=100;v=20,30,40;n=60,91;K=92,95,97
q¦S = {S}, K = {K}, IV {v}%, {n} days. Call price?¦S = {S}, K = {K}, IV %{v}, {n} gün. Call fiyatı?
s¦~A
s¦Distance¦Uzaklık¦(S − K)/A¦z
s¦Put on this strike¦Bu kullanımın put'u¦A×(0.4×e^(−z^2/2) − z×N(−z))¦P
s¦Plus intrinsic value¦Artı içsel değer¦S − K + P
e¦@bs
t¦5
@cal¦Calendar spread, ATM¦Takvim spreadi, ATM
f¦0.4\,S\sigma\left(\sqrt{T_2}-\sqrt{T_1}\right)
v¦S=100,200;v=20,30,40;n=30,60;m=91,182
q¦S = K = {S}, IV {v}%. Buy {m} days, sell {n} days. Price?¦S = K = {S}, IV %{v}. {m} günü al, {n} günü sat. Fiyat?
s¦One full year¦Tam bir yıl¦0.4×S×v%¦Y
s¦Root of the long date¦Uzun vadenin kökü¦√(m/365)¦a
s¦Root of the short date¦Kısa vadenin kökü¦√(n/365)¦b
s¦Difference of the roots¦Köklerin farkı¦Y×(a − b)
e¦@cal
@datm
v¦S=100;v=20,30,40,60;n=60,91,182,365
q¦ATM call, IV {v}%, {n} days. Delta?¦ATM call, IV %{v}, {n} gün. Delta?
s¦~x
s¦Half plus a fifth of it¦Yarım artı beşte biri¦0.5 + 0.2×x
@dprm
v¦S=100,200;v=20,40,60;n=91,182;C:=@call
q¦S = K = {S}, the call costs {C}. Delta?¦S = K = {S}, call {C}. Delta?
s¦Premium over twice the price¦Prim bölü iki fiyat¦C/(2×S)¦k
s¦Add to a half¦Yarıma ekle¦0.5 + k
@dany
v¦S=100;v=20,30,40;n=60,91;K=97,102,104,106
q¦S = {S}, K = {K}, IV {v}%, {n} days. Call delta?¦S = {S}, K = {K}, IV %{v}, {n} gün. Call deltası?
s¦~x
s¦Distance d₁¦d₁ uzaklığı¦(S − K)/(S×x) + x/2¦d
s¦Along the middle line¦Orta çizgi boyunca¦0.5 + 0.4×d
t¦12
@pitm
v¦S=100;v=20,30,40,60;n=60,91,182,365
q¦Strike at the forward, IV {v}%, {n} days. Chance to finish above?¦Kullanım forwardda, IV %{v}, {n} gün. Üstte bitme olasılığı?
s¦~x
s¦Half minus a fifth of it¦Yarım eksi beşte biri¦0.5 − 0.2×x
@k25
v¦S=100,200;v=20,30,40;n=30,60,91
q¦Forward {S}, IV {v}%, {n} days. Strike of the 25-delta call?¦Forward {S}, IV %{v}, {n} gün. 25 delta call hangi kullanımda?
s¦~x
s¦Two thirds of a sigma up¦Bir sigmanın üçte ikisi yukarı¦S×(1 + 0.67×x)
@touch
v¦S=100;v=20,30,40;n=30,60,91;K=105,108,112
q¦Price {S}, IV {v}%, {n} days, no drift. Chance to touch {K}?¦Fiyat {S}, IV %{v}, {n} gün, sürüklenme yok. {K}'ye dokunma olasılığı?
s¦~x
s¦Distance in sigmas¦Sigma cinsinden uzaklık¦ln(K/S)/x¦z
s¦Twice the tail¦Kuyruğun iki katı¦2×N(−z)
t¦12
@digi¦Digital option¦Dijital opsiyon
f¦V\approx Q\,D\left[0.5-0.4\left(z+\tfrac x2\right)\right]
v¦Q=10,100;S=100;v=20,30,40;n=60,91;K=99,101,103
q¦Pays {Q} if the price ends above {K}. S = {S}, IV {v}%, {n} days. Value?¦Fiyat {K} üstünde biterse {Q} öder. S = {S}, IV %{v}, {n} gün. Değeri?
s¦~x
s¦Distance¦Uzaklık¦(K − S)/(S×x)¦z
s¦Chance to end above¦Üstte bitme olasılığı¦0.5 − 0.4×(z + x/2)¦p
s¦Times the payout¦Ödemeyle çarp¦Q×p
e¦@digi
@pprob¦Chance that a straddle wins¦Straddle'ın kazanma olasılığı
f¦P(|Z|>0.8)=2N(-0.8)\approx42\%
v¦k=0.6,0.7,0.8,0.9,1
q¦A straddle costs {k} of a one-sigma move. Chance in % that it ends in profit?¦Straddle, bir sigmalık hareketin {k} katına mal oldu. Kârda bitme olasılığı yüzde kaç?
s¦One tail¦Bir kuyruk¦N(−k)¦q
s¦Both tails, in %¦İki kuyruk, %¦200×q
u¦%
@gamma
v¦S=100;v=20,30,40;n=30,60,91;K=100,103,106
q¦S = {S}, K = {K}, IV {v}%, {n} days. Gamma?¦S = {S}, K = {K}, IV %{v}, {n} gün. Gamma?
s¦~A
s¦~z
s¦Bell over A¦Çan bölü A¦0.4×e^(−z^2/2)/A
t¦14
@gprm
v¦S=100,200;v=20,30,40;n=30,60;C:=@call
q¦An ATM option costs {C}. Its gamma?¦ATM opsiyon {C}. Gamması?
s¦0.16 over the premium¦0.16 bölü prim¦0.16/C
@vega
v¦S=100;v=20,30,40;n=30,60,91,182;K=100,103,106
q¦S = {S}, K = {K}, IV {v}%, {n} days. Vega per point?¦S = {S}, K = {K}, IV %{v}, {n} gün. Puan başına vega?
s¦~T
s¦Distance¦Uzaklık¦(K − S)/(S×v%×u)¦z
s¦Bell height¦Çanın yüksekliği¦0.4×e^(−z^2/2)¦f
s¦Price, bell, root¦Fiyat, çan, kök¦S×f×u/100
t¦14
@vprm
v¦S=100,200;v=20,25,40;n=30,60,91;C:=@call
q¦ATM option {C}, IV {v}%. Vega per point?¦ATM opsiyon {C}, IV %{v}. Puan başına vega?
s¦Premium over IV¦Prim bölü IV¦C/v
@theta
v¦S=100;v=20,30,40;n=30,60,91;K=100,103,106
q¦S = {S}, K = {K}, IV {v}%, {n} days. Theta per day?¦S = {S}, K = {K}, IV %{v}, {n} gün. Günlük theta?
s¦~A
s¦~z
s¦Gamma¦Gamma¦0.4×e^(−z^2/2)/A¦G
s¦One sigma of a day¦Günün bir sigması¦S×v/1911¦h
s¦Minus half gamma square¦Eksi yarım gamma kare¦−G×h^2/2
t¦14
@tprm
v¦S=100,200;v=20,30,40;n=20,30,60,90;C:=@call
q¦ATM option {C}, {n} days left. Theta per day?¦ATM opsiyon {C}, {n} gün kaldı. Günlük theta?
s¦Premium over twice the days¦Prim bölü iki kat gün¦−C/(2×n)
@move
v¦S=100,200,50;v=20,30,38,45;n:=30;K:=S
q¦S = {S}, IV {v}%. Which move in one calendar day pays for theta?¦S = {S}, IV %{v}. Bir takvim gününde hangi hareket thetayı öder?
s¦Price times IV over 1911¦Fiyat çarpı IV bölü 1911¦S×v/1911
@lev
v¦S:=100;v=20,30,40;n=30,60,91
q¦ATM call, IV {v}%, {n} days. By how many % does it move when the stock moves 1%?¦ATM call, IV %{v}, {n} gün. Hisse %1 oynayınca opsiyon yüzde kaç oynar?
s¦~x
s¦1.25 over it¦1.25 bölü bu¦1.25/x
t¦14
@rho¦Rho¦Rho
f¦\rho\approx\pm\frac{K\,T}{100}\,P(ITM)
v¦S=100;v=20,30;n=91,182,365;K=100,103
q¦S = {S}, K = {K}, IV {v}%, {n} days. Rho of the call per point?¦S = {S}, K = {K}, IV %{v}, {n} gün. Call'un puan başına rhosu?
s¦~x
s¦Distance¦Uzaklık¦(K − S)/(S×x)¦z
s¦Chance to exercise¦Kullanma olasılığı¦0.5 − 0.4×(z + x/2)¦p
s¦Strike, time, chance¦Kullanım, süre, olasılık¦K×n/365×p/100
e¦@rho
@gv¦From gamma to vega¦Gammadan vegaya
f¦\nu=\Gamma\,\frac{S^2\sigma T}{100}
v¦S=100;v=20,30,40;n=30,60,91;K=100,105;G:=@gamma
q¦S = {S}, IV {v}%, {n} days, gamma {G}. Vega per point?¦S = {S}, IV %{v}, {n} gün, gamma {G}. Puan başına vega?
s¦Price squared¦Fiyatın karesi¦S^2¦a
s¦Vol times time¦Vol çarpı süre¦v%×n/365¦b
s¦Multiply¦Çarp¦G×a×b/100
e¦@vega
@vanna
v¦S=100;v=20,30,40;n=60,91;K=106,110,114
q¦S = {S}, K = {K}, IV {v}%, {n} days. Vanna (delta change per IV point)?¦S = {S}, K = {K}, IV %{v}, {n} gün. Vanna (IV puanı başına delta değişimi)?
s¦~A
s¦~z
s¦Bell height¦Çanın yüksekliği¦0.4×e^(−z^2/2)¦f
s¦Bell, distance, over IV¦Çan, uzaklık, bölü IV¦f×z/v
t¦30
@vomma
v¦S=100;v=20,30;n=60,91;K=110,114,118
q¦S = {S}, K = {K}, IV {v}%, {n} days. Vomma?¦S = {S}, K = {K}, IV %{v}, {n} gün. Vomma?
s¦~A
s¦~z
s¦Vega¦Vega¦S×0.4×e^(−z^2/2)×√(n/365)/100¦V
s¦Vega, square of distance, over IV¦Vega, uzaklığın karesi, bölü IV¦V×z^2/v
t¦30
@charm
v¦S=100;v=20,30,40;n=30,60;K=106,110
q¦S = {S}, K = {K}, IV {v}%, {n} days. Charm (delta change in one day)?¦S = {S}, K = {K}, IV %{v}, {n} gün. Charm (bir günde delta değişimi)?
s¦~A
s¦~z
s¦Bell height¦Çanın yüksekliği¦0.4×e^(−z^2/2)¦f
s¦Minus bell, distance, over 2n¦Eksi çan, uzaklık, bölü 2n¦−f×z/(2×n)
t¦30
@veta
v¦S=100;v=20,30,40;n=30,60,91;K=100,106,110
q¦S = {S}, K = {K}, IV {v}%, {n} days. Vega lost in one day?¦S = {S}, K = {K}, IV %{v}, {n} gün. Bir günde vega değişimi?
s¦~A
s¦~z
s¦Vega¦Vega¦S×0.4×e^(−z^2/2)×√(n/365)/100¦V
s¦Root effect and distance effect¦Kök etkisi ve uzaklık etkisi¦−V/(2×n)×(1 + z^2)
t¦30
@speed
v¦S=100;v=20,30;n=30,60;K=108,112
q¦S = {S}, K = {K}, IV {v}%, {n} days. Speed (gamma change per point)?¦S = {S}, K = {K}, IV %{v}, {n} gün. Speed (puan başına gamma değişimi)?
s¦~A
s¦~z
s¦Gamma¦Gamma¦0.4×e^(−z^2/2)/A¦G
s¦~x
s¦Slope of the hill¦Tepenin eğimi¦G/S×(z/x − 1.5)
t¦30
@zomma
v¦S=100;v=20,30,40;n=30,60;K=100,102
q¦S = {S}, K = {K}, IV {v}%, {n} days. Zomma (gamma change per IV point)?¦S = {S}, K = {K}, IV %{v}, {n} gün. Zomma (IV puanı başına gamma değişimi)?
s¦~A
s¦~z
s¦Gamma¦Gamma¦0.4×e^(−z^2/2)/A¦G
s¦Lower bell, closer wing¦Alçalan çan, yaklaşan kanat¦G/v×(z^2 − 1)
t¦14
@color
v¦S=100;v=20,30,40;n=30,60;K=100,102
q¦S = {S}, K = {K}, IV {v}%, {n} days. Color (gamma change in one day)?¦S = {S}, K = {K}, IV %{v}, {n} gün. Color (bir günde gamma değişimi)?
s¦~A
s¦~z
s¦Gamma¦Gamma¦0.4×e^(−z^2/2)/A¦G
s¦Higher bell, farther wing¦Yükselen çan, uzaklaşan kanat¦G/(2×n)×(1 − z^2)
t¦14
@ultima
v¦S=100;v=20;n=60,91;K=128,130
q¦S = {S}, K = {K}, IV {v}%, {n} days. Ultima (vomma change per IV point)?¦S = {S}, K = {K}, IV %{v}, {n} gün. Ultima (IV puanı başına vomma değişimi)?
s¦~A
s¦~z
s¦Vega¦Vega¦S×0.4×e^(−z^2/2)×√(n/365)/100¦V
s¦Three down, wing up¦Üç aşağı, kanat yukarı¦V×z^2/v^2×(z^2 − 3)
t¦99
@dg
v¦S=100;K=100,103;v=20,30;n=60,91;V:=@bs;D:=@del;G:=@gamma;h:=2
q¦Option {V}, delta {D}, gamma {G}. The price rises {h} points. New price?¦Opsiyon {V}, delta {D}, gamma {G}. Fiyat {h} puan yükseliyor. Yeni opsiyon fiyatı?
s¦Straight part¦Düz kısım¦D×h¦a
s¦Half gamma square¦Yarım gamma kare¦G×h^2/2¦b
s¦Add up¦Topla¦V + a + b
@vol3
v¦S=100;K=110,115;v=20,30;n=60,91;V:=@vega;W:=@vom
q¦Vega {V}, vomma {W}. IV rises 3 points. Change of the option price?¦Vega {V}, vomma {W}. IV 3 puan artıyor. Opsiyon fiyatı ne kadar değişir?
s¦Vega part¦Vega kısmı¦3×V¦a
s¦Half vomma square¦Yarım vomma kare¦9×W/2¦b
s¦Add up¦Topla¦a + b
@rv
v¦S=100;K:=S;v=20,30;n=30,60,91;V:=@vega
q¦You bought at IV {v}%, vega {V}. The market realises 5 points more. Expected hedged P&L?¦IV %{v}'den aldın, vega {V}. Piyasa 5 puan fazla gerçekleşti. Beklenen hedge'li K/Z?
s¦Vega times the difference¦Vega çarpı fark¦V×5
@fvol¦Forward volatility¦Forward oynaklık
f¦\sigma_{12}\approx2\sigma_2-\sigma_1\quad(T_2=2T_1)
v¦a=20,25,30,40;d=1,2,3,−2;b:=a+d
q¦One month trades at {a}%, two months at {b}%. Volatility of the second month in %?¦Bir ay %{a}, iki ay %{b}. İkinci ayın oynaklığı yüzde kaç?
s¦Two times the long one¦Uzunun iki katı¦2×b¦k
s¦Minus the short one¦Eksi kısa¦k − a
e¦√(2×b^2−a^2)
u¦%
@fwd
v¦S=100,50;r=5,10,20;q=0,2,4;n=91,182,365
q¦S = {S}, interest {r}%, yield {q}%, {n} days. Forward?¦S = {S}, faiz %{r}, verim %{q}, {n} gün. Forward?
s¦Carry for the period¦Dönemin taşıması¦(r% − q%)×n/365¦k
s¦On top of spot¦Spotun üstüne¦S×(1 + k)
@par
v¦S=100;K=95,100,105;r=5,10,20;n=91,182;v=20,30;C:=@bs
q¦S = {S}, K = {K}, interest {r}%, {n} days. The call costs {C}. The put?¦S = {S}, K = {K}, faiz %{r}, {n} gün. Call {C}. Put?
s¦Discounted strike¦İskontolu kullanım¦K×e^(−r%×n/365)¦k
s¦Call minus spot plus it¦Call eksi spot artı bu¦C − S + k
t¦6
#fut
@car¦Forward from carry¦Taşımadan forward
f¦F=S\,(1+rT)
i¦Buying later or buying now with borrowed money must cost the same. The forward is spot plus the financing.¦Sonra almak ile bugün borçla almak aynı maliyete gelmelidir. Forward, spot artı finansmandır.
p¦S¦What it costs today.¦Bugünkü maliyet.
p¦rT¦Interest on the borrowed money until delivery, simple.¦Teslime kadar borcun basit faizi.
d¦If not, buy one and sell the other¦Değilse birini al, ötekini sat¦F-S(1+rT)=0
b¦Without dividends. Fees, margin and shorting costs make a band, not a line.¦Temettüsüz. Komisyon, teminat ve açığa satış maliyeti çizgiyi banda çevirir.
h¦Spot plus the financing.¦Spot artı finansman.
v¦S=50,100,200;r=30,36,40;n=30,46,73,91
q¦Spot {S}, simple rate {r}%, {n} days, no dividend. Forward?¦Spot {S}, basit faiz %{r}, {n} gün, temettü yok. Forward?
s¦Interest for the period¦Dönem faizi¦r%×n/365¦k
s¦On top of spot¦Spotun üstüne¦S×(1 + k)
@fdv¦Forward with a dividend¦Temettülü forward
f¦F\approx S(1+rT)-D
i¦The holder of the stock gets the dividend, the holder of the future does not. So the future is cheaper by it.¦Temettüyü hisseyi tutan alır, future'ı tutan almaz. Bu yüzden future o kadar ucuzdur.
p¦S(1+rT)¦Spot with financing.¦Finansmanlı spot.
p¦D¦The dividend paid before expiry (net of what it earns until then, usually small).¦Vadeden önce ödenen temettü (vadeye kadar kazandıracağı faiz genelde küçüktür).
d¦Finance only what you really need¦Yalnız gerçekten gerekeni finanse et¦F=(S-PV(D))(1+rT)
b¦Ignores interest on the dividend. A changed dividend moves the future one for one.¦Temettünün faizini dışarıda bırakır. Temettü değişirse future birebir oynar.
h¦Finance it, take the dividend off.¦Finanse et, temettüyü düş.
v¦S=100,200;r=30,36,40;n=60,91;D=2,4,5
q¦Spot {S}, rate {r}%, {n} days, dividend {D} just before expiry. Forward?¦Spot {S}, faiz %{r}, {n} gün, vadeden hemen önce {D} temettü. Forward?
s¦Financing¦Finansman¦S×r%×n/365¦k
s¦Add it, take the dividend off¦Ekle, temettüyü düş¦S + k − D
@imr¦Implied financing rate¦Örtük finansman faizi (implied repo)
f¦r=\frac{F-S}{S}\times\frac{365}n
i¦Turn the premium of the future into a yearly rate. Then compare it with your own funding.¦Future'ın primini yıllık faize çevir. Sonra kendi fonlamanla karşılaştır.
p¦\frac{F-S}S¦What the future pays over spot, for this period.¦Future'ın bu dönemde spotun üstüne ödediği.
p¦\frac{365}n¦Stretches the period to a year.¦Dönemi yıla uzatır.
d¦Carry formula backwards¦Taşıma formülü tersten¦F=S\left(1+r\tfrac n{365}\right)
b¦Add the dividend to F first. Use tradable sides: buy at the offer, sell at the bid.¦Önce temettüyü F'ye ekle. İşlem yapılabilir tarafları kullan: satıştan al, alıştan sat.
h¦Premium percent times 365 over days.¦Prim yüzdesi çarpı 365 bölü gün.
v¦S=100,50,200;p=2,3,4,8;n=30,46,60,91;F:=S×(1+p%)
q¦Spot {S}, future {F}, {n} days. Implied simple rate in %?¦Spot {S}, future {F}, {n} gün. Örtük basit faiz yüzde kaç?
s¦Premium in %¦Prim, %¦100×(F − S)/S¦k
s¦Per year¦Yıllığa¦k×365/n
u¦%
@bsi¦Edge of a basis trade¦Baz işleminin edge'i
f¦\text{P\&L}=N\,(r_{imp}-r_{fund})\,\frac n{365}
i¦Buy spot, sell the future: you lend at the implied rate and borrow at yours. Only the gap is your edge.¦Spot al, future sat: örtük faizden borç verir, kendi faizinden alırsın. Edge'in yalnız aradaki farktır.
p¦r_{imp}-r_{fund}¦The gap between what you lend and what you borrow at.¦Verdiğin ve aldığın faiz arasındaki fark.
p¦\frac n{365}¦You earn it only while the trade is on.¦Yalnız işlem açıkken kazanırsın.
d¦Cash flows at expiry¦Vadede nakit akışı¦F-S\left(1+r_{fund}\tfrac n{365}\right)
b¦Take off fees, taxes and the money tied up in margin before you call it edge.¦Edge demeden önce komisyon, vergi ve teminatta bağlanan parayı düş.
h¦Rate gap, size, days.¦Faiz farkı, tutar, gün.
v¦N=1000000,5000000,10000000;a=38,40,42;b=35,36;n=30,46,91
q¦{N} TL, implied {a}%, funding {b}%, {n} days. Profit before costs in TL?¦{N} TL, örtük %{a}, fonlama %{b}, {n} gün. Masraf öncesi kâr kaç TL?
s¦Rate gap¦Faiz farkı¦a − b¦k
s¦For the full year¦Tam yıl için¦N×k%¦Y
s¦For the days¦Günler için¦Y×n/365
@hdg¦How many futures to hedge¦Hedge için kaç kontrat
f¦N=\beta\,\frac{V}{F\times m}
i¦Match the money that moves. Beta says how much your portfolio moves when the index moves 1%.¦Oynayan parayı eşitle. Beta, endeks %1 oynayınca portföyün ne kadar oynadığını söyler.
p¦\frac V{F\times m}¦Portfolio value over the value of one contract.¦Portföy değeri bölü bir kontratın değeri.
p¦\beta¦Corrects for a portfolio that moves more or less than the index.¦Endeksten çok ya da az oynayan portföy için düzeltir.
p¦m¦The contract multiplier. Read it from the exchange's current contract terms.¦Kontrat çarpanı. Borsanın güncel sözleşme özelliklerinden oku.
d¦Same loss and gain¦Zarar ile kazanç eşit¦\beta V\,\Delta\%=N\,F\,m\,\Delta\%
b¦Beta drifts, and the own risk of the stocks stays.¦Beta kayar, hisselerin kendine özgü riski kalır.
h¦Beta times money over money.¦Beta çarpı para bölü para.
v¦V=5000000,12000000;F=100,120,150;m=10,100;B=0.8,1,1.2
q¦Portfolio {V}, beta {B}, future {F}, multiplier {m}. How many contracts?¦Portföy {V}, beta {B}, future {F}, çarpan {m}. Kaç kontrat?
s¦Value of one contract¦Bir kontratın değeri¦F×m¦k
s¦Beta times value over it¦Beta çarpı değer bölü bu¦B×V/k
@mvh¦Best hedge with another asset¦Başka varlıkla en iyi hedge
f¦h^*=\rho\,\frac{\sigma_S}{\sigma_F}
i¦Hedge only the part that moves together, scaled by the sizes of the moves.¦Yalnız birlikte oynayan kısmı hedge et, hareketlerin boyuna göre ölçekle.
p¦\rho¦The shared part.¦Ortak kısım.
p¦\frac{\sigma_S}{\sigma_F}¦If the hedge moves twice as much, you need half of it.¦Hedge iki kat oynuyorsa yarısı yeter.
d¦Lowest variance of S − hF¦S − hF'nin en düşük varyansı¦h=\frac{\operatorname{Cov}(S,F)}{\sigma_F^2}
b¦It is a regression slope from the past. What stays is σ_S√(1 − ρ²).¦Geçmişten gelen bir regresyon eğimidir. Kalan risk σ_S√(1 − ρ²).
h¦Rho times the ratio of the vols.¦Ro çarpı vollerin oranı.
v¦r=60,80,90;a=20,30,36;b=20,24,40
q¦Your asset has {a}% vol, the hedge {b}%, correlation {r}%. Hedge ratio?¦Varlığın volu %{a}, hedge'inki %{b}, korelasyon %{r}. Hedge oranı?
s¦Ratio of the vols¦Vollerin oranı¦a/b¦k
s¦Times correlation¦Çarpı korelasyon¦r%×k
@rly¦Roll yield¦Rolldan gelen getiri
f¦\text{roll}\approx\frac{F_1-F_2}{F_1}\times\frac{365}{d}
i¦If the later future is dearer (contango), a long loses that gap while time passes and spot stands still.¦Uzak vade daha pahalıysa (contango), spot yerinde dururken alıcı bu farkı zamanla kaybeder.
p¦F_1-F_2¦Near minus far. Negative in contango.¦Yakın eksi uzak. Contango'da eksidir.
p¦\frac{365}d¦Per year: days between the two expiries.¦Yıllığa: iki vade arasındaki gün.
d¦The far future walks down to the near price¦Uzak vade, yakın fiyata doğru yürür¦F_2\to F_1
b¦Only if the curve keeps its shape. In a financial future it is mostly just interest.¦Yalnız eğri şeklini korursa. Finansal future'da büyük kısmı yalnızca faizdir.
h¦Near minus far, per year.¦Yakın eksi uzak, yıllığa.
v¦a=100,50,80;p=1,2,3,−1;d=30,61,91;b:=a×(1+p%)
q¦Near future {a}, next one {b}, {d} days apart. Roll yield of a long per year in %?¦Yakın vade {a}, sonraki {b}, arada {d} gün. Alıcının yıllık roll getirisi yüzde kaç?
s¦Gap in %¦Fark, %¦100×(a − b)/a¦k
s¦Per year¦Yıllığa¦k×365/d
u¦%
@mrg¦Leverage from margin¦Teminattan kaldıraç
f¦L=\frac{F\times m}{\text{margin}},\qquad\text{wiped out at}\ \frac1L
i¦Margin is a small part of the value. The money you put in moves L times as fast as the price.¦Teminat, değerin küçük bir kısmıdır. Yatırdığın para fiyattan L kat hızlı oynar.
p¦F\times m¦The full value you control.¦Kontrol ettiğin toplam değer.
p¦\frac1L¦The price move that eats the whole margin.¦Teminatın tamamını yiyen fiyat hareketi.
d¦Return on margin¦Teminata göre getiri¦\frac{\Delta F\cdot m}{\text{margin}}=L\,\frac{\Delta F}F
b¦The margin call comes long before zero. Margins change; check the current one.¦Teminat çağrısı sıfırdan çok önce gelir. Teminat değişir; güncelini kontrol et.
h¦Value over margin.¦Değer bölü teminat.
v¦V=50000,80000,120000;M=8000,10000,12000;p=1,2,3
q¦Contract value {V}, margin {M}. The price moves {p}%. Change on your margin in %?¦Kontrat değeri {V}, teminat {M}. Fiyat %{p} oynuyor. Teminatına göre değişim yüzde kaç?
s¦Leverage¦Kaldıraç¦V/M¦L
s¦Times the move¦Çarpı hareket¦L×p
u¦%
@csc¦Fair calendar spread¦Adil takvim spreadi
f¦F_2-F_1\approx F_1\,r\,\frac{d}{365}
i¦Two expiries differ by the financing between them, nothing else.¦İki vade arasındaki fark, aradaki finansmandan başka bir şey değildir.
p¦F_1¦The amount that has to be financed from the first date.¦İlk vadeden itibaren finanse edilecek tutar.
p¦\frac d{365}¦The time between the two expiries.¦İki vade arasındaki süre.
d¦Carry between the dates¦Tarihler arası taşıma¦F_2=F_1\left(1+r_{12}\tfrac d{365}\right)
b¦Take off dividends between the dates. The rate is the forward rate between them.¦Aradaki temettüyü düş. Faiz, iki tarih arasındaki forward faizdir.
h¦Near price, rate, days between.¦Yakın fiyat, faiz, aradaki gün.
v¦F=100,52,150;r=30,36,38;d=28,31,61
q¦Near future {F}, forward rate {r}%, {d} days between. Fair spread?¦Yakın vade {F}, forward faiz %{r}, arada {d} gün. Adil spread?
s¦Interest between the dates¦Aradaki faiz¦r%×d/365¦k
s¦On the near price¦Yakın fiyat üstünden¦F×k
@cva¦Convexity of a rate future¦Faiz future'ının konveksitesi
f¦\text{future rate}-\text{forward rate}\approx\tfrac12\sigma^2T_1T_2
i¦A future pays every day. The short gets money when rates are high and can invest it well, so the future rate must be a bit higher than the forward.¦Future her gün öder. Satan taraf, faiz yüksekken para alır ve iyi değerlendirir; bu yüzden future faizi forwarddan biraz yüksektir.
p¦\sigma¦Yearly volatility of the rate in absolute terms, for example 1%.¦Faizin yıllık mutlak oynaklığı, örneğin %1.
p¦T_1T_2¦Start and end of the rate period in years. It grows with the square of time.¦Faiz döneminin başı ve sonu, yıl. Sürenin karesiyle büyür.
d¦The drift between two measures¦İki ölçü arasındaki sürüklenme¦\int_0^{T_1}\sigma^2(T_2-t)\,dt-\dots
b¦Tiny below two years, several basis points from five years on.¦İki yılın altında çok küçük, beş yıldan sonra birkaç baz puandır.
h¦Half vol squared, times both dates.¦Yarım vol kare, çarpı iki tarih.
v¦s=1,1.5;a=2,4,5,8;b:=a+0.25
q¦Rate volatility {s}% a year, period from {a} to {b} years. Correction in bp?¦Faiz oynaklığı yılda %{s}, dönem {a} ile {b} yıl arası. Düzeltme kaç bp?
s¦Half the variance, in bp¦Varyansın yarısı, bp¦(s%)^2/2×10000¦k
s¦Times both dates¦Çarpı iki tarih¦k×a×b
u¦bp
`;

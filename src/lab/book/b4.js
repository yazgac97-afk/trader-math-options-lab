// Formula book 4: bonds of every kind, swaps of every kind.
export default String.raw`
#bnd
@dur¦Price change from duration¦Durasyonla fiyat değişimi
f¦\frac{\Delta P}P\approx-D\,\Delta y
i¦Duration is the percent the price loses when the yield rises one point.¦Durasyon, getiri bir puan artınca fiyatın yüzde kaç kaybettiğidir.
p¦D¦Modified duration: roughly the average waiting time of the cash.¦Düzeltilmiş durasyon: kabaca nakdin ortalama bekleme süresi.
p¦-¦Yield up, price down.¦Getiri yukarı, fiyat aşağı.
p¦\Delta y¦The change of the yield, in points for a result in percent.¦Getirideki değişim; puan yazarsan sonuç yüzde çıkar.
d¦Slope of the discounted cash¦İskontolu nakdin eğimi¦-\frac1P\frac{dP}{dy}
b¦Good for moves under half a point. Then add convexity.¦Yarım puanın altındaki hareketlerde iyi. Sonra konveksiteyi ekle.
h¦Years times points.¦Yıl çarpı puan.
v¦D=2,4,5,8;b=10,25,50,−25;P=95,100,104
q¦Price {P}, modified duration {D}. The yield moves {b} bp. Price change in points?¦Fiyat {P}, düzeltilmiş durasyon {D}. Getiri {b} bp oynuyor. Fiyat değişimi kaç puan?
s¦Move in points¦Puan olarak hareket¦b/100¦k
s¦Percent change¦Yüzde değişim¦−D×k¦c
s¦In price¦Fiyatta¦P×c%
@dv1¦DV01¦DV01
f¦DV01=\frac{D\,P\,N}{10000}
i¦The money you win or lose for one basis point. The common ruler for all rate risk.¦Bir baz puanda kazandığın ya da kaybettiğin para. Bütün faiz risklerinin ortak cetveli.
p¦D¦Percent per point of yield.¦Getiri puanı başına yüzde.
p¦P\,N¦The market value of the position.¦Pozisyonun piyasa değeri.
p¦10000¦One basis point as a share.¦Oran olarak bir baz puan.
d¦Duration rule with Δy = 1 bp¦Δy = 1 bp ile durasyon kuralı¦\Delta V=D\,V\times0.0001
b¦Exact for tiny moves.¦Çok küçük harekette tamdır.
h¦A million, one year: a hundred.¦Bir milyon, bir yıl: yüz.
v¦N=1000000,10000000,50000000;D=2,4.5,8;P=95,100
q¦Face {N}, price {P}, modified duration {D}. DV01?¦Nominal {N}, fiyat {P}, düzeltilmiş durasyon {D}. DV01?
s¦Market value¦Piyasa değeri¦N×P/100¦V
s¦Years times value over 10,000¦Yıl çarpı değer bölü 10,000¦D×V/10000
@cvx¦Adding convexity¦Konveksite eklemek
f¦\frac{\Delta P}P\approx-D\,\Delta y+\tfrac12C\,\Delta y^2
i¦The price curve bends in your favour. A bond falls less and rises more than duration says.¦Fiyat eğrisi senin lehine bükülür. Tahvil, durasyonun dediğinden az düşer, çok yükselir.
p¦-D\,\Delta y¦The straight line.¦Düz çizgi.
p¦\tfrac12C\,\Delta y^2¦The bend. Always positive for plain bonds.¦Büküntü. Düz tahvilde hep artıdır.
d¦Taylor for the price¦Fiyat için Taylor¦\Delta P\approx P'\Delta y+\tfrac12P''\Delta y^2
b¦For a zero bond C ≈ D² + D/(1+y). Callable bonds can have negative convexity.¦Kuponsuz tahvilde C ≈ D² + D/(1+y). Geri çağrılabilir tahvilde konveksite eksi olabilir.
h¦Line, plus half the bend.¦Çizgi, artı yarım büküntü.
v¦D=5,8,10;d=1,2,−1;C:=round(D^2×1.1)
q¦Duration {D}, convexity {C}. The yield moves {d} points. Price change in %?¦Durasyon {D}, konveksite {C}. Getiri {d} puan oynuyor. Fiyat değişimi yüzde kaç?
s¦Straight line¦Düz çizgi¦−D×d¦a
s¦Bend, in %¦Büküntü, %¦C×d^2/200¦b
s¦Add¦Topla¦a + b
u¦%
@ytm¦Yield in the head¦Kafadan getiri
f¦y\approx\frac{c+\frac{100-P}n}{\frac{100+P}2}
i¦Each year you get the coupon and a slice of the way back to 100. Compare it with the average money you have in.¦Her yıl kuponu ve 100'e dönüşün bir dilimini alırsın. Bunu ortalama yatırdığın parayla karşılaştır.
p¦c¦The yearly coupon.¦Yıllık kupon.
p¦\frac{100-P}n¦The pull to par, spread over the years.¦Yüze çekilme, yıllara bölünmüş.
p¦\frac{100+P}2¦The average money invested.¦Ortalama yatırılan para.
d¦Income over capital¦Gelir bölü sermaye¦\frac{\text{per year}}{\text{average}}
b¦Within 0.2 points for prices from 85 to 115 and up to ten years. Not for 30% yields.¦85–115 fiyat ve on yıla kadar 0.2 puan içinde. %30'luk getirilerde kullanma.
h¦Coupon plus slice, over the middle.¦Kupon artı dilim, bölü orta.
v¦c=4,5,6,8;P=92,95,98,104;n=3,5,8
q¦Coupon {c}, price {P}, {n} years. Yield in %?¦Kupon {c}, fiyat {P}, {n} yıl. Getiri yüzde kaç?
s¦Slice of the way to par¦Yüze dönüş dilimi¦(100 − P)/n¦a
s¦Average money in¦Ortalama para¦(100 + P)/2¦m
s¦Income over it¦Gelir bölü bu¦100×(c + a)/m
e¦ytm(c,P,n)
u¦%
t¦4
@zer¦Zero-coupon bond¦Kuponsuz tahvil
f¦P=\frac{100}{(1+y)^n},\qquad D_{mod}=\frac n{1+y}
i¦One payment at the end. The price is one discount, and the duration is the full time.¦Sonda tek ödeme. Fiyat tek bir iskontodur, durasyon sürenin tamamıdır.
p¦(1+y)^n¦Growth you give up while waiting.¦Beklerken vazgeçtiğin büyüme.
p¦\frac n{1+y}¦All cash waits n years; the division turns it into price sensitivity.¦Nakdin tamamı n yıl bekler; bölme bunu fiyat duyarlılığına çevirir.
d¦Yield from the price¦Fiyattan getiri¦y=\left(\frac{100}P\right)^{1/n}-1
b¦Exact with yearly compounding.¦Yıllık bileşikte tamdır.
h¦Rule of 72 gives a quick check: at 72/n percent the price is 50.¦Hızlı sınama 72 kuralından: getiri 72/n yüzdeyken fiyat 50'dir.
v¦y=4,6,8,10,35;n=2,3,5
q¦Zero-coupon bond, {n} years, yield {y}%. Price?¦Kuponsuz tahvil, {n} yıl, getiri %{y}. Fiyat?
s¦Growth¦Büyüme¦(1 + y%)^n¦k
s¦100 over it¦100 bölü bu¦100/k
@tbl¦Treasury bill: price and simple yield¦Hazine bonosu: fiyat ve basit getiri
f¦P=\frac{100}{1+y\frac n{365}},\qquad y=\frac{100-P}P\cdot\frac{365}n
i¦Short paper without coupon. The gain is 100 minus what you paid, over what you paid, per year.¦Kuponsuz kısa kâğıt. Kazanç 100 eksi ödediğin, bölü ödediğin, yıllığa çevrilmiş.
p¦\frac{100-P}P¦The return for the period on your own money.¦Kendi parana göre dönem getirisi.
p¦\frac{365}n¦Period to year.¦Dönemden yıla.
d¦Simple interest backwards¦Basit faiz tersten¦100=P\left(1+y\tfrac n{365}\right)
b¦Exact. To compare different maturities turn it into a compound rate.¦Tamdır. Farklı vadeleri karşılaştırmak için bileşiğe çevir.
h¦Gain over paid, times 365 over days.¦Kazanç bölü ödenen, çarpı 365 bölü gün.
v¦P=90,92,95,97;n=46,73,91,150
q¦A bill costs {P}, {n} days to 100. Simple yield in %?¦Bono {P}, 100'e {n} gün. Basit getiri yüzde kaç?
s¦Gain in %¦Kazanç, %¦100×(100 − P)/P¦k
s¦Per year¦Yıllığa¦k×365/n
u¦%
@acc¦Clean and dirty price¦Temiz ve kirli fiyat
f¦\text{dirty}=\text{clean}+c\,\frac{\text{days since coupon}}{\text{days in period}}
i¦The seller has earned part of the next coupon. You pay it to him on top of the quoted price.¦Satıcı, sonraki kuponun bir kısmını hak etmiştir. Kote fiyatın üstüne ona ödersin.
p¦c¦The next coupon payment.¦Bir sonraki kupon ödemesi.
p¦\frac{\text{days since}}{\text{period}}¦The share already earned.¦Hak edilmiş pay.
d¦The coupon grows straight with the days¦Kupon günlerle düz büyür¦AI=c\cdot\frac{t}{t_{tot}}
b¦Exact; the day count depends on the bond.¦Tamdır; gün sayımı tahvile göre değişir.
h¦Quote plus what the seller has earned.¦Kotasyon artı satıcının hak ettiği.
v¦P=96.5,98,101.2;c=3,5,18;d=30,60,91,120;T=182
q¦Clean price {P}, next coupon {c}, {d} of {T} days have passed. Dirty price?¦Temiz fiyat {P}, sonraki kupon {c}, {T} günün {d}'i geçti. Kirli fiyat?
s¦Accrued interest¦İşlemiş faiz¦c×d/T¦k
s¦On top¦Üstüne ekle¦P + k
@par¦Duration of a par bond¦Başa baş tahvilin durasyonu
f¦D_{mod}=\frac{1-(1+y)^{-n}}y
i¦At par, the modified duration is exactly the annuity: the value of 1 a year. So a par bond's risk is the swap's risk.¦Başa başta düzeltilmiş durasyon tam olarak anüitedir: yılda 1'in değeri. Yani başa baş tahvilin riski, swapın riskidir.
p¦(1+y)^{-n}¦The final payment, discounted.¦Son ödeme, iskontolu.
p¦\frac1y¦The ceiling: a par bond that never ends.¦Tavan: hiç bitmeyen başa baş tahvil.
d¦Price in terms of the coupon gap¦Kupon farkıyla fiyat¦P=100+(c-y)\,A
b¦Exact at par with yearly coupons. High yields make even long bonds short: at 30% never above 3.3.¦Yıllık kuponlu başa başta tamdır. Yüksek getiri uzun tahvili kısaltır: %30'da asla 3.3'ü geçmez.
h¦Par duration is the annuity.¦Başa baş durasyon, anüitedir.
v¦y=4,5,8,10,30;n=3,5,10
q¦Par bond, {n} years, yield {y}%. Modified duration?¦Başa baş tahvil, {n} yıl, getiri %{y}. Düzeltilmiş durasyon?
s¦Last payment discounted¦İskontolu son ödeme¦(1 + y%)^(−n)¦k
s¦Rest over the yield¦Kalan bölü getiri¦(1 − k)/(y%)
@cgp¦Price from the coupon gap¦Kupon farkından fiyat
f¦P\approx100+(c-y)\,A
i¦Every point of coupon above the yield is worth one annuity.¦Getirinin üstündeki her kupon puanı bir anüite eder.
p¦c-y¦What you get each year above the market.¦Her yıl piyasanın üstünde aldığın.
p¦A¦The value of 1 a year until the end.¦Vadeye kadar yılda 1'in değeri.
d¦A par bond plus extra coupons¦Başa baş tahvil artı fazla kupon¦P=\underbrace{100}_{\text{par}}+(c-y)A
b¦Exact with the annuity at the bond's own yield.¦Tahvilin kendi getirisindeki anüiteyle tamdır.
h¦Gap times annuity.¦Fark çarpı anüite.
v¦c=3,5,7;y=4,5.5,6;n=5,10
q¦Coupon {c}, yield {y}%, {n} years. Price? (annuity = total discounted to the middle)¦Kupon {c}, getiri %{y}, {n} yıl. Fiyat? (anüite = ortaya kadar iskontolu toplam)
s¦Quick annuity¦Hızlı anüite¦n/(1 + y%×(n + 1)/2)¦A
s¦Gap times annuity¦Fark çarpı anüite¦(c − y)×A¦k
s¦From par¦Yüzden başla¦100 + k
e¦c×(1−(1+y%)^(−n))/(y%)+100×(1+y%)^(−n)
@frn¦Floating rate note¦Değişken faizli tahvil
f¦P\approx100+(s_{paid}-s_{mkt})\,A,\qquad D_{rate}\approx\text{time to reset}
i¦The coupon follows the market, so rates hardly matter. Only the spread is fixed for the whole life.¦Kupon piyasayı izler; faiz neredeyse önemsizdir. Bütün ömür boyunca sabit olan yalnız spreaddir.
p¦s_{paid}-s_{mkt}¦Spread you get minus spread the market asks now.¦Aldığın spread eksi piyasanın şimdi istediği.
p¦A¦Annuity: spread risk lives for the whole life.¦Anüite: spread riski bütün ömür sürer.
d¦At a reset date with fair spread the price is 100¦Adil spreadle yenileme gününde fiyat 100'dür¦D_{spread}\approx A,\ D_{rate}\approx t_{reset}
b¦Good for normal spreads. Watch floors and late coupon fixing.¦Olağan spreadlerde iyi. Alt sınırlara ve geriden sabitlenen kupona dikkat.
h¦Rates: short. Spread: long.¦Faizde kısa, spreadde uzun.
v¦a=100,150,200;b=80,250,300;A=2.5,4,4.5
q¦An FRN pays +{a} bp, the market wants +{b} bp, annuity {A}. Price?¦Değişken tahvil +{a} bp ödüyor, piyasa +{b} bp istiyor, anüite {A}. Fiyat?
s¦Gap in points¦Fark, puan¦(a − b)/100¦k
s¦Times annuity, from par¦Çarpı anüite, yüzden¦100 + k×A
@lnk¦Inflation-linked bond: breakeven¦Enflasyona endeksli tahvil: başa baş enflasyon
f¦\pi_{be}=\frac{1+y}{1+y_{real}}-1\approx y-y_{real}
i¦Two bonds of the same state. One pays a fixed rate, one pays inflation plus a real rate. The inflation that makes them equal is the breakeven.¦Aynı devletin iki tahvili. Biri sabit, biri enflasyon artı reel faiz öder. İkisini eşitleyen enflasyon başa baş enflasyondur.
p¦1+y¦Growth of the nominal bond.¦Nominal tahvilin büyümesi.
p¦1+y_{real}¦Growth of the linker in goods.¦Endekslinin mal cinsinden büyümesi.
d¦Equal end values¦Eşit son değerler¦(1+y_{real})(1+\pi)=1+y
b¦The plain difference is fine at low rates; at 35% divide. It also holds risk premium and the index lag.¦Düşük faizde düz fark yeter; %35'te böl. İçinde risk primi ve endeks gecikmesi de vardır.
h¦Nominal over real.¦Nominal bölü reel.
v¦y=30,33,36,40;r=2,4,5,8
q¦Nominal compound yield {y}%, real yield {r}%. Breakeven inflation in %?¦Nominal bileşik getiri %{y}, reel getiri %{r}. Başa baş enflasyon yüzde kaç?
s¦Difference¦Fark¦y − r¦k
s¦Over real growth¦Reel büyümeye böl¦k/(1 + r%)
u¦%
@clb¦Callable bond¦Geri çağrılabilir tahvil
f¦P_{callable}=P_{plain}-\text{call}
i¦You sold the issuer the right to take the bond back when rates fall. He pays you with a higher yield.¦İhraççıya, faiz düşünce tahvili geri alma hakkını sattın. Karşılığını yüksek getiriyle öder.
p¦P_{plain}¦The same bond without the right.¦Bu hak olmadan aynı tahvil.
p¦\text{call}¦An option on the bond: 0.4 · price volatility · √T at the money.¦Tahvil üstüne opsiyon: ATM'de 0.4 · fiyat oynaklığı · √T.
d¦Price volatility from yield volatility¦Getiri oynaklığından fiyat oynaklığı¦\sigma_P\approx D\,\sigma_y
b¦One exercise date, strike near the price. The upside is capped, so convexity turns negative.¦Tek kullanım tarihi, kullanım fiyata yakın. Yükseliş sınırlıdır; konveksite eksiye döner.
h¦Plain bond minus the option you sold.¦Düz tahvil eksi sattığın opsiyon.
v¦P=100,102;D=4,5,7;s=1,1.5;T=1,2,4
q¦Plain bond {P}, callable near that price in {T} years, duration then {D}, yield volatility {s} points a year. Price of the callable (no discounting)?¦Düz tahvil {P}, {T} yıl sonra bu fiyattan çağrılabilir, o günkü durasyon {D}, getiri oynaklığı yılda {s} puan. Çağrılabilirin fiyatı (iskontosuz)?
s¦Price volatility in points¦Fiyat oynaklığı, puan¦P×D×s%¦V
s¦Value of the call¦Call'un değeri¦0.4×V×√(T)¦c
s¦Take it off¦Çıkar¦P − c
@ppt¦Perpetual bond¦Vadesiz tahvil
f¦P=\frac{100\,c}y,\qquad D_{mod}=\frac1y
i¦It never pays back. The price is the coupon over the yield, and the duration is one over the yield.¦Ana para hiç dönmez. Fiyat kupon bölü getiri, durasyon bir bölü getiridir.
p¦\frac cy¦Coupon against what the market asks.¦Kupon, piyasanın istediğine karşı.
p¦\frac1y¦At 5% it behaves like 20 years, at 10% like 10.¦%5'te 20 yıl, %10'da 10 yıl gibi davranır.
d¦Slope of 1/y¦1/y'nin eğimi¦-\frac1P\frac{dP}{dy}=\frac1y
b¦Exact without a call. Most perpetuals can be called, which shortens them.¦Geri çağırma yoksa tamdır. Çoğu vadesiz tahvil çağrılabilir, bu onu kısaltır.
h¦Coupon over yield, one over yield.¦Kupon bölü getiri, bir bölü getiri.
v¦c=5,6,8;y=5,7,8,10
q¦Perpetual with coupon {c}, yield {y}%. Price?¦Kuponu {c} olan vadesiz tahvil, getiri %{y}. Fiyat?
s¦Coupon over yield¦Kupon bölü getiri¦100×c/y
@crd¦Default chance from the spread¦Spreadden temerrüt olasılığı
f¦\lambda\approx\frac{s}{1-R}
i¦The spread is the insurance premium. It must pay for the yearly chance of default times what is lost.¦Spread, sigorta primidir. Yıllık temerrüt olasılığı çarpı kayıp kadar ödemesi gerekir.
p¦s¦Spread over the riskless rate, per year.¦Risksiz faizin üstündeki yıllık spread.
p¦1-R¦What is lost. With 40% recovery it is 60%.¦Kaybedilen kısım. Geri kazanım %40 ise %60'tır.
d¦Premium equals expected loss¦Prim, beklenen kayba eşit¦s=\lambda\,(1-R)
b¦This is the market's chance, risk premium included, so it is above what history shows. Real recoveries vary widely.¦Bu, risk primi içeren piyasa olasılığıdır; geçmişte görülenden yüksektir. Gerçek geri kazanım çok değişir.
h¦Spread over 60%.¦Spread bölü %60.
v¦s=120,240,300,600;R=20,40;n=1,5
q¦Spread {s} bp, recovery {R}%. Chance in % of default within {n} years?¦Spread {s} bp, geri kazanım %{R}. {n} yıl içinde temerrüt olasılığı yüzde kaç?
s¦Chance per year, in %¦Yıllık olasılık, %¦s/(100 − R)¦k
s¦Survive all years¦Bütün yılları atlatma¦e^(−k%×n)¦g
s¦One minus that¦Bir eksi bu¦100×(1 − g)
u¦%
@fwr¦Forward rate between two bonds¦İki tahvil arasındaki forward faiz
f¦f_{12}\approx\frac{T_2y_2-T_1y_1}{T_2-T_1}
i¦The long bond is the short bond plus the time after it. Take the first part out.¦Uzun tahvil, kısa tahvil artı sonrasıdır. İlk kısmı çıkar.
p¦T_2y_2¦All the interest collected by the long one.¦Uzunun topladığı bütün faiz.
p¦T_1y_1¦What the first years already took.¦İlk yılların aldığı kısım.
d¦For 1 and 2 years: twice minus once¦1 ve 2 yıl için: iki kere eksi bir kere¦f\approx2y_2-y_1
b¦Exact with continuous rates. Yearly compounding differs by a few basis points at low rates.¦Sürekli faizde tamdır. Yıllık bileşikte düşük faizde birkaç baz puan sapar.
h¦Total interest minus the first part, over the time left.¦Toplam faiz eksi ilk kısım, bölü kalan süre.
v¦a=1,2,5;b=2,5,10;y=3,4,5;d=0.2,0.5,−0.3;m:=a+b;w:=y+d
q¦{a} years yield {y}%, {m} years yield {w}%. Forward rate from year {a} to {m} in %?¦{a} yıl %{y}, {m} yıl %{w}. {a}. yıldan {m}. yıla forward faiz yüzde kaç?
s¦Interest of the long one¦Uzunun faizi¦m×w¦L
s¦Interest of the first part¦İlk kısmın faizi¦a×y¦K
s¦Rest over the time¦Kalan bölü süre¦(L − K)/b
e¦100×(((1+w%)^m/(1+y%)^a)^(1/b)−1)
u¦%
@rld¦Carry and roll-down¦Taşıma ve roll-down
f¦\text{gain}\approx(y-r_{repo})\,T+D\,(y_n-y_{n-T})
i¦If the curve stands still, you earn the yield minus funding, and the bond slides down to a lower yield.¦Eğri yerinde durursa getiri eksi fonlamayı kazanırsın; tahvil de daha düşük bir getiriye kayar.
p¦(y-r_{repo})T¦Carry: income minus funding.¦Taşıma: gelir eksi fonlama.
p¦D\,(y_n-y_{n-T})¦Roll-down: the yield drops as the bond gets shorter.¦Roll-down: tahvil kısaldıkça getirisi düşer.
d¦Duration rule for the slide¦Kayma için durasyon kuralı¦-D\,\Delta y
b¦Only if nothing moves. A small rise of the yield eats it: divide the gain by D for the cushion.¦Yalnız hiçbir şey oynamazsa. Küçük bir getiri artışı bunu yer: tampon için kazancı D'ye böl.
h¦Income minus funding, plus the slide.¦Gelir eksi fonlama, artı kayma.
v¦y=5,6,8;r=4,5;D=4,6,8;s=10,15,20
q¦Yield {y}%, funding {r}%, duration {D}, the yield one year shorter is {s} bp lower. Gain after one year in % if the curve stands still?¦Getiri %{y}, fonlama %{r}, durasyon {D}, bir yıl kısası {s} bp düşük. Eğri yerinde durursa bir yıllık kazanç yüzde kaç?
s¦Carry¦Taşıma¦y − r¦a
s¦Roll-down¦Roll-down¦D×s/100¦b
s¦Together¦Toplam¦a + b
u¦%
@cvb¦Convertible bond: floor and parity¦Hisseye dönüştürülebilir tahvil: taban ve parite
f¦P\approx\text{bond}+\text{call},\qquad\text{parity}=\text{ratio}\times S
i¦A bond with a ticket to the stock. It never falls much below the bond, and follows the stock when it is high.¦Üstünde hisse bileti olan tahvil. Tahvil değerinin çok altına inmez, hisse yükselince onu izler.
p¦\text{bond}¦The floor: the same bond without the right, at the company's own yield.¦Taban: bu hak olmadan aynı tahvil, şirketin kendi getirisiyle.
p¦\text{ratio}\times S¦Parity: the value if converted now.¦Parite: şimdi dönüştürülürse değeri.
d¦Conversion premium¦Dönüştürme primi¦\frac{P}{\text{parity}}-1
b¦If the company is in trouble, the floor falls together with the stock.¦Şirket zora girerse taban da hisseyle birlikte düşer.
h¦Bond below, stock above.¦Altta tahvil, üstte hisse.
v¦P=105,110,120;k=2,4,5;S=20,22,25
q¦Convertible at {P}, ratio {k} shares, share {S}. Conversion premium in %?¦Dönüştürülebilir tahvil {P}, oran {k} hisse, hisse {S}. Dönüştürme primi yüzde kaç?
s¦Parity¦Parite¦k×S¦q
s¦Price over parity¦Fiyat bölü parite¦100×(P/q − 1)
u¦%
@brl¦Barbell or bullet¦Barbell ya da bullet
f¦w_{short}=\frac{D_{long}-D}{D_{long}-D_{short}}
i¦Build a middle duration from a short and a long bond. Same duration, more convexity, usually less yield.¦Orta bir durasyonu kısa ve uzun tahvilden kur. Aynı durasyon, daha çok konveksite, çoğu zaman daha az getiri.
p¦D_{long}-D¦How far the target is from the long one.¦Hedefin uzundan ne kadar uzak olduğu.
p¦D_{long}-D_{short}¦The whole gap.¦Aradaki toplam fark.
d¦Weighted average¦Ağırlıklı ortalama¦wD_{short}+(1-w)D_{long}=D
b¦Exact in market value. It is only neutral to parallel moves.¦Piyasa değeriyle tamdır. Yalnız paralel harekete karşı nötrdür.
h¦Closer bond, larger share.¦Yakın olan, büyük pay.
v¦a=2,3;b=8,10;D=5,6,7
q¦Mix durations {a} and {b} to reach {D}. Share of the short one in %?¦{a} ve {b} durasyonlarını karıştırıp {D} yap. Kısanın payı yüzde kaç?
s¦Distance to the long one¦Uzuna uzaklık¦b − D¦k
s¦Over the whole gap¦Toplam farka böl¦100×k/(b − a)
u¦%
@exb¦Eurobond spread¦Eurobond spreadi
f¦s\approx y_{bond}-y_{UST},\qquad\Delta P\%\approx-D(\Delta y_{UST}+\Delta s)
i¦A dollar bond of a country moves with two things: dollar rates and the country's own spread. Duration works on both.¦Bir ülkenin dolar tahvili iki şeyle oynar: dolar faizi ve ülkenin kendi spreadi. Durasyon ikisine de uygulanır.
p¦\Delta y_{UST}¦The dollar rate part. Hedge it with Treasuries or a swap.¦Dolar faizi kısmı. Hazine tahviliyle ya da swapla hedge edilir.
p¦\Delta s¦The country part. Hedge it with CDS, roughly.¦Ülke kısmı. Yaklaşık olarak CDS ile hedge edilir.
d¦The two add up¦İkisi toplanır¦y=y_{UST}+s
b¦In a crisis the spread jumps while Treasury yields fall: hedging only the rate can hurt twice.¦Krizde spread sıçrarken Hazine faizi düşer: yalnız faizi hedge etmek iki kere acıtabilir.
h¦Two moves, one duration.¦İki hareket, bir durasyon.
v¦D=4,6,7,10;a=10,20,−15;b=30,50,−25
q¦Duration {D}. Treasury yields move {a} bp, the spread {b} bp. Price change in %?¦Durasyon {D}. Hazine getirisi {a} bp, spread {b} bp oynuyor. Fiyat değişimi yüzde kaç?
s¦Both together¦İkisi birlikte¦a + b¦k
s¦Times duration¦Çarpı durasyon¦−D×k/100
u¦%
@skk¦Lease certificate (sukuk)¦Kira sertifikası (sukuk)
f¦y=\frac{100+\sum k-P}{P}\cdot\frac{365}{n}
i¦Instead of interest you receive rent from an asset. The arithmetic of price and yield is that of a coupon bond.¦Faiz yerine bir varlığın kirasını alırsın. Fiyat ve getiri aritmetiği kuponlu tahvilinkiyle aynıdır.
p¦\sum k¦The rents still to come.¦Gelecek kiralar.
p¦P¦The dirty price you pay.¦Ödediğin kirli fiyat.
d¦Gain over what you paid¦Kazanç bölü ödenen¦\frac{\text{in}-\text{out}}{\text{out}}
b¦Simple yield; good inside one year. Longer: use the bond yield.¦Basit getiri; bir yıl içinde iyi. Uzunsa tahvil getirisini kullan.
h¦Everything you get minus paid, per year.¦Alacağın her şey eksi ödenen, yıllığa.
v¦P=95,98,100;k=8,16,18;n=91,182
q¦Certificate at {P}, one rent of {k} with the capital in {n} days. Simple yield in %?¦Sertifika {P}, {n} gün sonra ana parayla birlikte {k} kira. Basit getiri yüzde kaç?
s¦Gain in %¦Kazanç, %¦100×(100 + k − P)/P¦g
s¦Per year¦Yıllığa¦g×365/n
u¦%
#swp
@irs¦Par swap rate¦Başa baş swap faizi
f¦K=\frac{1-P_n}{A},\qquad A=\sum\tau_iP_i
i¦A swap trades a fixed coupon for a floating one. The fair fixed rate makes a bond worth exactly 100.¦Swap, sabit kuponu değişkenle değiştirir. Adil sabit faiz, tahvili tam 100 yapan kupondur.
p¦1-P_n¦What the floating leg is worth: 1 today minus 1 at the end.¦Değişken bacağın değeri: bugünkü 1 eksi sondaki 1.
p¦A¦Annuity: the value of 1 a year paid on the fixed dates.¦Anüite: sabit tarihlerde yılda 1'in değeri.
d¦Both legs equal¦İki bacak eşit¦K\,A=1-P_n
b¦Exact with one curve. In real desks the floating leg has its own curve.¦Tek eğriyle tamdır. Gerçek masada değişken bacağın kendi eğrisi vardır.
h¦One minus the last discount, over the annuity.¦Bir eksi son iskonto, bölü anüite.
v¦y=3,4,5,30;n=2,3;P:=round4((1+y%)^(−n));A:=round3((1−(1+y%)^(−n))/(y%))
q¦Last discount factor {P}, annuity {A}. Par swap rate in %?¦Son iskonto çarpanı {P}, anüite {A}. Başa baş swap faizi yüzde kaç?
s¦Floating leg¦Değişken bacak¦1 − P¦k
s¦Over the annuity¦Anüiteye böl¦100×k/A
u¦%
@spv¦Value of an old swap¦Eski swapın değeri
f¦V_{payer}=N\,(S-K)\,A
i¦You pay K, the market now pays S. The gap is your gain each year, so multiply by the annuity.¦Sen K ödüyorsun, piyasa şimdi S ödüyor. Fark her yıl kazancındır; anüiteyle çarp.
p¦S-K¦The market rate minus yours.¦Piyasa faizi eksi seninki.
p¦A¦How many discounted years the gap lasts.¦Farkın kaç iskontolu yıl süreceği.
d¦Close it with the opposite swap¦Ters swapla kapat¦+S-K\ \text{per year}
b¦Exact with the annuity of today's curve. The receiver has the opposite sign.¦Bugünkü eğrinin anüitesiyle tamdır. Sabit alan için işaret terstir.
h¦Gap, annuity, size.¦Fark, anüite, tutar.
v¦N=10000000,50000000;K=3.5,4;S=3.8,4.2,4.5;A=2.8,4.4,8
q¦You pay {K}% fixed on {N}. The market is now {S}%, annuity {A}. Value for you?¦{N} üstünde %{K} sabit ödüyorsun. Piyasa şimdi %{S}, anüite {A}. Senin için değeri?
s¦Gain per year¦Yıllık kazanç¦N×(S − K)/100¦g
s¦Times the annuity¦Anüiteyle çarp¦g×A
@sdv¦Swap DV01¦Swap DV01'i
f¦DV01\approx N\times A\times0.0001
i¦One basis point more is N × 0.0001 a year for every year left, discounted.¦Bir baz puan fazlası, kalan her yıl için N × 0.0001, iskontolu.
p¦A¦The annuity: about the maturity, less some discounting.¦Anüite: vadeye yakın, biraz iskontolu.
p¦0.0001¦One basis point.¦Bir baz puan.
d¦Slope of the value in S¦Değerin S'ye göre eğimi¦\frac{dV}{dS}=N\,A
b¦Exact at par. Away from par the annuity also moves.¦Başa başta tamdır. Uzaklaştıkça anüite de oynar.
h¦100 a year per million, times the annuity.¦Milyon başına yılda 100, çarpı anüite.
v¦M=10,25,50,100;n=2,5,10;y=3,4,5
q¦{M} million, {n} years, rate {y}%. DV01 ≈ ? (annuity = years discounted to the middle)¦{M} milyon, {n} yıl, faiz %{y}. DV01 ≈ ? (anüite = ortaya kadar iskontolu yıl)
s¦Quick annuity¦Hızlı anüite¦n/(1 + y%×(n + 1)/2)¦A
s¦100 per million¦Milyon başına 100¦M×100×A
e¦M×100×(1−(1+y%)^(−n))/(y%)
t¦4
@ois¦Overnight swap (OIS)¦Gecelik swap (OIS)
f¦K\approx\text{average expected overnight rate}
i¦Fixed against the overnight rate, compounded. The price is the market's average view of the central bank, day by day.¦Sabit faize karşı bileşiklenen gecelik faiz. Fiyatı, piyasanın merkez bankası için gün gün ortalama beklentisidir.
p¦\text{average}¦Weight each level by the days it holds.¦Her düzeyi geçerli olduğu gün kadar ağırlıkla.
d¦A cut in the middle of the period¦Dönemin ortasında indirim¦K\approx\frac{d_1r_1+d_2r_2}{d_1+d_2}
b¦At high rates add the compounding: about r²T/2.¦Yüksek faizde bileşiği ekle: yaklaşık r²T/2.
h¦Average of the days.¦Günlerin ortalaması.
v¦a=36,38,40;c=1,2,3;d=10,20,30,45;T=60,90
q¦Overnight rate {a}%, a cut of {c} points expected after {d} days. Fair fixed rate for {T} days in % (without compounding)?¦Gecelik faiz %{a}, {d} gün sonra {c} puan indirim bekleniyor. {T} gün için adil sabit faiz yüzde kaç (bileşiksiz)?
s¦Share of days after the cut¦İndirim sonrası günlerin payı¦(T − d)/T¦k
s¦Take that share of the cut off¦İndirimin bu kadarını düş¦a − k×c
u¦%
@mtg¦Priced cut at a meeting¦Toplantıda fiyatlanan indirim
f¦\Delta\approx\frac{(r_0-K)\,T}{T-d}
i¦Read the OIS backwards: how large a move at the meeting makes the average come true?¦OIS'i tersten oku: toplantıda ne kadarlık adım bu ortalamayı doğrular?
p¦r_0-K¦How much the average is below today.¦Ortalamanın bugünün ne kadar altında olduğu.
p¦\frac T{T-d}¦Only the days after the meeting carry the move.¦Hareketi yalnız toplantı sonrası günler taşır.
d¦Average formula solved for the move¦Ortalama formülünden adımı çek¦K=r_0-\Delta\,\frac{T-d}T
b¦One meeting in the period, no risk premium.¦Dönemde tek toplantı, risk primi yok.
h¦Average gap, spread over the days left.¦Ortalama fark, kalan günlere yayılmış.
v¦r=36,38,40;g=0.5,1,1.5;d=15,30,45;T=60,90;K:=r−g
q¦Overnight {r}%, the {T}-day OIS is {K}%. The meeting is on day {d}. Priced cut in points?¦Gecelik %{r}, {T} günlük OIS %{K}. Toplantı {d}. günde. Fiyatlanan indirim kaç puan?
s¦Average gap¦Ortalama fark¦r − K¦k
s¦Over the days after¦Sonraki günlere böl¦k×T/(T − d)
@fra¦Forward rate agreement (FRA)¦Vadeli faiz anlaşması (FRA)
f¦f=\frac{r_2T_2-r_1T_1}{(T_2-T_1)(1+r_1T_1)}
i¦Lend long, borrow short: what is left is a loan that starts later. Its rate is the FRA.¦Uzun borç ver, kısa borç al: geriye ileride başlayan bir borç kalır. Onun faizi FRA'dır.
p¦r_2T_2-r_1T_1¦Interest of the long minus interest of the short.¦Uzunun faizi eksi kısanın faizi.
p¦1+r_1T_1¦At the start of the second period the capital has already grown.¦İkinci dönem başlarken ana para büyümüştür.
d¦No free lunch over the two paths¦İki yol eşit olmalı¦(1+r_1T_1)(1+f\,\tau)=1+r_2T_2
b¦Exact for simple rates. At TL rates never forget the lower factor.¦Basit faizde tamdır. TL faizinde alttaki çarpanı asla unutma.
h¦Interest left, over time left, over grown money.¦Kalan faiz, bölü kalan süre, bölü büyümüş para.
v¦a=36,38,40;b=35,37,39;n=91;m=182
q¦{n} days at {a}%, {m} days at {b}% (simple, 365). Forward rate for the second period in %?¦{n} gün %{a}, {m} gün %{b} (basit, 365). İkinci dönemin forward faizi yüzde kaç?
s¦Long interest¦Uzun faizi¦b%×m/365¦B
s¦Short interest¦Kısa faizi¦a%×n/365¦A
s¦Rest over grown money¦Kalan bölü büyümüş para¦(B − A)/(1 + A)¦k
s¦Per year¦Yıllığa¦100×k×365/(m − n)
u¦%
@fxs¦FX swap¦Döviz swapı
f¦\text{points}=F-S\approx S\,(r_{TRY}-r_{USD})\,T
i¦Sell dollars today, buy them back later. You have lent one currency and borrowed the other; the points are the interest gap.¦Bugün dolar sat, sonra geri al. Bir parayı verip öbürünü aldın; puan, faiz farkıdır.
p¦r_{TRY}-r_{USD}¦The interest gap.¦Faiz farkı.
p¦S\,T¦On this spot, for this time.¦Bu spotta, bu süre için.
d¦CIP, first order¦CIP, birinci derece¦F=S\,\frac{1+r_dT}{1+r_fT}
b¦First order. See the USDTRY forward desk for the exact form.¦Birinci derece. Tam hali USDTRY forward masasında.
h¦Spot, gap, time.¦Spot, fark, süre.
v¦S=50,51.6,52;d=36,38,40;f=4;n=30,46,91
q¦USDTRY {S}, TRY {d}%, USD {f}%, {n} days. Swap points in TRY ≈ ?¦USDTRY {S}, TRY %{d}, USD %{f}, {n} gün. Swap puanı kaç TL?
s¦Gap for the period¦Dönemin farkı¦(d% − f%)×n/365¦k
s¦Times spot¦Çarpı spot¦S×k
e¦S×((1+d%×n/365)/(1+f%×n/360)−1)
t¦3
@ccs¦Cross-currency swap¦Çapraz kur swapı
f¦K_{TRY}\approx r_{USD}+(r_{TRY}^{swap}-r_{USD}^{swap})+\text{basis}
i¦Exchange capital and interest in two currencies, and swap the capital back at the same rate at the end.¦İki para biriminde ana para ve faiz değiştirirsin; sonda ana para aynı kurdan geri döner.
p¦r_{TRY}^{swap}-r_{USD}^{swap}¦Moves a dollar rate into lira.¦Dolar faizini liraya taşır.
p¦\text{basis}¦What the market pays extra for the scarce currency.¦Piyasanın kıt para için fazladan ödediği.
d¦A chain of FX swaps in one contract¦Tek sözleşmede bir FX swap zinciri¦\sum\text{FX swap}
b¦The capital exchange at the end makes FX the largest risk: it is much bigger than a rate swap.¦Sondaki ana para değişimi kuru en büyük risk yapar: faiz swapından çok daha büyüktür.
h¦Change currency, add the basis.¦Para birimini değiştir, basis'i ekle.
v¦u=5,6,7;t=30,32,34;s=4;b=−50,−100,0
q¦A company borrows USD at {u}%. TRY swap {t}%, USD swap {s}%, basis {b} bp on the TRY side. Fixed TRY cost in % ≈ ?¦Şirket %{u} ile USD borçlanıyor. TRY swap %{t}, USD swap %{s}, TRY tarafında basis {b} bp. Sabit TRY maliyeti yaklaşık yüzde kaç?
s¦Credit spread in dollars¦Dolar kredi spreadi¦u − s¦k
s¦On top of the lira swap¦Lira swapının üstüne¦t + k + b/100
u¦%
@bss¦Basis swap¦Basis swap
f¦PV\approx N\times\Delta b\times A
i¦Two floating rates against each other, one with a small spread. Only a change of that spread makes money.¦İki değişken faiz karşı karşıya, birinde küçük bir spread. Para yalnız bu spread değişince oynar.
p¦\Delta b¦Move of the basis spread.¦Basis spreadindeki hareket.
p¦A¦For all years left.¦Kalan bütün yıllar için.
d¦The two floating legs cancel except for the spread¦İki değişken bacak, spread dışında birbirini götürür¦L_1-(L_2+b)
b¦Rate moves hardly matter, unless the two rates are fixed at different times.¦Faiz hareketi neredeyse önemsizdir; iki faiz farklı zamanda sabitlenmiyorsa.
h¦Spread change times annuity.¦Spread değişimi çarpı anüite.
v¦M=20,50,100;b=2,5,10;A=1.9,4.5,8
q¦{M} million, the basis moves {b} bp in your favour, annuity {A}. Gain?¦{M} milyon, basis {b} bp lehine oynuyor, anüite {A}. Kazanç?
s¦Per year¦Yıllık¦M×100×b¦k
s¦Times the annuity¦Çarpı anüite¦k×A
@cds¦Credit default swap (CDS)¦Kredi temerrüt swapı (CDS)
f¦\text{upfront}\approx(s_{mkt}-c)\,A_{risky},\qquad\text{on default: }1-R
i¦Insurance on a bond. You pay a yearly premium; if the name defaults you get what is lost.¦Tahvil sigortası. Yıllık prim ödersin; temerrütte kaybı alırsın.
p¦s_{mkt}-c¦The market spread minus the fixed coupon of the contract.¦Piyasa spreadi eksi sözleşmenin sabit kuponu.
p¦A_{risky}¦Annuity that ends at default: smaller than the riskless one.¦Temerrütte biten anüite: risksiz olandan küçük.
d¦Money for a spread move¦Spread hareketinin parası¦\Delta V=N\,\Delta s\,A_{risky}
b¦For large spreads the risky annuity shrinks fast.¦Büyük spreadde riskli anüite hızla küçülür.
h¦Spread gap times risky years.¦Spread farkı çarpı riskli yıl.
v¦c=100;s=250,300,400;A=3.5,4,4.2;M=5,10
q¦You buy protection on {M} million: spread {s} bp, coupon {c} bp, risky annuity {A}. Upfront payment?¦{M} milyona koruma alıyorsun: spread {s} bp, kupon {c} bp, riskli anüite {A}. Peşin ödeme?
s¦Gap per year¦Yıllık fark¦M×100×(s − c)¦k
s¦Times risky years¦Çarpı riskli yıl¦k×A
@trs¦Total return swap¦Toplam getiri swapı
f¦\text{you get}=N\left[\frac{\Delta P+c}{P}-r\,T\right]
i¦You receive everything the asset earns and pay funding. It is owning the asset with borrowed money, without holding it.¦Varlığın kazandırdığı her şeyi alır, fonlama ödersin. Varlığı elinde tutmadan borçla sahip olmaktır.
p¦\frac{\Delta P+c}P¦Price change plus income.¦Fiyat değişimi artı gelir.
p¦r\,T¦The funding rate with its spread.¦Spreadiyle fonlama faizi.
d¦A leveraged holder has the same cash flows¦Borçla alan aynı nakit akışına sahiptir¦\text{asset}-\text{loan}
b¦If the price falls you pay the loss too. The other side carries your credit risk.¦Fiyat düşerse zararı da sen ödersin. Karşı taraf senin kredi riskini taşır.
h¦Asset return minus funding.¦Varlık getirisi eksi fonlama.
v¦M=10,20;g=5,8,−3;r=36,40;n=30,91
q¦{M} million TRY, the asset returns {g}%, funding {r}%, {n} days. What do you receive in TL?¦{M} milyon TL, varlık %{g} getiriyor, fonlama %{r}, {n} gün. Kaç TL alırsın?
s¦Funding for the period, in %¦Dönem fonlaması, %¦r×n/365¦k
s¦Return minus funding¦Getiri eksi fonlama¦g − k¦d
s¦On the size¦Tutar üstünden¦M×1000000×d/100
@eqs¦Equity swap¦Hisse swapı
f¦r_{pay}\approx\text{funding}-\text{div. yield}-\text{lending fee}
i¦The bank holds the stock for you. You pay what it costs him: funding, less the dividends he passes on.¦Banka hisseyi senin için tutar. Ona maliyetini ödersin: fonlama; temettüyü sana geçirir.
p¦\text{funding}¦The money tied up in the stock.¦Hissede bağlı kalan para.
p¦\text{lending fee}¦What the holder earns by lending the stock. A good stock to lend makes the swap cheaper.¦Hisseyi ödünç vererek kazanılan. Ödüncü pahalı hisse swapı ucuzlatır.
d¦Cost of the replication¦Kopyanın maliyeti¦r_{fund}-\text{fee}
b¦When price only is paid, the dividend is taken off the rate.¦Yalnız fiyat ödeniyorsa temettü faizden düşülür.
h¦His cost is your price.¦Onun maliyeti, senin fiyatın.
v¦r=36,38,40;q=2,4;f=0.5,1,3
q¦Price-return swap: funding {r}%, dividend yield {q}% (kept by the bank), lending fee {f}%. Fair rate you pay in %?¦Yalnız fiyat ödeyen swap: fonlama %{r}, temettü verimi %{q} (bankada kalıyor), ödünç geliri %{f}. Ödeyeceğin adil faiz yüzde kaç?
s¦What the bank earns by holding¦Bankanın tutarken kazandığı¦q + f¦k
s¦Take it off funding¦Fonlamadan düş¦r − k
u¦%
@var¦Variance swap¦Varyans swapı
f¦\text{P\&L}=\frac{\text{vega}}{2K}\left(\sigma_R^2-K^2\right)
i¦Pays realised variance minus the agreed one. You quote in volatility points, so vega is turned into units of variance.¦Gerçekleşen varyans eksi anlaşılan varyansı öder. Kotasyon vol puanıdır; vega, varyans birimine çevrilir.
p¦\frac{\text{vega}}{2K}¦Variance units. The slope of K² is 2K, so near K one point pays one vega.¦Varyans birimi. K²'nin eğimi 2K'dir; K civarında bir puan bir vega öder.
p¦\sigma_R^2-K^2¦Squares, so a jump in volatility pays more than a fall costs.¦Kareler; vol sıçraması, düşüşün maliyetinden çok öder.
d¦Split the difference of squares¦Kareler farkını aç¦\text{vega}\,(\sigma_R-K)\,\frac{\sigma_R+K}{2K}
b¦Fair strike with skew is above ATM vol. One huge day can decide everything: many contracts are capped.¦Skew varken adil kullanım ATM volun üstündedir. Tek büyük gün her şeyi belirleyebilir: birçok sözleşmede tavan vardır.
h¦Vega times points, times average over strike.¦Vega çarpı puan, çarpı ortalama bölü kullanım.
v¦V=10000,50000,100000;K=20,25,30;R=18,24,30,40
q¦Vega {V}, strike {K}, realised {R}. P&L of the buyer?¦Vega {V}, kullanım {K}, gerçekleşen {R}. Alıcının K/Z'si?
s¦Variance units¦Varyans birimi¦V/(2×K)¦U
s¦Difference of the squares¦Kareler farkı¦R^2 − K^2¦d
s¦Multiply¦Çarp¦U×d
@vsf¦Fair variance strike with skew¦Skew ile adil varyans kullanımı
f¦K_{var}\approx\sigma_{ATM}\sqrt{1+3T\,\text{skew}^2}
i¦A variance swap holds all strikes, and low strikes weigh more. With skew these are dearer, so the fair strike sits above ATM.¦Varyans swapı bütün kullanımları tutar; düşük kullanımlar daha ağırdır. Skew varken bunlar pahalıdır; adil kullanım ATM'nin üstünde olur.
p¦\text{skew}¦Slope of volatility: change per 100% move in the strike.¦Oynaklığın eğimi: kullanımdaki %100 değişim başına.
p¦3T¦How strongly the wings enter as time grows.¦Süre uzadıkça kanatların ağırlığı.
d¦Weights 1/K² over all strikes¦Bütün kullanımlarda 1/K² ağırlık¦K_{var}^2=\frac2T\int\frac{V(K)}{K^2}dK
b¦A guide for a straight skew. Use the full strip to trade.¦Düz bir skew için rehberdir. İşlem için bütün kullanımları topla.
h¦ATM, lifted by the skew.¦ATM, skew kadar yukarı.
v¦s=20,25,30;k=0.3,0.5;T=0.25,0.5,1
q¦ATM vol {s}%, skew {k} (vol points as a share per 100% strike), {T} years. Fair variance strike in %?¦ATM vol %{s}, skew {k} (%100 kullanım başına oran), {T} yıl. Adil varyans kullanımı yüzde kaç?
s¦Skew part¦Skew kısmı¦3×T×k^2¦q
s¦Lift the ATM vol¦ATM volu kaldır¦s×√(1 + q)
u¦%
@vsw¦Volatility swap¦Oynaklık swapı
f¦K_{vol}\approx K_{var}\left(1-\frac{\text{(vol of vol)}^2T}{8}\right)
i¦Pays realised volatility itself. The root of an average is above the average of the roots, so it must trade below variance.¦Gerçekleşen oynaklığın kendisini öder. Ortalamanın kökü, köklerin ortalamasından büyüktür; bu yüzden varyansın altında işlem görür.
p¦K_{var}¦The strike of the variance swap in vol points.¦Varyans swapının vol puanıyla kullanımı.
p¦\tfrac18¦Bend of the root function, times a half.¦Kök fonksiyonunun büküntüsü, çarpı yarım.
d¦Jensen for the square root¦Karekök için Jensen¦E[\sqrt v]\approx\sqrt{\bar v}\left(1-\frac{\operatorname{Var}(v)}{8\bar v^2}\right)
b¦Vol of vol here is the relative spread of the realised variance. Rough when it is large.¦Buradaki vol of vol, gerçekleşen varyansın oransal dağılımıdır. Büyükse kaba kalır.
h¦Below variance by an eighth.¦Varyansın sekizde bir altında.
v¦K=20,25,30;w=60,80,100;T=0.25,0.5,1
q¦Variance strike {K}, relative spread of variance {w}% a year, {T} years. Volatility strike?¦Varyans kullanımı {K}, varyansın oransal dağılımı yılda %{w}, {T} yıl. Oynaklık swapı kullanımı?
s¦Spread squared, over 8¦Dağılımın karesi, bölü 8¦(w%)^2×T/8¦k
s¦Take it off¦Çıkar¦K×(1 − k)
@gsw¦Gamma swap¦Gamma swapı
f¦\text{pays}\ \sum\frac{S_i}{S_0}\,r_i^2
i¦A variance swap whose daily squares are weighted with the price level. A crash counts less, so no cap is needed.¦Günlük kareleri fiyat düzeyiyle ağırlıklanan varyans swapı. Çöküş daha az sayılır; tavan gerekmez.
p¦r_i^2¦The square of each daily return.¦Her günlük getirinin karesi.
p¦\frac{S_i}{S_0}¦The weight: half price, half weight.¦Ağırlık: fiyat yarıysa ağırlık yarı.
d¦Weights 1/K instead of 1/K²¦1/K² yerine 1/K ağırlık¦\int\frac{V(K)}{K}\,dK
b¦With skew its strike is below that of the variance swap, near ATM vol.¦Skew varken kullanımı varyans swapının altında, ATM vola yakındır.
h¦Variance, weighed with the price.¦Varyans, fiyatla tartılmış.
v¦r=5,8,10;w=50,60,80;N=1000
q¦On a day with a {r}% move the price stands at {w}% of the start. How many squared points does the gamma swap count?¦%{r} hareketli bir günde fiyat başlangıcın %{w}'inde. Gamma swapı kaç kare puan sayar?
s¦Squared move¦Hareketin karesi¦r^2¦k
s¦Times the price level¦Çarpı fiyat düzeyi¦w%×k
@inf¦Inflation swap¦Enflasyon swapı
f¦\text{pays}\ (1+K)^n\ \text{vs}\ \frac{CPI_n}{CPI_0}
i¦At the end one side pays the agreed inflation, the other the real one. No payments in between.¦Sonda bir taraf anlaşılan enflasyonu, öbür taraf gerçekleşeni öder. Arada ödeme yoktur.
p¦(1+K)^n¦Agreed growth of prices.¦Anlaşılan fiyat artışı.
p¦\frac{CPI_n}{CPI_0}¦Real growth of the index, with a lag of some months.¦Endeksin gerçek artışı, birkaç ay gecikmeyle.
d¦Change of the fixed rate¦Sabit oranın değişimi¦\Delta V\approx N\,n\,(1+K)^{n-1}\Delta K
b¦At high inflation the power matters: 30% for 3 years is 2.2 times.¦Yüksek enflasyonda kuvvet önemlidir: 3 yıl %30, 2.2 kattır.
h¦Agreed growth against real growth.¦Anlaşılan büyümeye karşı gerçek büyüme.
v¦K=20,25,30;n=2,3;g=60,80,120
q¦You receive inflation for {n} years at {K}% on 100. Prices rose {g}% in total. What do you get?¦100 üstünde {n} yıl, %{K} ile enflasyon alıyorsun. Fiyatlar toplam %{g} arttı. Ne alırsın?
s¦Agreed growth¦Anlaşılan büyüme¦100×(1 + K%)^n¦k
s¦Real growth minus it¦Gerçek büyüme eksi bu¦100 + g − k
@asw¦Asset swap spread¦Varlık swapı spreadi
f¦ASW=\frac{P_{swap\,curve}-P}{A}\approx y_{bond}-S
i¦Buy the bond, swap its coupon to floating. The spread left over is what you are paid for the issuer's risk.¦Tahvili al, kuponunu değişkene çevir. Kalan spread, ihraççı riski için sana ödenen paradır.
p¦P_{swap\,curve}-P¦How much cheaper the bond is than its cash flows on the swap curve.¦Tahvilin, swap eğrisindeki nakit akışından ne kadar ucuz olduğu.
p¦A¦Spreads that amount over the years.¦Bu tutarı yıllara yayar.
d¦Quick: yield minus swap rate¦Hızlısı: getiri eksi swap faizi¦ASW\approx y-S
b¦Yield minus swap is close near par, worse for prices far from 100.¦Getiri eksi swap başa başa yakınken iyidir, 100'den uzakta bozulur.
h¦Cheapness spread over the annuity.¦Ucuzluk bölü anüite.
v¦Q=100,102,104;d=2,3,4;A=4.2,4.5,7.8;P:=Q−d
q¦The bond's cash flows are worth {Q} on the swap curve, it trades at {P}, annuity {A}. Asset swap spread in bp?¦Tahvilin nakit akışı swap eğrisinde {Q} ediyor, fiyatı {P}, anüite {A}. Varlık swapı spreadi kaç bp?
s¦Cheapness¦Ucuzluk¦Q − P¦k
s¦Over the annuity¦Anüiteye böl¦100×k/A
u¦bp
@cms¦CMS swap: convexity¦CMS swapı: konveksite
f¦\text{adj}\approx\frac{C}{2D}\,\sigma_N^2\,T
i¦You are paid a long swap rate, once. Hedged with swaps you gain more when it rises than you lose when it falls, so the paid rate must be set higher.¦Uzun bir swap faizi sana tek seferde ödenir. Swapla hedge edince faiz artarken kazancın, düşerken kaybından fazladır; bu yüzden ödenen faiz yukarı ayarlanır.
p¦\sigma_N^2T¦How much the rate can move until then (absolute, squared).¦O güne kadar faizin ne kadar oynayabileceği (mutlak, karesi).
p¦\frac C{2D}¦The bend of the swap over its slope.¦Swapın büküntüsü bölü eğimi.
d¦Taylor of the hedge, average taken¦Hedge'in Taylor'ı, ortalaması alınmış¦\tfrac12C\sigma_N^2T=D\cdot\text{adj}
b¦Order of magnitude only. Real desks use the whole swaption smile.¦Yalnız büyüklük mertebesi. Masalar bütün swaption gülümsemesini kullanır.
h¦Half the bend over the slope, times the variance.¦Yarım büküntü bölü eğim, çarpı varyans.
v¦s=80,100,120;T=2,5,10;D=8;C=80
q¦Rate volatility {s} bp a year, payment in {T} years, swap duration {D}, convexity {C}. Adjustment in bp?¦Faiz oynaklığı yılda {s} bp, ödeme {T} yıl sonra, swap durasyonu {D}, konveksite {C}. Düzeltme kaç bp?
s¦Variance until then, in bp¦O güne kadar varyans, bp¦s^2×T/10000¦k
s¦Half the bend over the slope¦Yarım büküntü bölü eğim¦C/(2×D)¦c
s¦Multiply¦Çarp¦k×c
u¦bp
@cmd¦Commodity swap¦Emtia swapı
f¦K=\frac{\sum P_iF_i}{\sum P_i}\approx\text{average of the futures}
i¦One fixed price for many deliveries. It is the average of the future prices, each weighed with its discount factor.¦Birçok teslim için tek sabit fiyat. Future fiyatlarının, iskonto çarpanıyla ağırlıklı ortalamasıdır.
p¦F_i¦The future price for each month.¦Her ayın future fiyatı.
p¦P_i¦Early months weigh slightly more.¦Erken aylar biraz daha ağırdır.
d¦Total value zero at the start¦Başta toplam değer sıfır¦\sum P_i(F_i-K)=0
b¦The plain average is slightly high in contango.¦Contango'da düz ortalama biraz yüksek kalır.
h¦One price for the whole strip.¦Bütün vadeler için tek fiyat.
v¦a=60,70,80;d=1,2,−1;b:=a+d;c:=a+2×d
q¦Futures for three months: {a}, {b}, {c}. Fair swap price (discounting ignored)?¦Üç aylık future'lar: {a}, {b}, {c}. Adil swap fiyatı (iskontosuz)?
s¦Sum¦Toplam¦a + b + c¦k
s¦Over three¦Üçe böl¦k/3
@amo¦Amortising swap¦Azalan ana paralı swap
f¦K=\frac{\sum N_iP_if_i}{\sum N_iP_i}
i¦The size falls every period, so the early rates count more. The fair rate is an average weighed with the size.¦Tutar her dönem azalır; erken faizler daha çok sayılır. Adil faiz, tutarla ağırlıklı ortalamadır.
p¦N_i¦The size that is still open in each period.¦Her dönemde açık kalan tutar.
p¦f_i¦The forward rate of the period.¦Dönemin forward faizi.
d¦A stack of plain swaps¦Üst üste düz swaplar¦\sum\text{swaps of different length}
b¦With a falling curve an amortiser has a higher fixed rate than the plain swap.¦Düşen eğride azalan swapın sabit faizi düz swaptan yüksektir.
h¦Average, weighed with what is still open.¦Açık kalanla ağırlıklı ortalama.
v¦a=36,38,40;b=30,32;c=25,27
q¦Three years, size 3, 2, 1. Forward rates {a}%, {b}%, {c}%. Fair fixed rate in % (discounting ignored)?¦Üç yıl, tutar 3, 2, 1. Forward faizler %{a}, %{b}, %{c}. Adil sabit faiz yüzde kaç (iskontosuz)?
s¦Weighed sum¦Ağırlıklı toplam¦3×a + 2×b + c¦k
s¦Over all sizes¦Toplam tutara böl¦k/6
u¦%
@dvs¦Dividend swap¦Temettü swapı
f¦\text{pays}\ N\,(D_{paid}-K),\qquad K\approx S(1+rT)-F
i¦One side pays the dividends that are really paid, the other an agreed amount. The market's guess hides in the future.¦Bir taraf gerçekten ödenen temettüyü, öbürü anlaşılan tutarı öder. Piyasanın tahmini future'ın içinde saklıdır.
p¦S(1+rT)¦Forward without any dividend.¦Temettüsüz forward.
p¦F¦The traded future. The gap is the implied dividend.¦İşlem gören future. Aradaki fark örtük temettüdür.
d¦Carry formula solved for D¦Taşıma formülünden D'yi çek¦F=S(1+rT)-D
b¦Very sensitive to the rate you use for financing.¦Kullandığın finansman faizine çok duyarlıdır.
h¦Clean forward minus traded one.¦Temettüsüz forward eksi piyasadaki.
v¦S=100,200;r=30,36,40;n=91,182;D=2,4;F:=round2(S×(1+r%×n/365)−D)
q¦Spot {S}, rate {r}%, {n} days, future {F}. Implied dividend?¦Spot {S}, faiz %{r}, {n} gün, future {F}. Örtük temettü?
s¦Forward without dividend¦Temettüsüz forward¦S×(1 + r%×n/365)¦k
s¦Minus the future¦Eksi future¦k − F
t¦8
@swo¦Swaption, ATM¦Swaption, ATM
f¦V\approx0.4\,\sigma_N\sqrt T\,A
i¦An option on a swap. Same 0.4 as always, times the move of the rate, times the annuity to turn rate into money.¦Swap üstüne opsiyon. Her zamanki 0.4, çarpı faizin hareketi, çarpı faizi paraya çeviren anüite.
p¦\sigma_N\sqrt T¦The usual move of the swap rate until expiry, in bp.¦Vadeye kadar swap faizinin olağan hareketi, bp.
p¦A¦Annuity of the swap behind it, seen from today.¦Arkadaki swapın bugünden görülen anüitesi.
p¦0.4¦Height of the bell.¦Çanın yüksekliği.
d¦Bachelier at the money¦ATM'de Bachelier¦\frac{\sigma_N\sqrt T}{\sqrt{2\pi}}
b¦Normal volatility in bp. From a lognormal quote: σ_N ≈ rate × σ.¦Normal oynaklık, bp. Lognormal kotasyondan: σ_N ≈ faiz × σ.
h¦0.4, move, annuity.¦0.4, hareket, anüite.
v¦s=80,100,120;T=1,4,0.25;A=4,4.5,8
q¦Normal vol {s} bp a year, {T} years to expiry, annuity {A}. ATM swaption in bp of the size?¦Normal vol yılda {s} bp, vadeye {T} yıl, anüite {A}. ATM swaption, tutarın kaç bp'si?
s¦Usual move¦Olağan hareket¦s×√(T)¦k
s¦0.4 of it, times annuity¦0.4'ü, çarpı anüite¦0.4×k×A
e¦s×√(T/(2×π))×A
u¦bp
@cap¦Cap and floor¦Cap ve floor
f¦\text{cap}-\text{floor}=\text{payer swap}
i¦A cap pays when the rate is above K, a floor when it is below. Both together copy a swap, like call and put copy a forward.¦Cap, faiz K'nin üstündeyken; floor, altındayken öder. İkisi birlikte swapı kopyalar; call ve put'un forwardı kopyalaması gibi.
p¦\text{cap}¦A row of calls on the rate, one per period.¦Faiz üstüne, her dönem için bir call dizisi.
p¦\text{floor}¦The same row of puts.¦Aynı dizinin put'ları.
d¦One period (caplet) at the money¦ATM'de tek dönem (caplet)¦0.4\,\sigma_N\sqrt T\,\tau P
b¦Parity is exact for the same K and dates.¦Aynı K ve tarihlerde parite tamdır.
h¦Cap minus floor is the swap.¦Cap eksi floor, swaptır.
v¦c=60,80,120;S=4.2,4.5;K=4;A=2.8,4.4
q¦A cap at {K}% costs {c} bp, the swap rate is {S}%, annuity {A}. The floor in bp?¦%{K} cap {c} bp, swap faizi %{S}, anüite {A}. Floor kaç bp?
s¦Value of the payer swap¦Sabit ödeyen swapın değeri¦100×(S − K)×A¦k
s¦Cap minus it¦Cap eksi bu¦c − k
u¦bp
`;

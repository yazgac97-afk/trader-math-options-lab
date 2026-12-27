// Formula book 6: USDTRY forwards.
export default String.raw`
#fxd
@cip¦Forward from interest rates (CIP)¦Faizden forward (CIP)
f¦F=S\,\frac{1+r_{TRY}\frac{d}{365}}{1+r_{USD}\frac{d}{360}}
i¦Two ways to have dollars later. Buy them now and earn the dollar rate, or keep lira at the lira rate and buy the dollars with a forward. Both must cost the same, and that fixes the forward.¦İleride dolar sahibi olmanın iki yolu var. Bugün al, dolar faizi kazan; ya da lirada kal, lira faizi kazan ve doları forwardla al. İkisi aynı maliyete gelmelidir; forwardı bu belirler.
p¦S¦Spot: how many lira one dollar costs today.¦Spot: bir dolar bugün kaç lira.
p¦1+r_{TRY}\frac d{365}¦What one lira becomes. Lira counts 365 days, so it stands on top.¦Bir liranın ulaştığı tutar. Lira 365 gün sayar. Kotasyon lira olduğu için üsttedir.
p¦1+r_{USD}\frac d{360}¦What one dollar becomes. Dollars count 360 days. You earn this if you buy now, so it lowers the forward.¦Bir doların ulaştığı tutar. Dolar 360 gün sayar. Bugün alırsan bunu kazanırsın; o yüzden forwardı düşürür.
d¦Way 1: S lira now give 1 dollar plus interest¦1. yol: bugün S lira, 1 dolar artı faizi verir¦S\ \to\ 1+r_{USD}\tfrac d{360}
d¦Way 2: the same lira, with interest, sold forward¦2. yol: aynı lira, faiziyle, forwardla dolara çevrilir¦\frac{S\left(1+r_{TRY}\frac d{365}\right)}{F}
d¦Set them equal and solve for F¦Eşitle, F'yi yalnız bırak¦F=S\,\frac{1+r_{TRY}\frac d{365}}{1+r_{USD}\frac d{360}}
b¦Simple rates for the exact term, inside a year. Which lira rate you use (deposit, repo, offshore) decides the answer more than any rounding.¦Tam bu vadenin basit faizleriyle, bir yıl içinde. Hangi lira faizini kullandığın (mevduat, repo, yurt dışı) sonucu her yuvarlamadan çok etkiler.
h¦Quote currency on top, 365. Dollar below, 360.¦Kotasyon para birimi üstte, 365. Dolar altta, 360.
v¦S=51.6,52,50;t=32,36,38,40;u=3.75,4,4.25;d=30,63,91,182,365
q¦Spot {S}, TRY {t}%, USD {u}%, {d} days. Forward?¦Spot {S}, TRY %{t}, USD %{u}, {d} gün. Forward?
s¦Lira grows to¦Lira şuna büyür¦1 + t%×d/365¦a
s¦Dollar grows to¦Dolar şuna büyür¦1 + u%×d/360¦b
s¦Spot times top over bottom¦Spot çarpı üst bölü alt¦S×a/b
t¦1
@qck¦Forward in the head¦Kafadan forward
f¦F\approx S\left[1+(r_{TRY}-r_{USD})\,T\right]
i¦Only the interest gap matters. Multiply it with the time and put it on top of spot.¦Yalnız faiz farkı önemlidir. Süreyle çarp, spotun üstüne koy.
p¦r_{TRY}-r_{USD}¦The gap. Dollars earn something too, so you subtract it.¦Fark. Dolar da kazanır, onu çıkarırsın.
p¦T¦Share of the year: 91 days are 0.25.¦Yılın payı: 91 gün 0.25'tir.
d¦Divide the two growths and keep the first order¦İki büyümeyi böl, birinci dereceyi tut¦\frac{1+aT}{1+bT}\approx1+(a-b)T
b¦A little high: by about r_USD · (gap) · T². 0.1% at 3 months, 1.3% at a year.¦Biraz yüksek: yaklaşık r_USD · fark · T² kadar. 3 ayda %0.1, bir yılda %1.3.
h¦Spot plus gap times time.¦Spot artı fark çarpı süre.
v¦S=51.6,52,50;t=36,38,40;u=4;d=30,46,91,182
q¦Spot {S}, TRY {t}%, USD {u}%, {d} days. Forward in the head?¦Spot {S}, TRY %{t}, USD %{u}, {d} gün. Kafadan forward?
s¦Gap for the period¦Dönemin farkı¦(t% − u%)×d/365¦k
s¦On top of spot¦Spotun üstüne¦S×(1 + k)
e¦S×(1+t%×d/365)/(1+u%×d/360)
t¦1.5
@pts¦Forward points from the rates¦Faizden forward puanı
f¦\text{points}=F-S\approx S\,(r_{TRY}-r_{USD})\,T
i¦Desks quote the difference, not the forward, because spot jumps around and the points hardly do.¦Masalar forwardı değil farkı kote eder; çünkü spot oynar, puan pek oynamaz.
p¦S¦The points grow with spot: 1% more spot, 1% more points.¦Puan spotla büyür: spot %1 artarsa puan %1 artar.
p¦(r_{TRY}-r_{USD})T¦The interest gap earned over the period.¦Dönem boyunca kazanılan faiz farkı.
d¦Take spot off the forward¦Forwarddan spotu çıkar¦F-S=S\,\frac{r_{TRY}T-r_{USD}T}{1+r_{USD}T}
b¦First order. Points are positive when the lira rate is above the dollar rate.¦Birinci derece. Lira faizi dolar faizinin üstündeyse puan artıdır.
h¦Spot times gap times time.¦Spot çarpı fark çarpı süre.
v¦S=51.6,52,50;t=36,38,40;u=4;d=30,46,91
q¦Spot {S}, TRY {t}%, USD {u}%, {d} days. Forward points in TRY?¦Spot {S}, TRY %{t}, USD %{u}, {d} gün. Forward puanı kaç TL?
s¦Gap for the period¦Dönemin farkı¦(t% − u%)×d/365¦k
s¦Times spot¦Spotla çarp¦S×k
e¦S×((1+t%×d/365)/(1+u%×d/360)−1)
t¦2.5
@out¦Forward price from points¦Forward puanından forward fiyat
f¦F=S+\frac{\text{points}}{10000}
i¦The market gives you spot and the points separately. Add them. One point is the fourth decimal: 0.0001 lira.¦Piyasa sana spotu ve puanı ayrı verir. Topla. Bir puan dördüncü ondalıktır: 0.0001 lira.
p¦\frac1{10000}¦Pip size of USDTRY. 13,500 points are 1.35 lira.¦USDTRY'nin pip boyu. 13,500 puan 1.35 liradır.
p¦S¦Use the spot that belongs to the points: the same moment, the same side.¦Puana ait olan spotu kullan: aynı an, aynı taraf.
d¦Bid and offer¦Alış ve satış¦F_{bid}=S_{bid}+p_{bid},\quad F_{ask}=S_{ask}+p_{ask}
b¦Exact. Check the unit: some screens show points in lira, some in pips.¦Tamdır. Birime bak: bazı ekranlar puanı lira, bazıları pip gösterir.
h¦Move the point four places, then add.¦Virgülü dört basamak kaydır, sonra topla.
v¦S=51.6,51.85,52.1;p=4500,13500,27000,41200
q¦Spot {S}, forward points {p}. Forward price?¦Spot {S}, forward puanı {p}. Forward fiyatı?
s¦Points in lira¦Puanın lira karşılığı¦p/10000¦k
s¦Add to spot¦Spota ekle¦S + k
@ity¦Implied lira yield¦Örtük lira faizi (implied yield)
f¦r_{TRY}=\left[\frac FS\left(1+r_{USD}\frac d{360}\right)-1\right]\frac{365}d
i¦Turn CIP around. The forward and the dollar rate tell you which lira rate is hidden in the price. That is what you earn if you buy spot dollars and sell them forward.¦CIP'i tersten oku. Forward ile dolar faizi, fiyatın içindeki lira faizini söyler. Spot dolar alıp forwardla satınca kazandığın lira faizi budur.
p¦\frac FS¦How much more lira you get back per lira.¦Lira başına ne kadar fazla lira geri aldığın.
p¦1+r_{USD}\frac d{360}¦In between your dollars earned interest too.¦Bu arada dolarların da faiz kazandı.
p¦\frac{365}d¦From the period to a year, lira basis.¦Dönemden yıla, lira bazı.
d¦1. Lira to dollars at spot¦1. Lirayı spottan dolara çevir¦\frac1S
d¦2. Dollars earn interest¦2. Dolar faiz kazanır¦\times\left(1+r_{USD}\tfrac d{360}\right)
d¦3. Back to lira with the forward¦3. Forwardla liraya dön¦\times F
b¦Near expiry one cent of price moves the yield by whole points. Always write which spot you used.¦Vadeye az kala bir kuruş, faizi puanlarca oynatır. Hangi spotu kullandığını hep yaz.
h¦Forward over spot, times dollar growth, minus one, per year.¦Forward bölü spot, çarpı dolar büyümesi, eksi bir, yıllığa.
v¦S=51.6,51.8;x=2.5,2.8,3.1;u=4,4.2;d=30,35,63,91;F:=round3(S×(1+x%×d/30))
q¦Spot {S}, forward {F}, {d} days, USD {u}%. Implied TRY yield (simple) in %?¦Spot {S}, forward {F}, {d} gün, USD %{u}. Örtük TRY faizi (basit) yüzde kaç?
s¦Forward over spot¦Forward bölü spot¦F/S¦a
s¦Times dollar growth¦Çarpı dolar büyümesi¦a×(1 + u%×d/360)¦b
s¦Minus one, per year¦Eksi bir, yıllığa¦(b − 1)×365/d×100
e¦(F/S×(1+u%×d/360)−1)×365/d×100
u¦%
t¦2
@iqk¦Implied yield in the head¦Kafadan örtük faiz
f¦r_{TRY}\approx r_{USD}+\frac{F-S}S\cdot\frac{365}d
i¦The premium of the forward, per year, is the interest gap. Add the dollar rate and you have the lira rate.¦Forwardın yıllık primi, faiz farkıdır. Dolar faizini ekle, lira faizi çıkar.
p¦\frac{F-S}S¦Premium for the period: points over spot.¦Dönem primi: puan bölü spot.
p¦\frac{365}d¦30 days: times 12. 91 days: times 4.¦30 gün: çarpı 12. 91 gün: çarpı 4.
p¦r_{USD}¦The gap is measured above the dollar rate.¦Fark, dolar faizinin üstünden ölçülür.
d¦Quick forward solved for the rate¦Kafadan forward formülünden faizi çek¦\frac{F-S}{S\,T}=r_{TRY}-r_{USD}
b¦A bit low: the dollar interest is also converted at the higher forward. 0.1 points at a month, 0.4 at a quarter.¦Biraz düşük: dolar faizi de yüksek forwarddan çevrilir. Bir ayda 0.1, üç ayda 0.4 puan.
h¦Yearly premium plus dollar rate.¦Yıllık prim artı dolar faizi.
v¦S=50,51.6;g=1.2,1.35,1.5,1.6;m=1,2,3;u=4;d:=pick(m,30,61,91);p:=round3(g×m)
q¦Spot {S}, points {p} TRY, {d} days, USD {u}%. Implied TRY yield in % ≈ ?¦Spot {S}, puan {p} TL, {d} gün, USD %{u}. Örtük TRY faizi yaklaşık yüzde kaç?
s¦Premium in %¦Prim, %¦100×p/S¦k
s¦Per year¦Yıllığa¦k×365/d¦y
s¦Plus the dollar rate¦Artı dolar faizi¦y + u
e¦((S+p)/S×(1+u%×d/360)−1)×365/d×100
u¦%
t¦3
@iuy¦Implied dollar yield¦Örtük dolar faizi
f¦r_{USD}=\left[\frac SF\left(1+r_{TRY}\frac d{365}\right)-1\right]\frac{360}d
i¦The same trade the other way. You hold lira and know its rate: which dollar rate do you really get or pay through the swap?¦Aynı işlem, ters yön. Liran var ve faizini biliyorsun: swap üzerinden gerçekte hangi dolar faizini alıyor ya da ödüyorsun?
p¦\frac SF¦You buy dollars back at the dearer forward: this costs you.¦Doları daha pahalı forwarddan geri alırsın: bu bir maliyettir.
p¦1+r_{TRY}\frac d{365}¦What your lira earned.¦Liranın kazandığı.
d¦Solve CIP for the dollar rate¦CIP'ten dolar faizini çek¦1+r_{USD}\tfrac d{360}=\frac SF\left(1+r_{TRY}\tfrac d{365}\right)
b¦Small differences of large numbers: keep four digits.¦Büyük sayıların küçük farkı: dört basamak tut.
h¦Spot over forward, times lira growth.¦Spot bölü forward, çarpı lira büyümesi.
v¦S=51.6;t=36,38,40;w=4,5,6;d=30,91;F:=round4(S×(1+t%×d/365)/(1+w%×d/360))
q¦Spot {S}, forward {F}, {d} days, TRY {t}%. Implied USD yield in %?¦Spot {S}, forward {F}, {d} gün, TRY %{t}. Örtük USD faizi yüzde kaç?
s¦Lira growth¦Lira büyümesi¦1 + t%×d/365¦a
s¦Minus the premium, per year¦Primi düş, yıllığa¦(S×a/F − 1)×360/d×100
e¦(S/F×(1+t%×d/365)−1)×360/d×100
u¦%
t¦3
@bas¦CIP basis¦CIP basis'i
f¦\text{basis}=r_{USD}^{market}-r_{USD}^{implied}
i¦If banks could borrow and lend without limits, both dollar rates would be equal. The gap shows who needs dollars. Market convention: direct rate minus swap rate, so a negative basis means dollars cost more through the swap.¦Bankalar sınırsız borç alıp verebilse iki dolar faizi eşit olurdu. Fark, kimin dolara ihtiyacı olduğunu gösterir. Piyasa yazımı: doğrudan faiz eksi swap faizi; negatif basis, swaptan doların daha pahalı olduğunu söyler.
p¦r^{implied}_{USD}¦The dollar rate hidden in the FX swap.¦FX swapın içindeki dolar faizi.
p¦r^{market}_{USD}¦The dollar rate on the open market.¦Açık piyasadaki dolar faizi.
d¦In lira terms¦Lira cinsinden¦r_{TRY}^{implied}-r_{TRY}^{market}
b¦Capital, credit lines and limits keep it from closing. It is not free money.¦Sermaye, kredi limiti ve kısıtlar kapanmasını engeller. Bedava para değildir.
h¦Direct dollar minus swap dollar. Negative: dollars are scarce.¦Doğrudan dolar eksi swap doları. Negatifse dolar kıttır.
v¦a=5.2,6.1,3.4,8;b=4,4.2
q¦The FX swap implies a dollar rate of {a}%, the market rate is {b}%. Basis in bp?¦FX swap %{a} dolar faizi veriyor, piyasa %{b}. Basis kaç bp?
s¦Direct minus implied, in bp¦Doğrudan eksi örtük, bp¦(b − a)×100
u¦bp
@ffw¦Yield between two forwards¦İki forward arasındaki faiz
f¦r_{12}\approx r_{USD}+\frac{F_2-F_1}{F_1}\cdot\frac{365}{d_2-d_1}
i¦Buy the near date and sell the far one: you hold dollars only in between. The two prices show the lira rate for exactly that stretch.¦Yakını al, uzağı sat: dolar yalnız arada sende durur. İki fiyat, tam o aralığın lira faizini gösterir.
p¦\frac{F_2-F_1}{F_1}¦Premium of the far one over the near one.¦Uzağın yakına göre primi.
p¦d_2-d_1¦The days between, not the days from today.¦Aradaki gün, bugünden sayılan gün değil.
d¦The near forward plays the part of spot¦Yakın forward, spotun yerini alır¦S\to F_1
b¦Same small error as the quick yield. It shows where the market expects rate cuts.¦Hızlı örtük faizle aynı küçük hata. Piyasanın faiz indirimini nerede beklediğini gösterir.
h¦Near price as spot.¦Yakın fiyatı spot say.
v¦a=53,54.15,55.6;g=2.2,2.5,2.8;d=30,61;u=4;b:=round3(a×(1+g%×d/30))
q¦Near forward {a}, far forward {b}, {d} days between, USD {u}%. Implied TRY yield between them in % ≈ ?¦Yakın forward {a}, uzak forward {b}, arada {d} gün, USD %{u}. Aradaki örtük TRY faizi yaklaşık yüzde kaç?
s¦Premium in %¦Prim, %¦100×(b − a)/a¦k
s¦Per year¦Yıllığa¦k×365/d¦y
s¦Plus the dollar rate¦Artı dolar faizi¦y + u
e¦(b/a×(1+u%×d/360)−1)×365/d×100
u¦%
t¦3
@ppd¦Points per day¦Günlük puan
f¦\frac{\text{points}}{\text{day}}\approx\frac{S\,(r_{TRY}-r_{USD})}{365}
i¦Every day costs a fixed handful of kuruş. Use it for odd dates and for "how much does a weekend cost".¦Her gün sabit birkaç kuruş eder. Ara vadelerde ve "hafta sonu kaça mal olur" sorusunda kullan.
p¦S\,(r_{TRY}-r_{USD})¦Points for a full year.¦Tam yılın puanı.
p¦365¦Spread over the days.¦Günlere bölünmüş.
d¦Between two known dates walk in a straight line¦Bilinen iki vade arasında düz çizgiyle yürü¦p=p_1+(p_2-p_1)\frac{d-d_1}{d_2-d_1}
b¦Good inside a few months. A central bank meeting puts a bend at its date.¦Birkaç ay içinde iyi. Merkez bankası toplantısı kendi tarihinde bir kırılma yapar.
h¦At 52 and a gap of 35 points: 5 kuruş a day.¦52'de ve 35 puan farkta: günde 5 kuruş.
v¦S=50,51.6,52;t=36,38,40;u=4;n=1,3,7
q¦Spot {S}, TRY {t}%, USD {u}%. How many TRY are {n} days worth?¦Spot {S}, TRY %{t}, USD %{u}. {n} gün kaç TL eder?
s¦Points of a year¦Bir yılın puanı¦S×(t% − u%)¦Y
s¦For these days¦Bu günler için¦Y×n/365
@odd¦Odd date between two tenors¦İki vade arasındaki ara tarih
f¦p=p_1+(p_2-p_1)\,\frac{d-d_1}{d_2-d_1}
i¦You know the points for one and two months and need 45 days. Walk the share of the way.¦Bir ve iki aylık puanı biliyorsun, 45 gün lazım. Yolun o kadarını yürü.
p¦p_2-p_1¦Points for the stretch between.¦Aradaki bölümün puanı.
p¦\frac{d-d_1}{d_2-d_1}¦How far along you are.¦Yolun neresinde olduğun.
d¦Weighted average by distance¦Uzaklıkla ağırlıklı ortalama¦a+w\,(b-a)
b¦Interpolate points, never outright forwards of different spots.¦Puanları ara değerle bul, farklı spotların forwardlarını asla.
h¦Share of the days, share of the points.¦Günün payı kadar puan.
v¦a=1.35,1.4;b=2.75,2.9;d=40,45,50,55;x:=30;y:=61
q¦{x} days: {a} TRY, {y} days: {b} TRY. Points for {d} days?¦{x} gün: {a} TL, {y} gün: {b} TL. {d} günün puanı?
s¦Share of the way¦Yolun payı¦(d − x)/(y − x)¦w
s¦Walk it¦O kadar yürü¦a + w×(b − a)
@sid¦Bid and offer of a forward¦Forwardın alışı ve satışı
f¦F_{ask}=S_{ask}\,\frac{1+r_{TRY}^{ask}T}{1+r_{USD}^{bid}T'}
i¦To make a forward sale to a client you buy spot at the offer, borrow lira at the offer and lend dollars at the bid. Every leg is the bad side for you.¦Müşteriye forward satmak için spotu satıştan alır, lirayı satıştan borçlanır, doları alıştan verirsin. Her bacakta kötü taraf senindir.
p¦S_{ask}¦You need the dollars today.¦Dolar bugün lazım.
p¦r_{TRY}^{ask}¦You borrow lira for them.¦Onun için lira borçlanırsın.
p¦r_{USD}^{bid}¦You put the dollars on deposit until delivery.¦Doları teslime kadar mevduata koyarsın.
d¦The bid is the mirror¦Alış, bunun aynasıdır¦F_{bid}=S_{bid}\,\frac{1+r^{bid}_{TRY}T}{1+r^{ask}_{USD}T'}
b¦Real desks trade points, where the spread is much smaller than the sum of these.¦Gerçek masalar puanla işlem yapar; oradaki makas bunların toplamından çok küçüktür.
h¦Seller of the forward: all offers in lira, bid in dollars.¦Forward satan: lirada hep satış, dolarda alış.
v¦A=51.62,52.02;t=37,39,41;u=3.8,4;d=30,91
q¦Spot offer {A}, TRY offer {t}%, USD bid {u}%, {d} days. Forward offer?¦Spot satış {A}, TRY satış %{t}, USD alış %{u}, {d} gün. Forward satış fiyatı?
s¦Lira cost¦Lira maliyeti¦1 + t%×d/365¦a
s¦Dollar income¦Dolar geliri¦1 + u%×d/360¦b
s¦Price¦Fiyat¦A×a/b
t¦1
@bev¦How far may the lira fall¦Lira ne kadar düşebilir
f¦\text{break-even}=F,\qquad\frac{F}{S}-1\approx(r_{TRY}-r_{USD})T
i¦Carry trade: hold lira, earn the gap. You lose only if USDTRY ends above the forward. The forward is not a forecast, it is your break-even.¦Carry işlemi: lirada kal, farkı kazan. Yalnız USDTRY forwardın üstünde biterse kaybedersin. Forward tahmin değil, başa baş noktandır.
p¦\frac FS-1¦The rise of USDTRY you can afford.¦USDTRY'de kaldırabileceğin yükseliş.
p¦(r_{TRY}-r_{USD})T¦The interest you collect meanwhile.¦Bu arada topladığın faiz.
d¦Result at the end, per dollar¦Sonda, dolar başına sonuç¦F-S_T
b¦Small gains often, large loss rarely. Size by the loss of a bad week, not by the yield.¦Sık küçük kazanç, seyrek büyük kayıp. Boyutu faize göre değil, kötü bir haftanın zararına göre seç.
h¦The forward is the line between win and loss.¦Forward, kazanç ile kaybın sınırıdır.
v¦N=1000000,5000000;F=52.98,54.15,55.59;x=52.2,53.4,57
q¦You sold {N} USD forward at {F}. At expiry spot is {x}. Result in TRY?¦{F}'ten {N} USD forward sattın. Vadede spot {x}. Sonuç kaç TL?
s¦Per dollar¦Dolar başına¦F − x¦k
s¦Times the amount¦Çarpı tutar¦N×k
@mtm¦Value of an old forward¦Eski forwardın değeri
f¦V=\frac{N\,(F_{now}-K)}{1+r_{TRY}\frac d{365}}
i¦Close it on paper with the forward of today. The difference is certain, but it is paid only at the end, so discount it with the lira rate.¦Kâğıt üstünde bugünün forwardıyla kapat. Fark kesindir ama sonda ödenir; bu yüzden lira faiziyle iskonto et.
p¦F_{now}-K¦Today's forward for the same date, minus your price (you are long dollars).¦Aynı tarihin bugünkü forwardı eksi senin fiyatın (dolar aldıysan).
p¦1+r_{TRY}\frac d{365}¦The money comes in d days, in lira.¦Para d gün sonra, lira olarak gelir.
d¦Buy at K, sell at F now¦K'den al, bugünkü F'den sat¦F_{now}-K\ \text{at expiry}
b¦Never use spot minus K: that forgets the points.¦Asla spot eksi K yapma: puanı unutur.
h¦Forward against forward, then discount.¦Forwarda karşı forward, sonra iskonto.
v¦N=1000000,2000000;K=53,53.5;F=54.15,54.6,52.8;t=36,38;d=30,63
q¦You bought {N} USD forward at {K}. The same date now trades at {F}, {d} days left, TRY {t}%. Value today in TRY?¦{K}'den {N} USD forward aldın. Aynı vade şimdi {F}, {d} gün kaldı, TRY %{t}. Bugünkü değeri kaç TL?
s¦Difference at expiry¦Vadedeki fark¦N×(F − K)¦k
s¦Lira growth¦Lira büyümesi¦1 + t%×d/365¦a
s¦Discount¦İskonto et¦k/a
@crx¦Cross rates¦Çapraz kur
f¦EURTRY=EURUSD\times USDTRY
i¦Write the pairs so that the middle currency cancels, like a fraction.¦Pariteleri, ortadaki para birimi kesirdeki gibi sadeleşecek şekilde yaz.
p¦EURUSD¦Dollars for one euro.¦Bir euro kaç dolar.
p¦USDTRY¦Lira for one dollar. The dollar cancels.¦Bir dolar kaç lira. Dolar sadeleşir.
d¦Units¦Birimler¦\frac{USD}{EUR}\times\frac{TRY}{USD}=\frac{TRY}{EUR}
b¦Exact at the same moment. For forwards multiply forwards, not spots. Bid times bid, offer times offer.¦Aynı anda tamdır. Forwardda spotları değil forwardları çarp. Alış çarpı alış, satış çarpı satış.
h¦The middle one cancels.¦Ortadaki sadeleşir.
v¦e1=1.05,1.1,1.15,1.2;u=50,51.6,53
q¦EURUSD {e1}, USDTRY {u}. EURTRY?¦EURUSD {e1}, USDTRY {u}. EURTRY?
s¦Dollar part first¦Önce dolar kısmı¦u¦a
s¦Plus the euro premium¦Artı euronun primi¦a + a×(e1 − 1)
@vbs¦Future against forward¦VİOP ile forward arasındaki baz
f¦\text{edge}\%=\left(r^{imp}_{future}-r^{imp}_{forward}\right)
i¦Compare the two prices as yields, not in kuruş. Different dates and different spots make raw differences meaningless.¦İki fiyatı kuruşla değil faizle karşılaştır. Farklı tarih ve farklı spot, ham farkı anlamsız yapar.
p¦r^{imp}_{future}¦Implied lira yield of the exchange price.¦Borsa fiyatının örtük lira faizi.
p¦r^{imp}_{forward}¦Implied lira yield of the bank price for the same date.¦Aynı tarihin banka fiyatının örtük lira faizi.
d¦In money¦Para olarak¦N\,S\,\Delta r\,\frac d{365}
b¦Take off fees, margin funding and the daily cash of the future. Check that both settle on the same rate.¦Komisyonu, teminatın fonlamasını ve future'ın günlük nakdini düş. İkisinin aynı kurdan uzlaştığını kontrol et.
h¦Yields can be compared, prices cannot.¦Faiz karşılaştırılır, fiyat karşılaştırılmaz.
v¦N=1000000,5000000;S=51.6;a=36.5,37.2,38;b=35.5,36;d=35,63,96
q¦Implied {a}% on the exchange, {b}% at the bank, {N} USD at {S}, {d} days. Gross gain in TRY?¦Borsada örtük %{a}, bankada %{b}, {S}'ten {N} USD, {d} gün. Brüt kazanç kaç TL?
s¦Lira amount¦Lira tutarı¦N×S¦L
s¦Yield gap¦Faiz farkı¦a − b¦k
s¦For the days¦Günler için¦L×k%×d/365
`;

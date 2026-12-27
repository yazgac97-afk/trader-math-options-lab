// Formula book 5: exotic options and structured products, expected value and edge.
export default String.raw`
#exo
@iop¦In plus out is plain¦In artı out, düz opsiyondur
f¦C_{in}+C_{out}=C
i¦A knock-in lives only after the barrier is touched, a knock-out only until then. One of them is always alive, so together they are the plain option.¦Knock-in yalnız bariyere dokununca başlar, knock-out dokunana kadar yaşar. Biri her zaman hayattadır; ikisi birlikte düz opsiyondur.
p¦C_{in}¦Pays only if the barrier was touched.¦Yalnız bariyere dokunulduysa öder.
p¦C_{out}¦Pays only if it was never touched.¦Yalnız hiç dokunulmadıysa öder.
d¦Two cases cover everything¦İki durum her şeyi kapsar¦1_{touch}+1_{no\,touch}=1
b¦Exact for the same strike, barrier and date, without a rebate.¦Aynı kullanım, bariyer ve vadede, iadesiz tamdır.
h¦In plus out is vanilla.¦In artı out, vanilla.
v¦C=5,8,10;o=1.5,3,4.2
q¦The plain call costs {C}, the knock-out {o}. The knock-in?¦Düz call {C}, knock-out {o}. Knock-in?
s¦Plain minus out¦Düz eksi out¦C − o
@ott¦One-touch¦One-touch
f¦V\approx2\,\times\,\text{digital}
i¦Pays a fixed amount if a level is touched at any time. Touching is about twice as likely as ending beyond.¦Bir seviyeye herhangi bir anda dokunulursa sabit öder. Dokunmak, ötede bitmekten yaklaşık iki kat olasıdır.
p¦2¦Every path that ends beyond has a mirror path that touched and came back.¦Ötede biten her yolun, dokunup dönen bir ayna yolu vardır.
p¦\text{digital}¦Chance to end beyond times the payout.¦Ötede bitme olasılığı çarpı ödeme.
d¦Reflection¦Yansıma¦P(\text{touch})=2P(S_T>B)
b¦Drift, skew and payment time move it. A double chance above 100% means the level is too close.¦Sürüklenme, skew ve ödeme zamanı oynatır. Sonuç %100'ü geçerse seviye çok yakındır.
h¦Touch is two digitals.¦Dokunma, iki dijital.
v¦Q=100,1000;p=8,15,20,30
q¦The digital that pays {Q} above a level is worth {p}% of the payout. The one-touch on this level ≈ ?¦Bir seviyenin üstünde {Q} ödeyen dijital, ödemenin %{p}'i ediyor. Bu seviyedeki one-touch ≈ ?
s¦Digital¦Dijital¦Q×p%¦d
s¦Twice¦İki katı¦2×d
@ntc¦Down-and-out by the mirror¦Aynayla down-and-out
f¦C_{do}\approx C(K)-\frac KB\,P\!\left(\frac{B^2}K\right)
i¦Below the barrier the option must be worthless. Sell a mirrored put that is worth exactly the same as the call when the price stands on the barrier.¦Bariyerde opsiyonun değeri sıfır olmalıdır. Fiyat tam bariyerdeyken call ile aynı eden ayna put'u sat.
p¦\frac{B^2}K¦The mirror strike: as far below the barrier as K is above, in percent.¦Ayna kullanım: K bariyerin ne kadar üstündeyse yüzde olarak o kadar altı.
p¦\frac KB¦How many mirrored puts.¦Kaç ayna put.
d¦Put-call symmetry on the barrier¦Bariyerde put-call simetrisi¦C(K)\big|_{S=B}=\frac KB\,P\!\left(\tfrac{B^2}K\right)\big|_{S=B}
b¦Zero carry, barrier below spot and strike, continuous watching, no skew.¦Taşıma sıfır, bariyer spotun ve kullanımın altında, sürekli izleme, skew yok.
h¦Buy the call, sell its mirror.¦Call'u al, aynasını sat.
v¦K=100,105;B=80,85,90;C=6,8;P=0.4,0.8,1.5;M:=round1(B^2/K)
q¦Call at {K}: {C}. Barrier {B}. The put at the mirror strike {M} costs {P}. Down-and-out call ≈ ?¦{K} call {C}. Bariyer {B}. Ayna kullanımdaki {M} put'u {P}. Down-and-out call ≈ ?
s¦Number of mirror puts¦Ayna put sayısı¦K/B¦k
s¦Call minus them¦Call eksi bunlar¦C − k×P
@bsh¦Barrier watched once a day¦Günde bir kere izlenen bariyer
f¦B'=B\,e^{\pm0.5826\,\sigma\sqrt{\Delta t}}
i¦If you only look once a day, some touches are missed. Pretend that the barrier is a bit farther away and use the continuous formula.¦Günde bir kere bakarsan bazı dokunuşlar kaçar. Bariyeri biraz daha uzakta say, sürekli formülü kullan.
p¦0.5826¦The average overshoot of a random walk, in steps.¦Rastgele yürüyüşün ortalama taşması, adım cinsinden.
p¦\sigma\sqrt{\Delta t}¦One step: the daily move.¦Bir adım: günlük hareket.
d¦Upper barrier: plus. Lower barrier: minus¦Üst bariyer: artı. Alt bariyer: eksi¦\Delta B\approx0.58\times\text{daily move}
b¦Very good unless the price is already next to the barrier.¦Fiyat bariyerin dibinde değilse çok iyidir.
h¦Move the barrier by 0.58 of a day.¦Bariyeri günlük hareketin 0.58'i kadar kaydır.
v¦B=110,120,130;v=16,24,32,48
q¦Up barrier {B}, IV {v}%, checked once a day. Which continuous barrier should you use?¦Üst bariyer {B}, IV %{v}, günde bir kontrol. Hangi sürekli bariyeri kullanmalı?
s¦Daily move in %¦Günlük hareket, %¦v/16¦d
s¦0.58 of it up¦0.58'i kadar yukarı¦B×(1 + 0.58×d/100)
e¦B×e^(0.5826×v%/√(252))
@asi¦Asian option¦Asya opsiyonu
f¦\sigma_{avg}=\frac{\sigma}{\sqrt3}
i¦The payoff uses the average price. An average moves less, because early days are already fixed when late ones move. That leaves 58% of the volatility.¦Ödeme ortalama fiyata bakar. Ortalama daha az oynar; geç günler oynarken erken günler sabitlenmiştir. Oynaklığın %58'i kalır.
p¦\frac1{\sqrt3}¦The variance of an average over time is a third.¦Süre boyunca ortalamanın varyansı üçte birdir.
p¦\sigma¦Volatility of the price itself.¦Fiyatın kendi oynaklığı.
d¦Average the shared variance min(s,t)¦Ortak varyans min(s,t)'nin ortalaması¦\int_0^1\!\!\int_0^1\min(s,t)\,ds\,dt=\tfrac13
b¦Averaging over the whole life. If only the last days are averaged, take two thirds of those days off the time.¦Bütün ömür boyunca ortalama için. Yalnız son günler ortalanıyorsa o günlerin üçte ikisini süreden düş.
h¦Asian: divide the vol by 1.73.¦Asya: volu 1.73'e böl.
v¦S=100;v=20,30,40;n=91,182,365
q¦ATM Asian option on {S}, IV {v}%, {n} days, averaged every day. Price ≈ ?¦{S} üstüne ATM Asya opsiyonu, IV %{v}, {n} gün, her gün ortalama. Fiyat ≈ ?
s¦Vol of the average¦Ortalamanın volu¦v/1.73¦w
s¦0.4 rule with it¦Bununla 0.4 kuralı¦0.4×S×w%×√(n/365)
@lbk¦Lookback¦Lookback
f¦V_{lookback}\approx2\,V_{ATM}
i¦You buy at the lowest price of the whole period. That dream costs about two ATM options.¦Bütün dönemin en düşük fiyatından alırsın. Bu hayal yaklaşık iki ATM opsiyona mal olur.
p¦2¦The average distance to the lowest point is 0.8 of a move: twice 0.4.¦En düşük noktaya ortalama uzaklık hareketin 0.8'idir: 0.4'ün iki katı.
p¦V_{ATM}¦The plain option with the same date.¦Aynı vadenin düz opsiyonu.
d¦The maximum of a random walk by reflection¦Yansımayla rastgele yürüyüşün en yükseği¦E[\max W]=E|W_T|=0.8\sqrt T
b¦Daily watching makes it cheaper; in the lognormal model it is slightly above two.¦Günlük izleme ucuzlatır; lognormal modelde ikinin biraz üstündedir.
h¦Perfect hindsight costs two.¦Kusursuz geri bakış iki opsiyon eder.
v¦S=100,200;v=20,30,40;n=30,91,182
q¦Lookback on {S}, IV {v}%, {n} days. Price ≈ ?¦{S} üstüne lookback, IV %{v}, {n} gün. Fiyat ≈ ?
s¦Move to expiry¦Vadeye kadar hareket¦S×v%×√(n/365)¦A
s¦One ATM option¦Bir ATM opsiyon¦0.4×A¦C
s¦Two of them¦İki tanesi¦2×C
@fst¦Forward start option¦İleri başlangıçlı opsiyon
f¦V=0.4\,S\,\sigma_{12}\sqrt{T_2-T_1}
i¦The strike is set later at the price of that day. Until then the level of the price does not matter, only the volatility after the start.¦Kullanım, ileride o günkü fiyattan belirlenir. O güne kadar fiyat düzeyi önemsizdir; yalnız başlangıçtan sonraki oynaklık önemlidir.
p¦\sigma_{12}¦Forward volatility between the two dates.¦İki tarih arasındaki forward oynaklık.
p¦T_2-T_1¦Only the time when the option is really alive.¦Yalnız opsiyonun gerçekten yaşadığı süre.
d¦The price scales with S¦Fiyat S ile ölçeklenir¦V_{T_1}=S_{T_1}\times\text{const}
b¦No gamma before the start, but full risk to forward volatility.¦Başlangıçtan önce gamma yoktur ama forward oynaklık riski tamdır.
h¦Count only the living time.¦Yalnız yaşadığı süreyi say.
v¦S=100;v=20,30,40;a=91,182;b=273,365
q¦ATM option on {S} that starts in {a} days and ends in {b} days, forward vol {v}%. Price ≈ ?¦{S} üstüne, {a} gün sonra başlayıp {b}. günde biten ATM opsiyon, forward vol %{v}. Fiyat ≈ ?
s¦Living time¦Yaşadığı süre¦(b − a)/365¦T
s¦0.4 rule¦0.4 kuralı¦0.4×S×v%×√(T)
@cho¦Chooser¦Seçim opsiyonu (chooser)
f¦V=C(K,T_2)+P(K,T_1)
i¦Later you decide whether it is a call or a put. By parity that is a call to the end plus a put to the decision day.¦Call mu put mu olacağına sonra karar verirsin. Pariteye göre bu, sona kadar bir call artı karar gününe kadar bir put'tur.
p¦C(K,T_2)¦A call for the full time.¦Tüm süre için bir call.
p¦P(K,T_1)¦The right to turn it into a put, alive only until the choice.¦Onu put'a çevirme hakkı; yalnız seçime kadar yaşar.
d¦Value on the decision day¦Karar günündeki değer¦\max(C,P)=C+\max(K-S,0)
b¦Zero carry. With interest, shift the strike of the put by the discount.¦Taşıma sıfırken. Faiz varsa put'un kullanımını iskontoyla kaydır.
h¦Long call, short-lived put.¦Uzun call, kısa ömürlü put.
v¦S=100;v=20,30,40;a=30,91;b=182,365
q¦ATM chooser on {S}, IV {v}%: choose after {a} days, ends after {b} days. Price ≈ ?¦{S} üstüne ATM chooser, IV %{v}: {a} gün sonra seç, {b} günde bitsin. Fiyat ≈ ?
s¦Call to the end¦Sona kadar call¦0.4×S×v%×√(b/365)¦C
s¦Put to the choice¦Seçime kadar put¦0.4×S×v%×√(a/365)¦P
s¦Together¦Toplam¦C + P
@exh¦Exchange option (Margrabe)¦Takas opsiyonu (Margrabe)
f¦V\approx0.4\,S\sqrt T\,\sqrt{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}
i¦The right to swap one asset for another. Only the volatility of their ratio counts; interest drops out.¦Bir varlığı diğeriyle değiştirme hakkı. Yalnız oranlarının oynaklığı önemlidir; faiz kaybolur.
p¦\sqrt{\sigma_1^2+\sigma_2^2-2\rho\sigma_1\sigma_2}¦Volatility of the spread between the two.¦İkisi arasındaki farkın oynaklığı.
p¦0.4¦The usual ATM factor, when both are worth the same today.¦Bugün ikisi aynı değerdeyken bildik ATM çarpanı.
d¦Measure one asset in units of the other¦Bir varlığı öbürüyle ölç¦\frac{S_1}{S_2}\ \text{is a fair game}
b¦High correlation makes it cheap. Exact with Margrabe's formula.¦Yüksek korelasyon ucuzlatır. Margrabe formülüyle tamdır.
h¦Vol of the ratio, then 0.4.¦Oranın volu, sonra 0.4.
v¦a=30,40;b=30,40;r=0,50,80;n=91,182,365
q¦Two assets at 100 with vols {a}% and {b}%, correlation {r}%. The right to swap them in {n} days ≈ ?¦100'lük iki varlık, vol %{a} ve %{b}, korelasyon %{r}. {n} gün sonra değiştirme hakkı ≈ ?
s¦Variance of the ratio¦Oranın varyansı¦a^2 + b^2 − 2×r%×a×b¦q
s¦Its volatility¦Oynaklığı¦√(q)¦w
s¦0.4 rule¦0.4 kuralı¦0.4×w×√(n/365)
@bsk¦Basket option¦Sepet opsiyonu
f¦\sigma_B=\sigma\sqrt{\frac1n+\left(1-\frac1n\right)\rho}
i¦An option on an average of stocks. Part of the moves cancel, so the basket is calmer than its members.¦Hisse ortalaması üstüne opsiyon. Hareketlerin bir kısmı birbirini götürür; sepet üyelerinden sakindir.
p¦\frac1n¦Own risk, shared by n names.¦Kendine özgü risk, n isme bölünmüş.
p¦\rho¦The part that does not cancel.¦Götürülmeyen kısım.
d¦Then use the 0.4 rule¦Sonra 0.4 kuralı¦V\approx0.4\,S\,\sigma_B\sqrt T
b¦Equal weights, equal vols, average correlation. In a crash correlation jumps up.¦Eşit ağırlık, eşit vol, ortalama korelasyon. Çöküşte korelasyon yukarı sıçrar.
h¦Basket vol: root of the correlation, almost.¦Sepet volu: neredeyse korelasyonun kökü.
v¦s=30,40;n=2,5,10;r=30,50,60
q¦{n} stocks, {s}% vol each, average correlation {r}%. Vol of the basket in %?¦{n} hisse, her biri %{s} vol, ortalama korelasyon %{r}. Sepetin volu yüzde kaç?
s¦Own part¦Kendi kısmı¦1/n¦a
s¦Shared part¦Ortak kısım¦(1 − a)×r%¦b
s¦Root times vol¦Kök çarpı vol¦s×√(a + b)
u¦%
@wof¦Worst-of¦Worst-of
f¦E[\min]\approx-0.56\,\sigma\sqrt T\,\sqrt{1-\rho}\quad(n=2)
i¦The payoff looks at the weakest stock. Even when each one is fair on average, the worst of them is below zero.¦Ödeme en zayıf hisseye bakar. Her biri ortalamada adil olsa bile, en kötüsü sıfırın altındadır.
p¦0.56¦1/√π: the average distance of the smaller of two normal values.¦1/√π: iki normal değerden küçüğünün ortalama uzaklığı.
p¦\sqrt{1-\rho}¦If they move together there is no worst one.¦Birlikte oynarlarsa en kötü diye bir şey kalmaz.
d¦min(X,Y) is the mean less half the gap¦min(X,Y), ortalama eksi farkın yarısıdır¦\min=\frac{X+Y}2-\frac{|X-Y|}2
b¦Two assets with equal vols. For three use 0.85, for five 1.16 instead of 0.56.¦Eşit vollü iki varlık için. Üç varlıkta 0.56 yerine 0.85, beşte 1.16.
h¦The seller of a worst-of put wants the stocks to move together.¦Worst-of put satan, hisselerin birlikte oynamasını ister.
v¦s=20,30,40;r=0,36,50,75;T=1,0.25
q¦Two stocks, vol {s}%, correlation {r}%, {T} years. Average return of the worse one in % ≈ ?¦İki hisse, vol %{s}, korelasyon %{r}, {T} yıl. Kötü olanın ortalama getirisi yaklaşık yüzde kaç?
s¦Usual move¦Olağan hareket¦s×√(T)¦k
s¦Part that is not shared¦Paylaşılmayan kısım¦√(1 − r%)¦w
s¦Times 0.56, down¦0.56 ile çarp, aşağı¦−0.56×k×w
u¦%
@qto¦Quanto forward¦Quanto forward
f¦F_q\approx F\,(1-\rho\,\sigma_S\sigma_{FX}\,T)
i¦The return of a foreign asset paid in your money at a fixed rate. The hedge has a cost that depends on correlation.¦Yabancı varlığın getirisi, sabit kurdan senin paranla ödenir. Hedge'in korelasyona bağlı bir maliyeti vardır.
p¦\rho\,\sigma_S\sigma_{FX}¦What the hedge loses per year when both move together.¦İkisi birlikte oynarken hedge'in yılda kaybettiği.
p¦F¦The normal forward in the asset's own currency.¦Varlığın kendi parasındaki normal forward.
d¦Product of the two moves¦İki hareketin çarpımı¦dS\,dX=\rho\,\sigma_S\sigma_{FX}\,dt
b¦Sign for a currency quoted as "your money per unit of the asset's money".¦İşaret, "varlığın parasının bir birimi kaç senin paran" kotasyonu içindir.
h¦Forward, minus rho vol vol.¦Forward, eksi ro vol vol.
v¦F=100,200;r=30,50,−40;s=30,40;f=15,20;T=1,0.5
q¦Forward {F}, asset vol {s}%, currency vol {f}%, correlation {r}%, {T} years. Quanto forward?¦Forward {F}, varlık volu %{s}, kur volu %{f}, korelasyon %{r}, {T} yıl. Quanto forward?
s¦Yearly shift, in %¦Yıllık kayma, %¦r%×s×f/100¦k
s¦Over the time¦Süre boyunca¦F×(1 − k%×T)
@pcn¦Capital protected note¦Ana para korumalı ürün
f¦\text{participation}=\frac{100-\text{zero}-\text{fee}}{\text{ATM call}}
i¦Put enough in a zero bond to get 100 back. What is left buys calls. High rates make a big budget.¦100'ü geri almaya yetecek kadarını kuponsuz tahvile koy. Kalanla call al. Yüksek faiz büyük bütçe demektir.
p¦100-\text{zero}¦The interest you give up: the budget for options.¦Vazgeçtiğin faiz: opsiyon bütçesi.
p¦\text{fee}¦What the seller keeps. It comes straight out of the budget.¦Satıcının aldığı. Doğrudan bütçeden çıkar.
p¦\text{ATM call}¦Price of one full participation.¦Tam katılımın fiyatı.
d¦All pieces add up to 100¦Parçaların toplamı 100¦\text{zero}+\text{calls}+\text{fee}=100
b¦Exact. "Protected" is only as good as the issuer.¦Tamdır. "Koruma", ihraççı kadar sağlamdır.
h¦Interest buys the options.¦Opsiyonu faiz alır.
v¦r=20,30,36;n=182,365;C=10,12,16;f=0,1,2
q¦Simple rate {r}%, {n} days, ATM call {C}, fee {f}. Participation in %?¦Basit faiz %{r}, {n} gün, ATM call {C}, ücret {f}. Katılım oranı yüzde kaç?
s¦Zero bond¦Kuponsuz tahvil¦100/(1 + r%×n/365)¦Z
s¦Budget¦Bütçe¦100 − Z − f¦b
s¦Over the call¦Call'a böl¦100×b/C
u¦%
@rvc¦Reverse convertible¦Ters dönüştürülebilir (reverse convertible)
f¦\text{coupon}\approx r+\frac{\text{put}}{T}
i¦You sell a put to the bank and lend it money. The coupon is interest plus the premium of your put.¦Bankaya put satar ve borç verirsin. Kupon, faiz artı sattığın put'un primidir.
p¦r¦Interest on your money.¦Paranın faizi.
p¦\frac{\text{put}}T¦The premium, spread to a year (paid at the end: with interest).¦Prim, yıla yayılmış (sonda ödenir: faiziyle).
d¦Bond minus put¦Tahvil eksi put¦\text{note}=\text{zero}+\text{coupon}-P(K)
b¦Quick form ignores interest on the premium. If the stock falls below K you get the loss.¦Hızlı hali primin faizini dışarıda bırakır. Hisse K altına inerse zarar senindir.
h¦A high coupon is a sold put.¦Yüksek kupon, satılmış put'tur.
v¦r=30,36,40;P=3,5,8;n=91,182
q¦Rate {r}%, the sold put is worth {P}% of the capital, {n} days. Fair coupon per year in % (without interest on the premium)?¦Faiz %{r}, satılan put ana paranın %{P}'i, {n} gün. Adil yıllık kupon yüzde kaç (primin faizi hariç)?
s¦Premium per year¦Primin yıllığı¦P×365/n¦k
s¦Plus interest¦Artı faiz¦r + k
u¦%
@dcd¦Dual currency deposit (DCI)¦Çift para birimli mevduat (DCI)
f¦\text{yield}\approx r+\text{premium}\times\frac{365}{n}
i¦A deposit that may come back in the other currency. You sold an FX option; the extra yield is its premium.¦Öbür para biriminde geri dönebilen mevduat. Bir döviz opsiyonu sattın; fazla getiri onun primidir.
p¦r¦Normal deposit rate.¦Normal mevduat faizi.
p¦\text{premium}¦Option premium in % of the deposit. ATM: 0.4 σ√T.¦Opsiyon primi, mevduatın yüzdesi. ATM: 0.4 σ√T.
d¦Same as the reverse convertible, on a currency¦Ters dönüştürülebilirin kur üstündeki hali¦\text{deposit}-\text{FX option}
b¦You are paid back in the weaker currency. The bank keeps part of the premium.¦Geri ödeme zayıf para biriminde olur. Banka primin bir kısmını alır.
h¦Extra yield is a sold currency option.¦Fazla getiri, satılmış döviz opsiyonudur.
v¦r=3,4,30;v=8,12,16;n=30,46,91
q¦Deposit rate {r}%, FX vol {v}%, {n} days, strike at the forward. Fair yield per year in % ≈ ?¦Mevduat faizi %{r}, kur volu %{v}, {n} gün, kullanım forwardda. Adil yıllık getiri yaklaşık yüzde kaç?
s¦Premium in %¦Prim, %¦0.4×v×√(n/365)¦p
s¦Per year, plus interest¦Yıllığa, artı faiz¦r + p×365/n
u¦%
@dsc¦Discount certificate¦İskontolu sertifika
f¦\text{price}=S-C(K)
i¦You own the stock and sold a call at K. You pay less today, and never get more than K.¦Hisseye sahipsin ve K kullanımlı call sattın. Bugün az ödersin, K'den fazlasını almazsın.
p¦C(K)¦The premium is your discount.¦Prim, senin indirimindir.
p¦K¦The highest payment.¦En yüksek ödeme.
d¦Covered call at expiry¦Vadede korumalı call¦\min(S_T,K)
b¦Same as a bond minus a put (parity). Dividends usually stay with the bank.¦Tahvil eksi put ile aynıdır (parite). Temettü genelde bankada kalır.
h¦Stock minus call.¦Hisse eksi call.
v¦S=100,50;c=4,6,8;m=105,110,120;n=91,182;C:=S×c%;K:=S×m%
q¦Stock {S}, the call at {K} is worth {C}, {n} days. Highest return per year in % (simple)?¦Hisse {S}, {K} call {C}, {n} gün. En yüksek yıllık getiri yüzde kaç (basit)?
s¦You pay¦Ödediğin¦S − C¦p
s¦Best return¦En iyi getiri¦100×(K − p)/p¦g
s¦Per year¦Yıllığa¦g×365/n
u¦%
@bon¦Bonus certificate¦Bonus sertifika
f¦\text{price}=S+P_{do}(K,B)
i¦The stock plus a put that dies when the barrier is touched. Calm markets pay at least the bonus level.¦Hisse artı bariyere dokununca ölen bir put. Sakin piyasa en az bonus düzeyini öder.
p¦P_{do}¦Down-and-out put: cheap, because it dies when you need it most.¦Down-and-out put: ucuzdur, çünkü en çok gerektiğinde ölür.
p¦S¦Stock, usually without its dividends. These pay for the put.¦Hisse, genelde temettüsüz. Put'un parasını temettü öder.
d¦Without a touch¦Dokunma yoksa¦\max(S_T,K)
b¦The chance to be hurt is the chance to touch: about twice the chance to end below.¦Zarar görme olasılığı dokunma olasılığıdır: altta bitmenin yaklaşık iki katı.
h¦Stock plus a put that can die.¦Hisse artı ölebilen put.
v¦p=5,10,15,20
q¦The chance to end below the barrier is {p}%. Chance in % that the bonus is lost?¦Bariyerin altında bitme olasılığı %{p}. Bonusun kaybolma olasılığı yüzde kaç?
s¦Touch is twice¦Dokunma iki kattır¦2×p
u¦%
@aut¦Autocall¦Autocall
f¦P(\text{alive after }n)\approx\frac{0.56}{\sqrt n}
i¦Every year (or quarter) the note looks at the stock. Above the start level it pays and ends. Otherwise it goes on, and at the end you may take the loss of a put.¦Ürün her dönem hisseye bakar. Başlangıcın üstündeyse öder ve biter. Değilse sürer; sonda bir put'un zararını üstlenebilirsin.
p¦0.56¦One over the root of π: the constant of the fair walk.¦1 bölü π'nin kökü: adil yürüyüşün sabiti.
p¦\sqrt n¦Survival fades slowly, with the root of the number of dates.¦Hayatta kalma yavaş söner, tarih sayısının köküyle.
d¦For a fair walk the chance never to be above at n dates¦Adil yürüyüşte n tarihte hiç üstte olmama şansı¦\tfrac12,\ \tfrac38,\ \tfrac5{16},\ \tfrac{35}{128}
b¦No drift, equal steps. Falling markets make the note long just when you want out.¦Sürüklenme yok, eşit adımlar. Düşen piyasa, tam çıkmak istediğinde ürünü uzatır.
h¦Half, then three eighths left.¦Yarısı gider, sonra sekizde üç kalır.
v¦n=1,2,3,4
q¦Yearly autocall, trigger at the start level, no drift. Chance in % that it is still alive after {n} dates?¦Yıllık autocall, tetik başlangıç düzeyinde, sürüklenme yok. {n} tarihten sonra hâlâ yaşıyor olma şansı yüzde kaç?
s¦Rough: 0.56 over the root of n¦Kaba: 0.56 bölü n'nin kökü¦56/√(n)
e¦100×alive(n)
u¦%
t¦14
@rac¦Range accrual¦Range accrual
f¦\text{coupon}=\text{rate}\times\frac{\text{days inside}}{\text{all days}}
i¦Interest is earned only on days when the price is inside a range. Each day is a pair of digital options.¦Faiz yalnız fiyat aralığın içindeyken kazanılır. Her gün iki dijital opsiyondur.
p¦\text{days inside}¦Expected: add up the daily chances to be inside.¦Beklenen: günlük içeride olma şanslarını topla.
p¦\text{rate}¦Higher than the market, to pay you for the days outside.¦Dışarıdaki günlerin karşılığı olarak piyasadan yüksek.
d¦One day¦Bir gün¦N(z_{up})-N(z_{down})
b¦You are short volatility: the wider the market swings, the less you earn.¦Oynaklık satmış durumdasın: piyasa ne kadar sallanırsa o kadar az kazanırsın.
h¦Paid by the day inside.¦İçerideki gün kadar öder.
v¦R=45,50,60;p=60,70,80;m=36,38,40
q¦The note pays {R}% on days inside, the chance to be inside is {p}% on average, the market rate is {m}%. Edge for you in points?¦Ürün içerideki günlerde %{R} ödüyor, içeride olma şansı ortalama %{p}, piyasa faizi %{m}. Senin edge'in kaç puan?
s¦Expected coupon¦Beklenen kupon¦R×p%¦k
s¦Against the market¦Piyasaya karşı¦k − m
@acu¦Accumulator¦Accumulator
f¦\text{per day}:\ \text{call}_{uo}-2\,\text{put}_{uo}
i¦You buy a little every day below the market price, but twice as much when the price is under the strike. It stops when things go well.¦Her gün piyasanın altından biraz alırsın; fiyat kullanımın altındaysa iki katını. İşler iyi gidince biter.
p¦\text{call}_{uo}¦The cheap purchases that end at the upper barrier.¦Üst bariyerde sona eren ucuz alımlar.
p¦2\,\text{put}_{uo}¦The double duty to buy when it falls.¦Düşerken iki kat alma zorunluluğu.
d¦Largest size you may have to buy¦Almak zorunda kalabileceğin en büyük miktar¦2\times\text{daily size}\times\text{days}
b¦Gains are cut off, losses are doubled and last to the end. Know the worst size before you trade.¦Kazanç kesilir, zarar iki katıdır ve sona kadar sürer. İşlemden önce en kötü miktarı bil.
h¦Stops when you win, doubles when you lose.¦Kazanırken biter, kaybederken ikiye katlar.
v¦q=1000,5000;n=100,250;K=90,95;S=60,70,80
q¦{q} shares a day at {K} (double below), {n} days. The price stays at {S} from day one. Loss?¦Günde {q} hisse, {K}'den (altında iki katı), {n} gün. Fiyat ilk günden {S}'te kalıyor. Zarar?
s¦Shares bought¦Alınan hisse¦2×q×n¦N
s¦Loss per share¦Hisse başına zarar¦K − S¦d
s¦Total¦Toplam¦N×d
@clq¦Cliquet¦Cliquet
f¦V\approx\sum_i0.4\,\sigma_i\sqrt{\Delta t}\quad(\text{no caps})
i¦A row of forward start options: every period the strike is set anew and gains are locked in.¦İleri başlangıçlı opsiyon dizisi: her dönem kullanım yenilenir, kazanç kilitlenir.
p¦\sigma_i¦Forward volatility of each period.¦Her dönemin forward oynaklığı.
p¦\sqrt{\Delta t}¦Short periods, many of them: the sum grows with their number's root.¦Kısa ve çok sayıda dönem: toplam, sayının kökü kadar büyür.
d¦n periods against one long option¦n dönem, tek uzun opsiyona karşı¦n\sqrt{\tfrac Tn}=\sqrt{n\,T}
b¦Local caps and floors turn it into call spreads: then skew decides the price.¦Yerel tavan ve taban onu call spreadlere çevirir: o zaman fiyatı skew belirler.
h¦Reset, lock in, repeat.¦Yenile, kilitle, tekrarla.
v¦v=20,30,40;n=4,12;T:=1
q¦One-year cliquet with {n} periods, forward vol {v}%, no caps. Value in % ≈ ?¦{n} dönemli bir yıllık cliquet, forward vol %{v}, tavansız. Değeri yaklaşık yüzde kaç?
s¦One period¦Bir dönem¦0.4×v×√(1/n)¦k
s¦All periods¦Bütün dönemler¦n×k
u¦%
@cln¦Credit-linked note (CLN)¦Krediye bağlı tahvil (CLN)
f¦\text{coupon}\approx r+s_{CDS}+(\text{issuer funding})
i¦You lend to a bank and sell protection on a third name. If that name defaults, you get only its recovery.¦Bankaya borç verir ve üçüncü bir isme koruma satarsın. O isim temerrüde düşerse yalnız geri kazanımı alırsın.
p¦s_{CDS}¦The premium for the protection you sold.¦Sattığın korumanın primi.
p¦r¦Interest on the cash you gave.¦Verdiğin nakdin faizi.
d¦Deposit plus sold CDS¦Mevduat artı satılmış CDS¦\text{note}=\text{cash}+\text{sold protection}
b¦Two risks at once: the bank and the reference name.¦Aynı anda iki risk: banka ve referans isim.
h¦Cash plus a sold CDS.¦Nakit artı satılmış CDS.
v¦r=4,5;s=250,300,450;f=0.2,0.5;F=0.3,0.6
q¦Riskless rate {r}%, CDS {s} bp, bank funding +{f} points, fee {F} points a year. Coupon in %?¦Risksiz faiz %{r}, CDS {s} bp, banka fonlaması +{f} puan, yıllık ücret {F} puan. Kupon yüzde kaç?
s¦Rate plus spreads¦Faiz artı spreadler¦r + s/100 + f¦k
s¦Less the fee¦Ücreti düş¦k − F
u¦%
@dsp¦Dispersion and implied correlation¦Dispersiyon ve örtük korelasyon
f¦\rho_{imp}\approx\left(\frac{\sigma_{index}}{\bar\sigma_{stocks}}\right)^2
i¦An index is calmer than its stocks because they do not move together. Compare the two volatilities and you see the correlation that is priced.¦Endeks, hisseleri birlikte oynamadığı için onlardan sakindir. İki oynaklığı karşılaştırınca fiyatlanan korelasyonu görürsün.
p¦\sigma_{index}¦Implied vol of the index.¦Endeksin örtük volu.
p¦\bar\sigma_{stocks}¦Weighted average implied vol of the members.¦Üyelerin ağırlıklı ortalama örtük volu.
d¦Many names: only the shared part stays¦Çok isimde yalnız ortak kısım kalır¦\sigma_{index}\approx\bar\sigma\sqrt\rho
b¦Good for an index with many names. Selling index vol and buying stock vol is selling correlation.¦Çok isimli endekste iyidir. Endeks volu satıp hisse volu almak, korelasyon satmaktır.
h¦Vol ratio, squared.¦Vol oranının karesi.
v¦a=18,21,24,28;b=30,35,40
q¦Index vol {a}%, average stock vol {b}%. Implied correlation in %?¦Endeks volu %{a}, ortalama hisse volu %{b}. Örtük korelasyon yüzde kaç?
s¦Ratio¦Oran¦a/b¦k
s¦Squared, in %¦Karesi, %¦100×k^2
u¦%
@amc¦American option: the early right¦Amerikan opsiyonu: erken hak
f¦\text{exercise a put when}\quad rK\,T_{left}>\text{call}(K)
i¦Exercising a put early gives you the strike now, and interest on it. You give up the insurance that is left, which is the call on the same strike.¦Put'u erken kullanmak, kullanım fiyatını şimdi ve faiziyle verir. Vazgeçtiğin şey kalan sigortadır, yani aynı kullanımdaki call.
p¦rK\,T_{left}¦The interest you win.¦Kazandığın faiz.
p¦\text{call}(K)¦The value of still being able to change your mind.¦Fikir değiştirebilmenin değeri.
d¦Parity: what the put has beyond K − S¦Parite: put'un K − S ötesindeki kısmı¦P-(K-S)=C-K(1-D)
b¦A guide to "hold or exercise". Calls without dividends are never exercised early.¦"Tut mu kullan mı" için rehberdir. Temettüsüz call erken kullanılmaz.
h¦Interest against insurance.¦Faize karşı sigorta.
v¦K=100,50;r=30,36,40;n=30,46;c=0.4,1,2
q¦Put with strike {K}, rate {r}%, {n} days left. The call on the same strike is worth {c}. Gain from exercising now (minus: keep it)?¦{K} kullanımlı put, faiz %{r}, {n} gün kaldı. Aynı kullanımdaki call {c}. Şimdi kullanmanın kazancı (eksi: tut)?
s¦Interest you win¦Kazandığın faiz¦K×r%×n/365¦i1
s¦Minus the insurance¦Eksi sigorta¦i1 − c
#edg
@evv¦Expected value¦Beklenen değer
f¦EV=\sum p_i\,x_i
i¦Multiply each result with its chance and add. It is the average per trade if you could repeat it many times.¦Her sonucu olasılığıyla çarp, topla. İşlemi çok kere tekrarlayabilsen, işlem başına ortalama budur.
p¦p_i¦The chance. All of them add up to 1.¦Olasılık. Hepsinin toplamı 1.
p¦x_i¦The result after costs, with its sign.¦Masraf sonrası sonuç, işaretiyle.
d¦With two results¦İki sonuçla¦EV=p\,W-(1-p)\,L
b¦Exact. A good EV can still ruin you if the size is too large.¦Tamdır. İyi bir EV bile, boyut çok büyükse seni batırabilir.
h¦Chance times result, added up.¦Olasılık çarpı sonuç, topla.
v¦p=30,40,55,60;W=100,150,300;L=100,80,120
q¦You win {W} with {p}% and lose {L} otherwise. EV per trade?¦%{p} ile {W} kazanıyor, yoksa {L} kaybediyorsun. İşlem başına EV?
s¦Win part¦Kazanç kısmı¦p%×W¦a
s¦Loss part¦Kayıp kısmı¦(1 − p%)×L¦b
s¦Difference¦Fark¦a − b
@bep¦Break-even chance¦Başa baş olasılığı
f¦p^*=\frac{L}{W+L}=\frac1{1+R},\quad R=\frac WL
i¦How often must you be right so that you do not lose? Risk over risk plus reward.¦Kaybetmemek için ne sıklıkla haklı olmalısın? Risk bölü risk artı ödül.
p¦L¦What you risk.¦Riske attığın.
p¦W+L¦Everything on the table.¦Masadaki her şey.
d¦Set EV to zero¦EV'yi sıfıra eşitle¦p\,W=(1-p)\,L
b¦Exact. Put costs into both W and L.¦Tamdır. Masrafı hem W'ye hem L'ye koy.
h¦Risk over the whole.¦Risk bölü bütün.
v¦L=1,2,50,100;R=1,1.5,2,3,5;W:=L×R
q¦You risk {L} to win {W}. How often must you be right, in %?¦{W} kazanmak için {L} riske atıyorsun. Yüzde kaç haklı olmalısın?
s¦All on the table¦Masadaki toplam¦W + L¦k
s¦Risk over it¦Risk bölü bu¦100×L/k
u¦%
@edf¦Edge against a price¦Fiyata karşı edge
f¦\text{edge}=\text{fair}-\text{price}
i¦Compute your own fair value first, then look at the market. The gap minus costs is what you are paid for being right.¦Önce kendi adil değerini hesapla, sonra piyasaya bak. Fark eksi masraf, haklı olmanın karşılığıdır.
p¦\text{fair}¦Your EV of the payoff, from chances you can defend.¦Ödemenin EV'si; savunabileceğin olasılıklarla.
p¦\text{price}¦What you really pay: the offer when you buy, the bid when you sell.¦Gerçekten ödediğin: alırken satış, satarken alış fiyatı.
d¦For a yes or no contract¦Evet hayır sözleşmesinde¦\text{fair}=100\times p
b¦Ask why somebody gives it to you. If you cannot answer, your chance is probably wrong.¦Bunu sana neden verdiklerini sor. Cevabın yoksa olasılığın büyük ihtimalle yanlıştır.
h¦Fair first, price second.¦Önce adil değer, sonra fiyat.
v¦p=30,45,60,72;c=1,2;d=3,5,8;A:=p−d
q¦You think {p}%. A contract that pays 100 is offered at {A}, costs are {c}. Edge in % of what you pay?¦Sence olasılık %{p}. 100 ödeyen sözleşme {A}'den satılıyor, masraf {c}. Ödediğine göre edge yüzde kaç?
s¦All-in price¦Toplam maliyet¦A + c¦k
s¦Edge over it¦Edge bölü bu¦100×(p − k)/k
u¦%
@kel¦Kelly: the best size¦Kelly: en iyi boyut
f¦f^*=\frac{\text{edge}}{\text{odds}}=\frac{p\,b-(1-p)}b
i¦Bet the share of your money that grows fastest in the long run. More edge, more size; longer odds, smaller size.¦Paranın, uzun vadede en hızlı büyüyen payını yatır. Edge arttıkça büyüt, oran uzadıkça küçült.
p¦p\,b-(1-p)¦The edge per 1 risked.¦Riske atılan 1 başına edge.
p¦b¦What you win per 1 risked.¦Riske atılan 1 başına kazanç.
d¦Fastest growth: slope of the log is zero¦En hızlı büyüme: logun eğimi sıfır¦\frac{p\,b}{1+fb}=\frac{1-p}{1-f}
b¦Exact only if p is known. It never is, so most people use half or less.¦Yalnız p biliniyorsa tamdır. Hiç bilinmez; çoğu kişi yarısını ya da azını kullanır.
h¦Edge over odds.¦Edge bölü oran.
v¦p=52,55,60,40;b=1,2,3
q¦You win {b} for 1 with {p}%. Kelly share in % (minus: do not play)?¦%{p} ile 1'e {b} kazanıyorsun. Kelly payı yüzde kaç (eksi: oynama)?
s¦Edge per 1¦1 başına edge¦p%×b − (1 − p%)¦k
s¦Over the odds¦Orana böl¦100×k/b
u¦%
@kes¦Kelly for a strategy¦Strateji için Kelly
f¦f^*=\frac{\mu}{\sigma^2},\qquad\text{growth}=\frac{SR^2}2
i¦For steady trading the best leverage is return over variance. At that size your volatility equals your Sharpe ratio.¦Sürekli işlemde en iyi kaldıraç, getiri bölü varyanstır. Bu boyutta oynaklığın Sharpe oranına eşittir.
p¦\mu¦Yearly return above financing.¦Finansman üstü yıllık getiri.
p¦\sigma^2¦Variance: twice the vol needs a quarter of the size.¦Varyans: iki kat vol, dörtte bir boyut ister.
d¦Growth after volatility drag¦Oynaklık kaybından sonra büyüme¦g(f)=f\mu-\tfrac12f^2\sigma^2
b¦Doubling the best size brings growth back to zero.¦En iyi boyutun iki katı, büyümeyi sıfıra indirir.
h¦Return over variance.¦Getiri bölü varyans.
v¦m=5,8,10,12;s=10,20,25
q¦Extra return {m}%, volatility {s}%. Kelly leverage?¦Fazladan getiri %{m}, oynaklık %{s}. Kelly kaldıracı?
s¦Variance¦Varyans¦(s%)^2¦v2
s¦Return over it¦Getiri bölü bu¦m%/v2
@hkl¦Half Kelly¦Yarım Kelly
f¦\frac{g(cf^*)}{g(f^*)}=c\,(2-c)
i¦Half of the best size still gives three quarters of the growth, with half of the swings.¦En iyi boyutun yarısı, büyümenin dörtte üçünü yarı salınımla verir.
p¦c¦Your share of the full Kelly size.¦Tam Kelly boyutunun ne kadarını kullandığın.
p¦2-c¦What the smaller drag gives back.¦Azalan kaybın geri verdiği.
d¦A parabola with its top at c = 1¦Tepesi c = 1'de olan parabol¦2c-c^2
b¦Exact for the steady case. Above c = 2 you lose with a winning strategy.¦Sürekli durumda tamdır. c = 2'nin üstünde kazanan stratejiyle kaybedersin.
h¦Half the size, three quarters of the growth.¦Yarı boyut, dörtte üç büyüme.
v¦c=0.25,0.3,0.5,0.75,1.5
q¦You trade {c} of the Kelly size. Which % of the best growth do you get?¦Kelly boyutunun {c} katını kullanıyorsun. En iyi büyümenin yüzde kaçını alırsın?
s¦Two minus your share¦İki eksi payın¦2 − c¦k
s¦Times your share¦Çarpı payın¦100×c×k
u¦%
@nex¦Trades needed to prove an edge¦Edge'i kanıtlamak için işlem sayısı
f¦n\approx\left(\frac{z\,\sigma}{\text{edge}}\right)^2
i¦The edge grows with n, the noise with its root. They meet when the ratio reaches z.¦Edge n ile, gürültü köküyle büyür. Oran z olunca buluşurlar.
p¦\frac\sigma{\text{edge}}¦Noise against edge in one trade.¦Tek işlemde gürültünün edge'e oranı.
p¦z¦How sure you want to be: 2 for about 95%.¦Ne kadar emin olmak istediğin: yaklaşık %95 için 2.
d¦z = edge · √n / σ¦z = edge · √n / σ¦n\cdot\text{edge}=z\,\sigma\sqrt n
b¦Independent trades with a stable edge. If you tested many ideas you need more.¦Bağımsız işlemler ve sabit edge için. Çok fikir denediysen daha fazlası gerekir.
h¦Noise over edge, times two, squared.¦Gürültü bölü edge, çarpı iki, karesi.
v¦s=1,2,10;r=0.05,0.1,0.2;e1:=s×r
q¦Edge {e1} per trade, standard deviation {s}. Trades until it is 2 sigma?¦İşlem başına edge {e1}, standart sapma {s}. 2 sigma için kaç işlem?
s¦Noise over edge¦Gürültü bölü edge¦s/e1¦k
s¦Twice, squared¦İki katının karesi¦(2×k)^2
@shp¦Sharpe over time¦Zamanla Sharpe
f¦SR_{year}=SR_{day}\,\sqrt{252}\approx16\,SR_{day}
i¦Returns add with time, risk with its root, so the ratio grows with the root.¦Getiri zamanla, risk köküyle toplanır; oran kökle büyür.
p¦16¦√252, the same number as in the daily move.¦√252, günlük harekettekiyle aynı sayı.
p¦SR_{day}¦Average daily result over its standard deviation.¦Ortalama günlük sonuç bölü standart sapması.
d¦Mean and noise of a year¦Yılın ortalaması ve gürültüsü¦\frac{252\,\mu}{\sqrt{252}\,\sigma}
b¦Overstated when daily results follow each other (stale prices, carry).¦Günlük sonuçlar birbirini izliyorsa (bayat fiyat, carry) şişer.
h¦Day to year: times 16.¦Günden yıla: çarpı 16.
v¦m=1,2,5;s=10,20,40
q¦Average {m} a day, standard deviation {s}. Yearly Sharpe?¦Günde ortalama {m}, standart sapma {s}. Yıllık Sharpe?
s¦Daily¦Günlük¦m/s¦k
s¦Times 16¦Çarpı 16¦16×k
e¦m/s×√(252)
@pyr¦Chance of a losing year¦Zararlı yıl olasılığı
f¦P(\text{loss over }T)=N(-SR\sqrt T)
i¦A Sharpe of 1 loses one year in six. Longer windows lose less often.¦Sharpe'ı 1 olan strateji altı yılda bir zarar yazar. Pencere uzadıkça zarar seyrekleşir.
p¦SR¦The yearly Sharpe ratio.¦Yıllık Sharpe oranı.
p¦\sqrt T¦Four years count double.¦Dört yıl iki kat sayar.
d¦Mean over noise of the period¦Dönemin ortalaması bölü gürültüsü¦z=\frac{\mu T}{\sigma\sqrt T}
b¦Normal results. A strategy that sells insurance looks better than this until it does not.¦Normal sonuçlar için. Sigorta satan strateji, bir güne kadar bundan iyi görünür.
h¦Sharpe 1: 16%. Sharpe 2: 2%.¦Sharpe 1: %16. Sharpe 2: %2.
v¦r=0.5,1,1.5,2;T=1,0.25,4
q¦Sharpe {r}. Chance in % to lose over {T} years?¦Sharpe {r}. {T} yılda zarar etme olasılığı yüzde kaç?
s¦Sharpe times root of time¦Sharpe çarpı sürenin kökü¦r×√(T)¦z
s¦Tail¦Kuyruk¦100×N(−z)
u¦%
@rui¦Risk of ruin¦Batma riski
f¦P(\text{ruin})\approx e^{-2\mu B/\sigma^2}
i¦With an edge you may still go broke first. The chance falls exponentially with your capital.¦Edge'in olsa da önce batabilirsin. Olasılık, sermayenle üstel olarak düşer.
p¦B¦Your capital: the distance to ruin.¦Sermayen: batmaya uzaklık.
p¦\frac{2\mu}{\sigma^2}¦Edge against noise. Twice the edge squares the safety.¦Edge'in gürültüye oranı. İki kat edge, güvenliğin karesini alır.
d¦A power that is a fair game¦Adil oyun olan bir üstel¦E\!\left[e^{-2\mu X/\sigma^2}\right]=1
b¦Steady size, no withdrawals, μ and σ known. Halve the size to square the chance.¦Sabit boyut, para çekmek yok, μ ve σ biliniyor. Boyutu yarıya indir, olasılığın karesini al.
h¦Edge times capital, twice, over variance.¦Edge çarpı sermaye, iki kere, bölü varyans.
v¦m=1,2,5;s=10,20;B=50,100,200
q¦Edge {m} per trade, standard deviation {s}, capital {B}. Chance of ruin in %?¦İşlem başına edge {m}, standart sapma {s}, sermaye {B}. Batma olasılığı yüzde kaç?
s¦Exponent¦Üs¦2×m×B/s^2¦k
s¦Decay, in %¦Azalma, %¦100×e^(−k)
u¦%
@mms¦Market maker's income¦Market maker'ın geliri
f¦\text{income}=\text{half spread}-\text{adverse move}
i¦You earn half the spread on each fill, and lose what the price runs against you after informed traders hit you.¦Her işlemde makasın yarısını kazanırsın; bilgili işlemci vurduktan sonra fiyatın aleyhine gittiği kadar kaybedersin.
p¦\text{half spread}¦From fair value to your quote.¦Adil değerden kotasyonuna uzaklık.
p¦\text{adverse move}¦Share of informed traders times how far it moves after them.¦Bilgili işlemcilerin payı çarpı onlardan sonraki hareket.
d¦The smallest spread that still pays¦Hâlâ kazandıran en küçük makas¦\text{half spread}>q\,\times\text{move}
b¦Add fees and the risk of the inventory you collect.¦Komisyonu ve biriken pozisyonun riskini ekle.
h¦Half the spread, less being run over.¦Yarım makas, eksi ezilmek.
v¦w=4,6,10;q=10,20,30;m=5,8,10;N=1000
q¦Spread {w} ticks, {q}% of the flow is informed and moves the price {m} ticks. Average income per {N} contracts in ticks?¦Makas {w} tick, akışın %{q}'u bilgili ve fiyatı {m} tick oynatıyor. {N} kontrat başına ortalama gelir kaç tick?
s¦Half the spread¦Yarım makas¦w/2¦a
s¦Lost to informed flow¦Bilgili akışa kaybedilen¦q%×m¦b
s¦Per size¦Miktarla¦N×(a − b)
@fee¦Costs turn over¦Masraf ve devir
f¦\text{yearly cost}=\text{turnover}\times\text{cost per side}
i¦A small fee paid often is a big fee. Compare it with the edge per trade, not with the profit of the best day.¦Sık ödenen küçük komisyon, büyük komisyondur. En iyi günün kârıyla değil, işlem başına edge ile karşılaştır.
p¦\text{turnover}¦How many times your capital is bought and sold per year.¦Sermayenin yılda kaç kere alınıp satıldığı.
p¦\text{cost per side}¦Fee plus half the spread plus slippage.¦Komisyon artı yarım makas artı kayma.
d¦Break-even move of one round trip¦Bir gidiş dönüşün başa başı¦2\times\text{cost}
b¦Exact. Slippage grows with size.¦Tamdır. Kayma, miktarla büyür.
h¦Small, but every time.¦Küçük, ama her seferinde.
v¦t=1,2,5;c=2,3,5;d=250
q¦You trade {t} round trips a day with the full capital, {c} bp per side, {d} days. Yearly cost in % of capital?¦Tüm sermayeyle günde {t} gidiş dönüş, bacak başına {c} bp, {d} gün. Yıllık masraf sermayenin yüzde kaçı?
s¦Sides per year¦Yıllık bacak sayısı¦2×t×d¦k
s¦Times the cost¦Çarpı masraf¦k×c/100
u¦%
@arb¦Arbitrage check¦Arbitraj kontrolü
f¦\text{lock}=\text{sell at bid}-\text{buy at offer}-\text{costs}
i¦Same thing, two prices. It is an edge only on the prices you can really trade, after everything you pay.¦Aynı şey, iki fiyat. Yalnız gerçekten işlem yapabildiğin fiyatlarda ve her masraftan sonra edge'dir.
p¦\text{bid},\text{offer}¦Never compare middles.¦Orta fiyatları asla karşılaştırma.
p¦\text{costs}¦Fees on both legs, funding, tax, margin.¦İki bacağın komisyonu, fonlama, vergi, teminat.
d¦For yes and no contracts¦Evet ve hayır sözleşmelerinde¦\text{yes}+\text{no}<100
b¦Check size, settlement date and who stands behind each leg.¦Miktarı, takas tarihini ve her bacağın arkasında kimin olduğunu kontrol et.
h¦Bid of one, offer of the other, minus costs.¦Birinin alışı, öbürünün satışı, eksi masraf.
v¦a=44,47,52;s=3,5,6;c=0.5,1,1.5;b:=100−a−s
q¦"Yes" is offered at {a}, "no" at {b}, costs {c} in total. One of them pays 100. Return in % on the money used?¦"Evet" {a}, "hayır" {b} satışta, toplam masraf {c}. Biri 100 öder. Kullanılan paraya getiri yüzde kaç?
s¦All-in cost¦Toplam maliyet¦a + b + c¦k
s¦Return¦Getiri¦100×(100 − k)/k
u¦%
@voi¦Value of information¦Bilginin değeri
f¦V=E[\max\text{ with info}]-\max E[\text{without}]
i¦Knowing first lets you pick the better side each time. The gain over your best blind choice is what the information is worth.¦Önce öğrenmek, her seferinde iyi tarafı seçtirir. Kör en iyi seçimine göre kazanç, bilginin değeridir.
p¦E[\max]¦Look, then choose.¦Bak, sonra seç.
p¦\max E¦Choose, then see.¦Seç, sonra gör.
d¦An option is information about the end¦Opsiyon, sona dair bilgidir¦E[\max(X,0)]\ge\max(E[X],0)
b¦Exact when the information is perfect. Bad information is worth less, never below zero.¦Bilgi kusursuzsa tamdır. Kötü bilgi daha az eder, sıfırın altına inmez.
h¦Look first minus choose blind.¦Önce bakmak eksi körlemesine seçmek.
v¦p=30,40,50,60;W=100,200;L=50,100
q¦A trade makes {W} with {p}% and loses {L} otherwise. What is it worth to know the result first?¦İşlem %{p} ile {W} kazandırıyor, yoksa {L} kaybettiriyor. Sonucu önceden bilmek ne eder?
s¦With information¦Bilgiyle¦p%×W¦a
s¦Blind EV¦Kör EV¦p%×W − (1 − p%)×L¦b
s¦Better blind choice¦Kör en iyi seçim¦pos(b)¦c
s¦Difference¦Fark¦a − c
@wcu¦Winner's curse¦Kazananın laneti
f¦\text{bid}=\text{your guess}-\text{expected overbid}
i¦In an auction the most optimistic guess wins. If you win, you probably guessed too high, so shade your bid.¦Açık artırmada en iyimser tahmin kazanır. Kazandıysan muhtemelen fazla tahmin ettin; teklifini kıs.
p¦\text{expected overbid}¦How far the best of n guesses sits above the truth. For errors uniform in ±e: e(n−1)/(n+1).¦n tahminin en yükseğinin gerçekten ne kadar yukarıda olduğu. ±e aralığında eşit dağılan hatada: e(n−1)/(n+1).
p¦n¦More bidders, more shading.¦Teklif veren arttıkça kısma artar.
d¦Average of the largest of n¦n taneden en büyüğün ortalaması¦-e+2e\,\frac n{n+1}
b¦For uniform errors exact. The same happens when only your worst quotes get filled.¦Eşit dağılan hatada tamdır. Yalnız kötü kotasyonların dolduğunda da aynısı olur.
h¦If you won, you were too high.¦Kazandıysan, yüksektin.
v¦V=100,500;e1=10,20;n=2,3,4,9
q¦Your guess is {V}, errors are uniform within ±{e1}, {n} bidders. Highest bid that breaks even?¦Tahminin {V}, hatalar ±{e1} içinde eşit dağılıyor, {n} teklifçi. Başa baş en yüksek teklif?
s¦Expected overbid¦Beklenen fazlalık¦e1×(n − 1)/(n + 1)¦k
s¦Take it off¦Düş¦V − k
@stp¦When to stop¦Ne zaman durmalı
f¦\text{stop if}\quad x\ge E[\text{playing on}]
i¦Work backwards. At each step compare what you hold with the average of going on, already playing well later.¦Sondan başa çalış. Her adımda elindekini, devam etmenin ortalamasıyla karşılaştır.
p¦x¦What you can take now.¦Şimdi alabileceğin.
p¦E[\text{playing on}]¦Average if you continue and play best afterwards.¦Devam edip sonra da en iyi oynarsan ortalama.
d¦A die with one more roll¦Bir atış hakkı daha olan zar¦\tfrac12\cdot5+\tfrac12\cdot3.5=4.25
b¦Exact. An American option is this rule on every day.¦Tamdır. Amerikan opsiyonu, bu kuralın her günkü halidir.
h¦Better than waiting? Take it.¦Beklemekten iyiyse al.
v¦n=6,8,10,12,20
q¦Fair die with {n} sides. You may roll once again. Value of the game?¦{n} yüzlü adil zar. Bir kere daha atabilirsin. Oyunun değeri?
s¦Average of one roll¦Tek atışın ortalaması¦(n + 1)/2¦m
s¦Average of the upper half that you keep¦Tuttuğun üst yarının ortalaması¦(3×n + 2)/4¦u1
s¦Half and half¦Yarı yarıya¦(u1 + m)/2
@rmu¦R multiple and expectancy¦R katı ve beklenti
f¦E[R]=p\,\bar R_{win}-(1-p)\,\bar R_{loss}
i¦Measure every trade in units of what you risked. Then strategies with different sizes can be compared.¦Her işlemi riske attığın paranın katıyla ölç. Böylece farklı boyuttaki stratejiler karşılaştırılır.
p¦R¦The money lost if your stop is hit.¦Stop çalışırsa kaybedilen para.
p¦\bar R_{win}¦Average win in R.¦Ortalama kazanç, R cinsinden.
d¦Per year¦Yıllığa¦E[R]\times\text{trades}\times\text{risk per trade}
b¦Gaps can cost more than 1R: use real losses, not planned ones.¦Boşluklar 1R'den fazlasına mal olabilir: planlanan değil, gerçekleşen kaybı kullan.
h¦Think in R, not in lira.¦Lirayla değil R ile düşün.
v¦p=35,40,50,60;w=1,1.5,2,3;l=1,1.1;n=100,200;r=0.5,1
q¦{p}% winners of {w}R, losers of {l}R, {n} trades a year, {r}% risked each. Expected yearly return in %?¦%{p} kazanan {w}R, kaybeden {l}R, yılda {n} işlem, her birinde %{r} risk. Beklenen yıllık getiri yüzde kaç?
s¦Average per trade in R¦İşlem başına ortalama, R¦p%×w − (1 − p%)×l¦k
s¦Trades times risk¦İşlem çarpı risk¦k×n×r
u¦%
@bre¦Many small edges¦Çok sayıda küçük edge
f¦IR\approx IC\,\sqrt{\text{bets}}
i¦A small skill used often beats a big skill used rarely. Independent bets count, copies do not.¦Sık kullanılan küçük beceri, seyrek kullanılan büyük beceriyi yener. Bağımsız işlemler sayılır, kopyaları sayılmaz.
p¦IC¦Correlation between your forecast and the result, often only a few percent.¦Tahminin ile sonuç arasındaki korelasyon; çoğu zaman yalnız yüzde birkaç.
p¦\sqrt{\text{bets}}¦Independent decisions per year.¦Yılda bağımsız karar sayısı.
d¦Edge adds, noise adds by the root¦Edge toplanır, gürültü kökle toplanır¦\frac{n\,IC}{\sqrt n}
b¦Ten positions on the same idea are one bet.¦Aynı fikre on pozisyon, tek işlemdir.
h¦Skill times the root of the bets.¦Beceri çarpı işlem sayısının kökü.
v¦c=2,3,5,10;n=25,100,400,2500
q¦Forecast correlation {c}%, {n} independent bets a year. Information ratio?¦Tahmin korelasyonu %{c}, yılda {n} bağımsız işlem. Bilgi oranı?
s¦Root of the bets¦İşlemlerin kökü¦√(n)¦k
s¦Times skill¦Çarpı beceri¦c%×k
@bss¦Combine two opinions¦İki görüşü birleştir
f¦x=\frac{x_1/\sigma_1^2+x_2/\sigma_2^2}{1/\sigma_1^2+1/\sigma_2^2}
i¦Your model says one thing, the market another. Weigh each with how precise it is, then trade only what is left of the gap.¦Modelin bir şey, piyasa başka şey söylüyor. Her birini ne kadar kesin olduğuyla tart, sonra yalnız kalan farkı işle.
p¦\frac1{\sigma^2}¦Precision: half the error counts four times.¦Kesinlik: yarı hata dört kat sayılır.
p¦x_1,x_2¦The two estimates.¦İki tahmin.
d¦Lowest error of a weighted average¦Ağırlıklı ortalamanın en düşük hatası¦w_1\propto\frac1{\sigma_1^2}
b¦Exact when the two errors are independent. A model fed with market prices is not.¦İki hata bağımsızsa tamdır. Piyasa fiyatıyla beslenen model bağımsız değildir.
h¦Weigh by precision.¦Kesinlikle tart.
v¦a=100,50;d=4,6,10;s=1,2;t=1,2,4;b:=a+d
q¦The market says {a} (error {s}), your model {b} (error {t}). Best combined value?¦Piyasa {a} diyor (hata {s}), modelin {b} (hata {t}). En iyi birleşik değer?
s¦Weight of your model¦Modelinin ağırlığı¦s^2/(s^2 + t^2)¦w
s¦Walk that share of the gap¦Farkın o kadarını yürü¦a + w×(b − a)
`;

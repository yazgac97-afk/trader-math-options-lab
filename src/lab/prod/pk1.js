// Product lab, knowledge. "%" group, "@" product; "~" logic step; ">" what it is for, where it is used; "!" trap; question: "1|2|3 en | tr", "+" right, "-" wrong, "=" why. Every line: English ¦ Turkish.
export default String.raw`
%bond
~ Every bond is one question: what do I pay today for money that comes later?¦Her tahvil tek sorudur: sonra gelecek para için bugün ne öderim?
~ Start with the zero: one payment, one discount. A coupon bond is a bag of zeros.¦Kuponsuzla başla: tek ödeme, tek iskonto. Kuponlu tahvil, bir torba kuponsuzdur.
~ Let the coupon follow the market and rate risk goes: the floater. Let the principal follow prices and inflation risk goes: the linker.¦Kupon piyasayı izlesin, faiz riski gider: değişken faizli. Ana para fiyatları izlesin, enflasyon riski gider: endeksli.
~ Sell the issuer a right and it is callable. Buy a right on the share and it is convertible.¦İhraççıya hak sat, çağrılabilir olur. Hisse üstüne hak al, dönüştürülebilir olur.
~ Borrow against any of them and you have a repo.¦Bunlardan birini teminat verip borç al, repo olur.
%rate
~ Rate products separate the rate from the money. No principal is lent, only interest is exchanged.¦Faiz ürünleri faizi paradan ayırır. Ana para verilmez, yalnız faiz değişilir.
~ One period fixed in advance is an FRA. Many of them in a row are a swap.¦Önceden sabitlenen tek dönem FRA'dır. Yan yana birçoğu swap olur.
~ If the floating side is the overnight rate, compounded daily, it is an OIS.¦Değişken taraf her gün bileşen gecelik faizse OIS olur.
~ Keep only the good half of an FRA and you have a caplet; a row of them is a cap.¦FRA'nın yalnız iyi yarısını tut, caplet olur; yan yana dizilince cap.
~ An option on the whole swap is a swaption.¦Swapın tamamı üstüne opsiyon, swaptiondır.
%fx
~ Two currencies, two interest rates. The forward links them so that neither side gets free money.¦İki para, iki faiz. Forward ikisini, kimse bedava para kazanmasın diye bağlar.
~ Spot plus the interest gap is the forward.¦Spot artı faiz farkı, forwarddır.
~ Spot one way and forward the other way is an FX swap: a secured loan.¦Bir yöne spot, öbür yöne forward: FX swap, yani teminatlı borç.
~ Stretch it over years and pay interest on the way: a cross-currency swap.¦Yıllara yay, yolda faiz öde: çapraz kur swapı.
~ Put a sold option inside a deposit: a dual currency deposit.¦Mevduatın içine satılmış opsiyon koy: çift para birimli mevduat.
%cred
~ A risky bond pays a riskless rate plus a spread for the chance of default.¦Riskli tahvil, risksiz faiz artı temerrüt ihtimali için spread öder.
~ Take the spread out alone and it is a CDS.¦Spreadi tek başına çıkar, CDS olur.
~ Put a sold CDS into a note and it is a CLN.¦Satılmış CDS'i tahvile koy, CLN olur.
~ Take the rate out of a fixed bond with a swap and only the credit is left: an asset swap.¦Sabit tahvilden faizi swapla çıkar, geriye yalnız kredi kalır: asset swap.
%eq
~ Owning a share without paying for it always means borrowing somewhere.¦Parasını ödemeden hisse taşımak, her zaman bir yerden borçlanmaktır.
~ Future: borrowed until expiry. Total return swap: borrowed for as long as the contract runs.¦Vadeli: vadeye kadar borçlu. Toplam getiri swapı: sözleşme sürdükçe borçlu.
~ Buy the share and sell the future, and only the interest is left: cash and carry.¦Hisseyi al, vadeliyi sat, geriye yalnız faiz kalır: baz işlemi.
~ An option adds a floor to the loss and charges for it. A variance swap trades only how much the price moves.¦Opsiyon kayba taban koyar ve bunun parasını alır. Varyans swapı yalnız fiyatın ne kadar oynadığını işler.
%str
~ Every structured product is a deposit plus options. Always ask: which option did I buy, which did I sell?¦Her yapılandırılmış ürün mevduat artı opsiyondur. Hep sor: hangi opsiyonu aldım, hangisini sattım?
~ Buy options with your interest and the capital is safe: capital protected.¦Faizinle opsiyon al, ana para güvende: ana para korumalı.
~ Sell options for a higher coupon and the capital is at risk: reverse convertible, discount certificate.¦Yüksek kupon için opsiyon sat, ana para riskte: ters dönüştürülebilir, iskontolu sertifika.
~ Add dates that can end it: autocall. Add a daily count: range accrual, accumulator.¦Bitirebilen tarihler ekle: autocall. Günlük ya da aylık sayım ekle: range accrual, accumulator.
~ The higher the coupon, the more you sold.¦Kupon ne kadar yüksekse, o kadar çok şey satmışsındır.
@zer
~ Money later is worth less than money now, so you pay less than 100.¦Sonraki para bugünkünden değersizdir, bu yüzden 100'den az ödersin.
~ Divide 100 by the growth of your money until then.¦100'ü, paranın o güne kadarki büyümesine böl.
~ Nothing is paid on the way, so nothing has to be reinvested.¦Yolda ödeme yoktur, yani yeniden yatırılacak bir şey de yoktur.
~ All value sits at the far end: long zeros move the most when yields move.¦Bütün değer uçtadır: getiri oynayınca en çok uzun kuponsuzlar oynar.
> Treasury bills, short funding, matching a payment on a known date.¦Hazine bonosu, kısa fonlama, günü belli bir ödemeyi karşılamak.
> The building block of every curve and every protected note.¦Her getiri eğrisinin ve her korumalı ürünün yapı taşı.
! Its duration in years is almost its whole life.¦Durasyonu neredeyse bütün ömrü kadardır.
1 When does the holder of a zero receive interest?¦Kuponsuz tahvil sahibi faizi ne zaman alır?
+ Only at the end, inside the 100¦Yalnız sonda, 100'ün içinde
- Every year¦Her yıl
- On the day of purchase, in cash¦Alım günü, nakit
= The price is below 100; the gap is the interest.¦Fiyat 100'ün altındadır; aradaki fark faizdir.
2 Which bond of the same life moves most when yields jump?¦Aynı vadede, getiri sıçrayınca en çok hangi tahvil oynar?
+ The zero¦Kuponsuz
- The bond with a high coupon¦Yüksek kuponlu tahvil
- The floater¦Değişken faizli tahvil
= Coupons bring money home earlier and shorten the duration. A zero has none.¦Kupon parayı erken getirir, durasyonu kısaltır. Kuponsuzda kupon yoktur.
3 You must pay 1 million in exactly 5 years. What removes the rate risk best?¦Tam 5 yıl sonra 1 milyon ödeyeceksin. Faiz riskini en iyi ne kaldırır?
+ A 5-year zero of 1 million¦5 yıllık, 1 milyonluk kuponsuz
- A 10-year coupon bond¦10 yıllık kuponlu tahvil
- Rolling 3-month bills¦3 aylık bonoyu sürekli yenilemek
= It pays the right amount on the right day; nothing is sold early or reinvested.¦Doğru tutarı doğru günde öder; erken satış da yeniden yatırım da yoktur.
@bnd
~ Write down all payments: coupons and the 100.¦Bütün ödemeleri yaz: kuponlar ve 100.
~ Discount each one with the yield; the sum is the price.¦Her birini getiriyle iskonto et; toplam fiyattır.
~ Coupon equal to the yield: price 100. Higher coupon: above 100. Lower: below.¦Kupon getiriye eşitse fiyat 100. Kupon yüksekse 100'ün üstü, düşükse altı.
~ The later the money comes on average, the more the price reacts: that is duration.¦Para ortalama ne kadar geç gelirse fiyat o kadar tepki verir: durasyon budur.
> Government and company borrowing; steady income for funds, banks and insurers.¦Devlet ve şirket borçlanması; fon, banka ve sigortacı için düzenli gelir.
> Taking a view on rates: buy long bonds if you expect yields to fall.¦Faiz görüşü almak: getiri düşer diyorsan uzun tahvil al.
! The yield is earned only if coupons can be reinvested at that same yield.¦Getiri, ancak kuponlar aynı getiriyle yeniden yatırılabilirse kazanılır.
1 Yields go up. What happens to the price of the bond you hold?¦Getiriler yükseliyor. Elindeki tahvilin fiyatı ne olur?
+ It falls¦Düşer
- It rises¦Yükselir
- It stays, the coupon is fixed¦Değişmez, kupon sabittir
= The same fixed payments are discounted harder.¦Aynı sabit ödemeler daha sert iskonto edilir.
2 Price is above 100. What do you know?¦Fiyat 100'ün üstünde. Ne bilirsin?
+ The coupon is higher than the yield¦Kupon getiriden yüksek
- The issuer is very safe¦İhraççı çok güvenli
- The yield is negative¦Getiri negatif
= The market pays extra for the better coupon, and loses it slowly until 100.¦Piyasa iyi kupon için fazla öder, bu fazlalık vadeye kadar 100'e erir.
3 Yields fall by 2 points, then in another case rise by 2 points. Compare the two price moves.¦Getiri bir durumda 2 puan düşüyor, öbüründe 2 puan yükseliyor. İki fiyat hareketini karşılaştır.
+ The gain is larger than the loss¦Kazanç kayıptan büyük
- They are equal¦Eşitler
- The loss is larger¦Kayıp daha büyük
= That is convexity: the price curve bends in your favour.¦Bu konveksitedir: fiyat eğrisi senin lehine bükülür.
@frn
~ The coupon is reset every period to the market rate plus a fixed spread.¦Kupon her dönem piyasa faizi artı sabit spreade yenilenir.
~ When rates rise, coupons and discounting rise together, so the price hardly moves.¦Faiz çıkınca kupon da iskonto da birlikte artar, fiyat neredeyse oynamaz.
~ What stays fixed is the spread. If the market wants a larger one, the price falls.¦Sabit kalan spreadtir. Piyasa daha büyüğünü isterse fiyat düşer.
~ Price is about 100 plus (your spread minus the market's) times the annuity.¦Fiyat yaklaşık 100 artı (senin spreadin eksi piyasanınki) çarpı anüitedir.
> Banks and funds that also borrow at floating rates; parking money while rates rise.¦Kendisi de değişken borçlanan banka ve fonlar; faiz artarken para park etmek.
> A pure bet on the credit of the issuer.¦İhraççının kredisine sade bir bahis.
! Low rate risk is not low credit risk.¦Düşük faiz riski, düşük kredi riski demek değildir.
1 What is fixed in a floater?¦Değişken faizli tahvilde sabit olan ne?
+ The spread¦Spread
- The coupon¦Kupon
- The price¦Fiyat
= The reference rate changes, the spread on top does not.¦Referans faiz değişir, üstündeki spread değişmez.
2 Rates rise by 3 points and the credit stays the same. The price of a floater?¦Faiz 3 puan artıyor, kredi aynı. Değişken faizli tahvilin fiyatı?
+ Almost unchanged¦Neredeyse aynı
- Falls like a fixed bond¦Sabit tahvil gibi düşer
- Rises strongly¦Güçlü yükselir
= It is repriced at the next reset; until then only the short period counts.¦Bir sonraki yenilemede uyum sağlar; arada yalnız kısa dönem sayılır.
3 The issuer is downgraded and the market asks 2% instead of 1% spread; annuity 3.5. The price?¦İhraççının notu düştü, piyasa %1 yerine %2 spread istiyor; anüite 3,5. Fiyat?
+ About 96.5¦Yaklaşık 96,5
- About 99¦Yaklaşık 99
- Still 100¦Hâlâ 100
= You are paid 1% too little for all years: 1 × 3.5.¦Bütün yıllar %1 eksik alırsın: 1 × 3,5.
@lnk
~ The principal is multiplied by the price index.¦Ana para fiyat endeksiyle çarpılır.
~ The real coupon is paid on that larger principal, so coupons grow as well.¦Reel kupon bu büyüyen ana paradan ödenir, kuponlar da büyür.
~ Compare with a normal bond: the inflation at which both earn the same is the break-even.¦Normal tahville karşılaştır: ikisinin aynı kazandığı enflasyon, başa baş enflasyondur.
~ More inflation than that: the linker wins.¦Enflasyon bundan yüksekse endeksli kazanır.
> Pension funds and savers who must keep buying power.¦Satın alma gücünü korumak isteyen emeklilik fonları ve tasarruf sahipleri.
> Trading expected inflation: linker against a normal bond.¦Beklenen enflasyonu işlemek: endeksliye karşı normal tahvil.
! The index is known with a delay of some months, and the price still falls when real yields rise.¦Endeks birkaç ay gecikmeyle bilinir; reel getiri yükselince fiyat yine düşer.
1 On which amount is the real coupon paid?¦Reel kupon hangi tutardan ödenir?
+ On the principal grown with inflation¦Enflasyonla büyümüş ana paradan
- On the original 100¦İlk 100'den
- On the market price¦Piyasa fiyatından
= That is why both the coupon and the principal keep their buying power.¦Bu yüzden hem kupon hem ana para satın alma gücünü korur.
2 Break-even inflation is 25%. You expect 32%. What do you prefer?¦Başa baş enflasyon %25. Sen %32 bekliyorsun. Hangisini tercih edersin?
+ The linker¦Endeksli tahvili
- The normal bond¦Normal tahvili
- No difference¦Fark etmez
= Above the break-even the linker pays more.¦Başa başın üstünde endeksli daha çok öder.
3 Inflation comes exactly as expected, but real yields rise. The linker?¦Enflasyon tam beklendiği gibi, ama reel getiri yükseliyor. Endeksli?
+ Loses value¦Değer kaybeder
- Does not move, it is protected¦Oynamaz, korumalıdır
- Gains¦Kazanır
= It protects against inflation, not against real rates.¦Enflasyondan korur, reel faizden korumaz.
@cal
~ Begin with a normal bond.¦Normal tahville başla.
~ You sell the issuer a right: to repay at 100 on certain dates.¦İhraççıya bir hak satarsın: belli tarihlerde 100'den geri ödeme.
~ He uses it when the bond would be worth more than 100, that is when rates have fallen.¦Tahvil 100'den değerli olacaksa, yani faiz düşmüşse kullanır.
~ For that right you receive a higher coupon.¦Bu hak için daha yüksek kupon alırsın.
> Issuers who want to refinance later at lower rates; banks' capital bonds.¦İleride daha ucuza yeniden borçlanmak isteyen ihraççılar; bankaların sermaye tahvilleri.
> Investors who expect quiet rates and want the extra coupon.¦Sakin faiz bekleyip ek kupon isteyen yatırımcılar.
! When rates rise it is not called: it becomes long just when you want it short.¦Faiz artınca çağrılmaz: tam kısa olmasını istediğinde uzar.
1 Who decides whether the bond is called?¦Tahvilin çağrılmasına kim karar verir?
+ The issuer¦İhraççı
- The investor¦Yatırımcı
- The exchange¦Borsa
= You sold him that right.¦O hakkı ona sen sattın.
2 Callable bond equals which package?¦Çağrılabilir tahvil hangi pakete eşittir?
+ Normal bond minus a call you sold¦Normal tahvil eksi sattığın call
- Normal bond plus a call you own¦Normal tahvil artı sahip olduğun call
- Floater plus a put¦Değişken tahvil artı put
= Price callable = price plain − value of the call.¦Çağrılabilir fiyat = düz fiyat − call değeri.
3 Rate volatility goes up, rates do not move. The price of the callable?¦Faiz oynaklığı artıyor, faiz oynamıyor. Çağrılabilirin fiyatı?
+ Falls¦Düşer
- Rises¦Yükselir
- Does not change¦Değişmez
= The option you sold becomes more expensive.¦Sattığın opsiyon pahalanır.
@cvb
~ Begin with a bond that pays a low coupon.¦Düşük kupon ödeyen bir tahville başla.
~ Add a right: exchange 100 of principal into a fixed number of shares.¦Bir hak ekle: 100 ana parayı sabit sayıda hisseyle değiştirme.
~ Share low: you hold a bond and the floor supports you. Share high: you hold shares.¦Hisse düşükse elinde tahvil vardır, taban seni tutar. Yüksekse elinde hisse vardır.
~ The low coupon is what you pay for that right.¦Düşük kupon, bu hak için ödediğindir.
> Growing companies that want a cheaper coupon and may later pay with shares.¦Ucuz kupon isteyen ve ileride hisseyle ödeyebilecek büyüyen şirketler.
> Funds that hold the bond and sell shares against it to trade volatility.¦Tahvili tutup karşılığında hisse satarak oynaklık işleyen fonlar.
! The floor stands only as long as the company can pay.¦Taban, ancak şirket ödeyebildiği sürece durur.
1 Conversion price is 25. How many shares do you get for 100?¦Dönüşüm fiyatı 25. 100 için kaç hisse alırsın?
+ 4¦4
- 25¦25
- 2.5¦2,5
= 100 / 25.¦100 / 25.
2 The share falls to almost nothing but the company still pays its debt. The convertible is worth about?¦Hisse neredeyse sıfır, ama şirket borcunu ödüyor. Dönüştürülebilirin değeri yaklaşık?
+ The bond floor¦Tahvil tabanı kadar
- Zero¦Sıfır
- Parity¦Parite kadar
= The option is worthless, the bond is not.¦Opsiyon değersiz, tahvil değil.
3 Share volatility rises. The convertible?¦Hisse oynaklığı artıyor. Dönüştürülebilir?
+ Gains, you own an option¦Değer kazanır, opsiyon sahibisin
- Loses, it is riskier¦Kaybeder, daha riskli
- No effect¦Etkilenmez
= Here you bought the option. In a callable bond you sold it.¦Burada opsiyonu sen aldın. Çağrılabilir tahvilde satmıştın.
@rep
~ You need cash and own a bond. You sell it today and agree the price for buying it back.¦Nakde ihtiyacın var, tahvilin var. Bugün satar, geri alım fiyatını baştan anlaşırsın.
~ The gap between the two prices is the interest.¦İki fiyat arasındaki fark faizdir.
~ The lender gives less than the bond is worth: the haircut protects him.¦Borç veren, tahvilin değerinden az verir: kesinti onu korur.
~ With the cash you can buy more bonds: this is how leverage is built.¦Aldığın nakitle yeni tahvil alabilirsin: kaldıraç böyle kurulur.
> Daily funding of banks and bond desks; central banks steering liquidity.¦Banka ve tahvil masalarının günlük fonlaması; merkez bankasının likidite yönetimi.
> Carry: hold a bond that yields more than the repo costs.¦Taşıma: repo maliyetinden fazla kazandıran tahvili tutmak.
! Funding is short, the bond is long. If the lender does not renew, you must sell.¦Fonlama kısa, tahvil uzundur. Borç veren yenilemezse satmak zorunda kalırsın.
1 Who carries the price risk of the bond during the repo?¦Repo süresince tahvilin fiyat riski kimdedir?
+ The one who sold it and will buy it back¦Satıp geri alacak olanda
- The lender of the cash¦Nakit verende
- Nobody¦Kimsede
= The repurchase price is fixed, so gains and losses stay with him.¦Geri alım fiyatı sabittir; kazanç da kayıp da onda kalır.
2 The haircut goes from 5% to 10%. Your largest leverage?¦Kesinti %5'ten %10'a çıkıyor. En yüksek kaldıracın?
+ Falls from 20 to 10¦20'den 10'a iner
- Falls from 20 to 15¦20'den 15'e iner
- Does not change¦Değişmez
= Leverage is 1 divided by the haircut.¦Kaldıraç, 1 bölü kesintidir.
3 The bond falls 4% during the repo. What does the lender do?¦Repo sırasında tahvil %4 düşüyor. Borç veren ne yapar?
+ He asks for more security or cash (margin call)¦Ek teminat ya da nakit ister (margin call)
- He raises the interest¦Faizi artırır
- Nothing until the end¦Sonuna kadar hiçbir şey
= The security must stay above the loan.¦Teminat borcun üstünde kalmalıdır.
@fra
~ You will borrow in 3 months and fear that rates rise.¦3 ay sonra borçlanacaksın, faiz artar diye korkuyorsun.
~ You agree on a rate today. The loan itself is taken elsewhere.¦Bugün bir faizde anlaşırsın. Borcun kendisi başka yerden alınır.
~ On the start day the market rate is read; the difference is paid.¦Başlangıç günü piyasa faizine bakılır, fark ödenir.
~ The difference belongs to the end of the loan but is paid at its start, so it is discounted.¦Fark borcun sonuna aittir ama başında ödenir; bu yüzden iskonto edilir.
~ The fair rate comes from two deposits: long one against short one plus FRA.¦Adil faiz iki mevduattan çıkar: uzun mevduat, kısa mevduat artı FRA'ya eşittir.
> Companies fixing the cost of a future loan; banks closing gaps between assets and debts.¦Gelecek borcun maliyetini sabitleyen şirketler; varlık ve borç arasındaki boşluğu kapatan bankalar.
! 3x6 means: starts in 3 months, ends in 6. The loan period is 3 months, not 6.¦3x6: 3 ay sonra başlar, 6. ayda biter. Borç süresi 6 değil, 3 aydır.
1 You bought an FRA at 35%, the rate is fixed at 37%. Who pays?¦%35'ten FRA aldın, faiz %37 sabitlendi. Kim öder?
+ The seller pays you¦Satan sana öder
- You pay the seller¦Sen satana ödersin
- Nobody¦Kimse
= The buyer is protected against rising rates.¦Alıcı, faiz artışına karşı korunur.
2 Why is the difference divided by 1 + rate × time?¦Fark neden 1 + faiz × süreye bölünür?
+ Because it is paid at the start of the period instead of the end¦Dönemin sonunda değil başında ödendiği için
- Because of the credit risk¦Kredi riski için
- It is a fee¦Bir ücrettir
= Money early must be smaller.¦Erken gelen para daha küçük olmalıdır.
3 6-month rate 38%, 3-month rate 40%. The fair 3x6 rate is¦6 ay faizi %38, 3 ay faizi %40. Adil 3x6 faizi
+ Below 38%¦%38'in altında
- Exactly 38%¦Tam %38
- Above 40%¦%40'ın üstünde
= The average over 6 months is 38 and the first half is 40, so the second half must be lower.¦6 ayın ortalaması 38, ilk yarısı 40; ikinci yarı daha düşük olmalı.
@irs
~ You pay a floating rate on a loan and want it fixed.¦Borcunda değişken faiz ödüyorsun, sabitlemek istiyorsun.
~ In the swap you receive floating and pay fixed. The two floating payments cancel.¦Swapta değişken alır, sabit ödersin. İki değişken ödeme birbirini götürür.
~ The fair fixed rate makes both sides worth the same today: value zero.¦Adil sabit faiz, iki tarafı bugün eşit yapar: değer sıfır.
~ Later the swap gains or loses: rate gap times annuity.¦Sonra swap kazanır ya da kaybeder: faiz farkı çarpı anüite.
> Turning floating loans into fixed ones and back; banks managing the length of their book.¦Değişken borcu sabite, sabiti değişkene çevirmek; bankaların vade yönetimi.
> Taking a rate view without buying bonds.¦Tahvil almadan faiz görüşü almak.
! The principal is never exchanged. The risk is the interest gap, not the whole amount.¦Ana para hiç değişilmez. Risk tutarın tamamı değil, faiz farkıdır.
1 Payer swap: rates rise. You¦Payer swap: faiz artıyor. Sen
+ Gain¦Kazanırsın
- Lose¦Kaybedersin
- Are not affected¦Etkilenmezsin
= You receive the higher floating rate and still pay the old fixed one.¦Yükselen değişkeni alır, eski sabiti ödersin.
2 Payer swap looks like which position?¦Payer swap hangi pozisyona benzer?
+ Sold a fixed bond, bought a floater¦Sabit tahvil satmış, değişken almış
- Bought a fixed bond with cash¦Nakitle sabit tahvil almış
- Bought two floaters¦İki değişken tahvil almış
= The principals cancel, the interest streams remain.¦Ana paralar birbirini götürür, faizler kalır.
3 A swap you pay at 8% now trades at 10%, annuity 4. Your gain on 100?¦%8 ödediğin swap şimdi %10'da, anüite 4. 100 üzerinden kazancın?
+ 8¦8
- 2¦2
- 40¦40
= (10 − 8) × 4.¦(10 − 8) × 4.
@ois
~ One side is a fixed rate, the other the average of the overnight rate over the period, with interest on interest.¦Bir taraf sabit, öbürü dönem boyunca gecelik faizin bileşik ortalamasıdır.
~ Nothing is paid on the way; at the end only the difference moves.¦Yolda ödeme yoktur; sonda yalnız fark ödenir.
~ So the fixed rate shows what the market expects from the central bank.¦Bu yüzden sabit faiz, piyasanın merkez bankasından ne beklediğini gösterir.
~ A change at a meeting counts only for the days after it.¦Toplantıdaki değişiklik yalnız sonraki günler için sayılır.
> Trading rate decisions; the usual curve for discounting secured trades.¦Faiz kararını işlemek; teminatlı işlemleri iskonto etmekte kullanılan olağan eğri.
! A simple fixed rate and a daily compounded one are not the same number: at high rates the gap is large.¦Basit sabit faiz ile her gün bileşen faiz aynı sayı değildir: yüksek faizde fark büyüktür.
1 What does the floating side of an OIS follow?¦OIS'in değişken tarafı neyi izler?
+ The overnight rate, compounded daily¦Her gün bileşen gecelik faizi
- The 3-month rate at the start¦Baştaki 3 aylık faizi
- The bond yield¦Tahvil getirisini
= Day by day, with interest on interest.¦Gün gün, faizin faiziyle.
2 You receive fixed. The central bank cuts more than expected. You¦Sabit alıyorsun. Merkez bankası beklenenden fazla indiriyor. Sen
+ Gain¦Kazanırsın
- Lose¦Kaybedersin
- Get nothing¦Bir şey almazsın
= You pay a lower overnight rate against your old fixed one.¦Eski sabitine karşı daha düşük gecelik ödersin.
3 A 2-point cut comes after 28 of 91 days. By how much does the average fall?¦91 günün 28'inden sonra 2 puanlık indirim geliyor. Ortalama ne kadar düşer?
+ About 1.4 points¦Yaklaşık 1,4 puan
- 2 points¦2 puan
- About 0.6 points¦Yaklaşık 0,6 puan
= 2 × 63/91.¦2 × 63/91.
@cap
~ You have a floating loan and fear high rates, but want to keep the benefit of low ones.¦Değişken borcun var; yüksek faizden korkuyor ama düşüğün faydasını istiyorsun.
~ For each period you buy a small option: the rate above the cap is paid back to you.¦Her dönem için küçük bir opsiyon alırsın: tavanın üstü sana ödenir.
~ The sum of these small options is the premium.¦Bu küçük opsiyonların toplamı primdir.
~ Sell a floor at the same time and the premium shrinks: a collar.¦Aynı anda floor sat, prim küçülür: collar.
> Companies with floating loans; mortgage products with a highest rate.¦Değişken borçlu şirketler; azami faizli konut kredileri.
! Cap plus sold floor at the same rate is a swap.¦Aynı faizde cap artı satılmış floor, swaptır.
1 Cap at 8%, the rate is 6%. What do you get?¦Tavan %8, faiz %6. Ne alırsın?
+ Nothing¦Hiçbir şey
- 2%¦%2
- You pay 2%¦%2 ödersin
= An option is only used when it helps.¦Opsiyon yalnız işe yarayınca kullanılır.
2 Cap or payer swap: which one still helps you when rates fall?¦Cap mi payer swap mı: faiz düşerse hangisi hâlâ iyidir?
+ The cap¦Cap
- The swap¦Swap
- Both the same¦İkisi aynı
= With the swap you are tied to the fixed rate; with the cap you only lost the premium.¦Swapta sabite bağlısın; capte yalnız primi kaybettin.
3 Buy a cap and sell a floor, both at 8%. You hold¦%8'den cap al, %8'den floor sat. Elinde ne var?
+ A payer swap at 8%¦%8'den payer swap
- A straddle¦Straddle
- A fixed bond¦Sabit tahvil
= Above 8 you receive, below 8 you pay: exactly floating minus fixed.¦8'in üstünü alır, altını ödersin: tam olarak değişken eksi sabit.
@swo
~ You may need a swap next year, but you are not sure.¦Gelecek yıl swap gerekebilir ama emin değilsin.
~ You buy the right to enter one at a rate fixed today.¦Bugünden belli bir faizle girme hakkını alırsın.
~ On the day you compare: market rate higher than the strike means you use it.¦O gün karşılaştırırsın: piyasa kullanımdan yüksekse kullanırsın.
~ Its value then is the rate gap times the annuity.¦O zamanki değeri faiz farkı çarpı anüitedir.
> Companies bidding for a project; investors in callable bonds; mortgage hedging.¦Bir ihaleye giren şirketler; çağrılabilir tahvil yatırımcıları; konut kredisi riskinden korunma.
! Payer: right to pay fixed, gains when rates rise. Receiver is the opposite.¦Payer: sabit ödeme hakkı, faiz artınca kazanır. Receiver tersidir.
1 A payer swaption gains when rates¦Payer swaption, faiz ne yapınca kazanır?
+ Rise¦Artınca
- Fall¦Düşünce
- Stand still¦Durunca
= You can pay the old, lower fixed rate.¦Eski, düşük sabiti ödeyebilirsin.
2 "1y4y" means¦"1y4y" ne demek?
+ Option for 1 year on a swap of 4 years¦4 yıllık swap üstüne 1 yıllık opsiyon
- Option for 4 years on a 1-year swap¦1 yıllık swap üstüne 4 yıllık opsiyon
- A swap from year 1 to year 4¦1. yıldan 4. yıla swap
= First the option, then the swap.¦Önce opsiyon, sonra swap.
3 Option life goes from 1 to 4 years, all else equal, at the money. The premium?¦Opsiyon süresi 1'den 4 yıla çıkıyor, geri kalan aynı, başa başta. Prim?
+ About doubles¦Yaklaşık iki katına çıkar
- Four times¦Dört katı olur
- Stays¦Aynı kalır
= Root of time: √4 = 2 (before discounting).¦Zamanın kökü: √4 = 2 (iskonto öncesi).
`;

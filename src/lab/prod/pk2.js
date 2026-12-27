// Product lab, knowledge, part 2: currency, credit, equity, structured (format as in pk1.js).
export default String.raw`
@fwd
~ You need dollars in 3 months and want to know the price today.¦3 ay sonra dolar lazım, fiyatını bugün bilmek istiyorsun.
~ The bank borrows lira, buys dollars now and puts them on deposit until your day.¦Banka lira borçlanır, doları bugün alır ve senin gününe kadar mevduata koyar.
~ Its cost is the lira interest, its income the dollar interest. The forward is spot plus that gap.¦Maliyeti lira faizi, geliri dolar faizidir. Forward, spot artı bu farktır.
~ So the forward says nothing about where the rate will go.¦Yani forward, kurun nereye gideceğini söylemez.
> Importers fixing a cost, exporters fixing an income; funds hedging foreign assets.¦Maliyetini sabitleyen ithalatçı, gelirini sabitleyen ihracatçı; yabancı varlığını koruyan fonlar.
> Carry: selling the forward earns the points if the rate stays below it.¦Taşıma: kur forwardın altında kalırsa forward satan puanı kazanır.
! Lira counts 365 days, dollar 360.¦Lira 365, dolar 360 gün sayar.
1 TRY rate is higher than the USD rate. The forward is¦TRY faizi USD faizinden yüksek. Forward
+ Above spot¦Spotun üstünde
- Below spot¦Spotun altında
- Equal to spot¦Spota eşit
= The currency with the higher rate is cheaper in the forward.¦Faizi yüksek olan para forwardda ucuzlar.
2 The forward is 54, spot 50. What does the market "expect" for the day?¦Forward 54, spot 50. Piyasa o gün için ne "bekliyor"?
+ The forward does not show a forecast, only the interest gap¦Forward tahmin göstermez, yalnız faiz farkını gösterir
- Exactly 54¦Tam 54
- A strong lira¦Güçlü lira
= It is built from two interest rates that can be locked today.¦Bugün kilitlenebilen iki faizden kurulur.
3 You sold dollars forward at 54. When do you lose?¦54'ten forward dolar sattın. Ne zaman kaybedersin?
+ If spot on the day is above 54¦O gün spot 54'ün üstündeyse
- If spot on the day is above 50¦O gün spot 50'nin üstündeyse
- If the lira gains¦Lira değerlenirse
= The points are your cushion: the break-even is the forward, not today's spot.¦Puanlar yastığındır: başa baş, bugünkü spot değil forwarddır.
@fxs
~ Two deals at once: sell dollars spot, buy the same dollars back forward.¦Aynı anda iki işlem: doları spot sat, aynı doları forward geri al.
~ Until the end you hold lira and the bank holds your dollars: a secured loan both ways.¦Sona kadar sende lira, bankada dolarların vardır: iki yönlü teminatlı borç.
~ No currency risk: both rates are fixed on day one.¦Kur riski yoktur: iki kur da ilk gün sabittir.
~ The price is the points. From them you read your lira interest.¦Fiyat puandır. Ondan lira faizini okursun.
> Banks funding one currency with another; rolling a forward; central bank liquidity.¦Bir parayı öbürüyle fonlayan bankalar; forward uzatmak; merkez bankası likiditesi.
> Offshore lira funding for equity and bond trades.¦Hisse ve tahvil işlemleri için yurt dışı lira fonlaması.
! Market basis: direct dollar rate minus the dollar rate implied by the swap. Negative means dollars through the swap cost more.¦Piyasa basis'i: doğrudan dolar faizi eksi swaptaki örtük dolar faizi. Negatifse swaptan dolar daha pahalıdır.
1 In an FX swap you gave dollars and took lira. Which interest do you pay, in effect?¦FX swapta dolar verip lira aldın. Aslında hangi faizi ödüyorsun?
+ Lira interest¦Lira faizi
- Dollar interest¦Dolar faizi
- None¦Hiçbirini
= You borrowed lira and lent dollars.¦Lira borçlandın, dolar verdin.
2 Spot jumps the day after an FX swap. Your exchange result?¦FX swaptan bir gün sonra spot sıçrıyor. Kur sonucun?
+ Nearly none, both legs are fixed¦Neredeyse yok, iki bacak da sabit
- A large gain¦Büyük kazanç
- A large loss¦Büyük kayıp
= One spot sale and one forward purchase cancel each other.¦Bir spot satış ile bir forward alış birbirini götürür.
3 Direct dollars cost 4.2%, through the swap 5.2%. The basis is¦Doğrudan dolar %4.2, swaptan %5.2. Basis
+ −100 bp¦−100 bp
- +100 bp¦+100 bp
- 0¦0
= Direct minus implied. Dollars are scarce in the swap.¦Doğrudan eksi örtük. Swapta dolar kıttır.
@ccs
~ A company borrows cheaply in dollars but earns lira.¦Bir şirket ucuza dolar borçlanır ama lira kazanır.
~ Day one: it passes the dollars on and receives lira at spot.¦İlk gün: dolarları verir, spottan lira alır.
~ Every year: the bank pays the dollar interest, the company pays lira interest.¦Her yıl: banka dolar faizini öder, şirket lira faizi öder.
~ Last day: principals go back at the rate of day one. The lender of the dollars gets his money, the company never bought a dollar.¦Son gün: ana paralar ilk günün kurundan döner. Dolar alacaklısı parasını alır, şirket hiç dolar satın almamış olur.
~ The lira rate is the lira swap plus the company's own spread plus the basis.¦Lira faizi, lira swapı artı şirketin kendi spreadi artı basis'tir.
> Companies that issue where it is cheap and need money at home; banks with long loans in foreign currency.¦Ucuz yerde borçlanıp parayı evinde kullanan şirketler; uzun vadeli döviz kredisi olan bankalar.
! The large risk is the last exchange: if the lira has halved, the claim on the bank is huge, and so is the credit risk.¦Büyük risk son değişimdir: lira yarıya indiyse bankadan alacak çok büyür, kredi riski de.
1 At which rate do the principals go back at the end?¦Sonda ana paralar hangi kurdan geri döner?
+ At the spot of the first day¦İlk günün spotundan
- At the spot of the last day¦Son günün spotundan
- At the forward rate¦Forward kurundan
= That is what removes the currency risk of the loan.¦Borcun kur riskini kaldıran budur.
2 What is different from a normal interest rate swap?¦Normal faiz swapından farkı ne?
+ The principals are really exchanged¦Ana paralar gerçekten değişilir
- There is no interest¦Faiz yoktur
- It lasts only days¦Yalnız günler sürer
= Two currencies: the principals cannot cancel.¦İki para birimi var: ana paralar birbirini götüremez.
3 The basis on the TRY side goes from 0 to −200 bp. The company that receives USD and pays TRY¦TRY tarafındaki basis 0'dan −200 bp'ye iniyor. USD alıp TRY ödeyen şirket
+ Pays 2 points less lira interest in a new deal¦Yeni işlemde 2 puan az lira faizi öder
- Pays 2 points more¦2 puan fazla öder
- Pays the same¦Aynısını öder
= It gives dollars, the scarce currency, and is paid for it.¦Kıt para olan doları verir, bunun için ödüllendirilir.
@dcd
~ You put dollars on deposit and get normal interest.¦Doları mevduata koyar, normal faiz alırsın.
~ You also sell the bank a call on the dollar: the right to buy your dollars at the conversion rate.¦Ayrıca bankaya dolar call'u satarsın: dolarlarını çevirme kurundan alma hakkı.
~ The premium is added to your interest: that is the high rate.¦Prim faizine eklenir: yüksek faiz budur.
~ Dollar above the rate: the bank takes your dollars and pays lira. Below: you get dollars.¦Dolar kurun üstündeyse banka dolarını alır, lira öder. Altındaysa dolarını alırsın.
> Clients who would be happy to change at that rate anyway.¦O kurdan bozdurmaya zaten razı olan müşteriler.
> Banks collecting short-dated options.¦Kısa vadeli opsiyon toplayan bankalar.
! The capital is not protected in dollars.¦Ana para dolar cinsinden korunmaz.
1 Where does the extra interest come from?¦Ek faiz nereden gelir?
+ From the option you sold¦Sattığın opsiyondan
- From a better bank¦Daha iyi bir bankadan
- From the lira deposit rate¦Lira mevduat faizinden
= Deposit plus sold option.¦Mevduat artı satılmış opsiyon.
2 Conversion rate 53, spot ends at 60. You get¦Çevirme kuru 53, spot 60 bitiyor. Eline geçen
+ Lira at 53¦53'ten lira
- Lira at 60¦60'tan lira
- Your dollars¦Dolarların
= The bank uses its right when it is good for the bank.¦Banka hakkını, kendi işine geldiğinde kullanır.
3 Volatility rises before you sign. The offered interest¦Sen imzalamadan önce oynaklık artıyor. Teklif edilen faiz
+ Rises¦Artar
- Falls¦Düşer
- Stays¦Aynı kalır
= The option you sell is worth more. So is your risk.¦Sattığın opsiyon değerlenir. Riskin de.
@cds
~ You own a bond and fear a default.¦Tahvilin var, temerrütten korkuyorsun.
~ You pay a premium every year to somebody who promises to cover the loss.¦Kaybı karşılamayı söz veren birine her yıl prim ödersin.
~ If it happens: premiums stop and you receive 100 minus the recovery.¦Olursa: primler durur, 100 eksi geri kazanımı alırsın.
~ The premium divided by the loss gives the default chance of a year.¦Prim bölü kayıp, yıllık temerrüt olasılığını verir.
~ Contracts use a standard coupon; the difference to the market spread is paid at the start.¦Sözleşmelerde standart kupon kullanılır; piyasa spreadiyle fark baştan ödenir.
> Banks protecting loans; investors taking credit risk without cash; a price for country risk.¦Kredisini koruyan bankalar; nakitsiz kredi riski alan yatırımcılar; ülke riskinin fiyatı.
! The seller of protection must also be alive on that day: counterparty risk.¦Koruma satan da o gün ayakta olmalıdır: karşı taraf riski.
1 Recovery is 40. What do you receive on default?¦Geri kazanım 40. Temerrütte ne alırsın?
+ 60¦60
- 40¦40
- 100¦100
= 100 − 40.¦100 − 40.
2 Spread 300 bp, recovery 40%. Default chance a year, roughly?¦Spread 300 bp, geri kazanım %40. Yıllık temerrüt olasılığı kabaca?
+ 5%¦%5
- 3%¦%3
- 1.8%¦%1,8
= 3% / 0.6.¦%3 / 0,6.
3 You bought protection at 100 bp and the spread is now 400 bp. You¦100 bp'den koruma aldın, spread şimdi 400 bp. Sen
+ Gained about 3% times the risky annuity¦Yaklaşık %3 çarpı riskli anüite kazandın
- Gained nothing, no default happened¦Bir şey kazanmadın, temerrüt yok
- Lost, the premium went up¦Kaybettin, prim arttı
= The contract can be sold; you need no default to earn.¦Sözleşme satılabilir; kazanmak için temerrüt gerekmez.
@cln
~ A bank wants protection on company X but also wants the money in advance.¦Banka X şirketi için koruma ister, ama parayı da peşin ister.
~ It issues a note. You pay 100, the bank keeps the cash.¦Bir tahvil çıkarır. 100 ödersin, nakit bankada kalır.
~ Your coupon: riskless rate, plus the CDS premium of X, plus the bank's own funding spread, minus fees.¦Kuponun: risksiz faiz, artı X'in CDS primi, artı bankanın fonlama spreadi, eksi ücretler.
~ X defaults: the note ends and you receive only the recovery.¦X temerrüde düşerse: tahvil biter, yalnız geri kazanımı alırsın.
~ The bank itself defaults: you are also one of its creditors.¦Banka kendisi batarsa: onun da alacaklısısın.
> Investors who may not trade CDS but may buy notes; banks freeing credit lines.¦CDS işleyemeyen ama tahvil alabilen yatırımcılar; kredi limiti açmak isteyen bankalar.
> Financing a company indirectly: a bank lends, the risk goes to note holders.¦Bir şirketi dolaylı fonlamak: banka borç verir, risk tahvil sahiplerine gider.
! Two names, one coupon. Ask whether both are paid for.¦İki isim, tek kupon. İkisinin de parası ödeniyor mu, sor.
1 A CLN equals¦CLN neye eşittir?
+ Cash given to the bank plus sold protection¦Bankaya verilen nakit artı satılmış koruma
- Cash plus bought protection¦Nakit artı alınmış koruma
- A share and a loan¦Hisse ve kredi
= You are the seller of protection, that is why you are paid more.¦Koruma satan sensin, bu yüzden çok alırsın.
2 The reference name is fine, but the issuing bank fails. You¦Referans isim iyi, ama ihraç eden banka battı. Sen
+ May lose, you lent to the bank¦Kaybedebilirsin, bankaya borç verdin
- Lose nothing¦Hiçbir şey kaybetmezsin
- Receive 100 from the reference name¦Referans isimden 100 alırsın
= This is the second risk of the note.¦Tahvilin ikinci riski budur.
3 Riskless 4%, CDS of X 300 bp, a normal bond of the bank pays 4.5%. The CLN offers 6%. Good?¦Risksiz %4, X'in CDS'i 300 bp, bankanın düz tahvili %4.5. CLN %6 veriyor. İyi mi?
+ No: about 7.5% would be fair before fees¦Hayır: ücret öncesi adil olan yaklaşık %7,5
- Yes: 6% is far above 4%¦Evet: %6, %4'ün çok üstünde
- Yes: 6% is above the bank's bond¦Evet: %6, bankanın tahvilinin üstünde
= 4.5 for the bank plus 3 for X. The rest of the coupon stays with the bank.¦Banka için 4.5 artı X için 3. Kalanı bankada kalıyor.
@asw
~ You like the credit of a bond, not its rate risk.¦Bir tahvilin kredisini seviyorsun, faiz riskini sevmiyorsun.
~ Buy the bond and pay its coupon into a swap; receive floating plus a spread.¦Tahvili al, kuponunu swapa öde; değişken artı spread al.
~ If the bond costs less than 100, the difference comes back to you inside the spread.¦Tahvil 100'den ucuzsa fark, spreadin içinde sana döner.
~ The spread shows the pure pay for the credit, comparable across bonds.¦Spread, kredinin saf karşılığını gösterir; tahviller arasında karşılaştırılır.
> Banks funded at floating rates; comparing bonds with CDS.¦Değişken fonlanan bankalar; tahvili CDS'le karşılaştırmak.
! If the bond defaults, the swap goes on.¦Tahvil temerrüde düşerse swap sürer.
1 What do you receive in the end?¦Sonuçta ne alırsın?
+ Floating rate plus spread¦Değişken faiz artı spread
- The fixed coupon¦Sabit kupon
- Only the spread¦Yalnız spread
= The fixed coupon goes straight into the swap.¦Sabit kupon doğrudan swapa gider.
2 Which risk is left?¦Hangi risk kalır?
+ The credit of the issuer¦İhraççının kredisi
- The level of rates¦Faiz düzeyi
- The currency¦Kur
= The swap took the rate risk away.¦Swap faiz riskini aldı.
3 Same bond, but its price falls from 100 to 96, annuity 4. The spread for a new buyer?¦Aynı tahvil, fiyatı 100'den 96'ya düşüyor, anüite 4. Yeni alanın spreadi?
+ Rises by about 1 point¦Yaklaşık 1 puan artar
- Rises by 4 points¦4 puan artar
- Falls¦Düşer
= (100 − 96) / 4 a year.¦Yılda (100 − 96) / 4.
@car
~ Share 100, future 104. Buying the share and selling the future locks 104.¦Hisse 100, vadeli 104. Hisseyi alıp vadeliyi satmak 104'ü kilitler.
~ On the last day both prices meet. Whatever the price is, the sum is 104.¦Son gün iki fiyat buluşur. Fiyat ne olursa olsun toplam 104'tür.
~ You paid for the share with borrowed money: subtract the interest.¦Hisseyi borçla aldın: faizi düş.
~ What is left is certain at the start: hidden rate minus your funding rate.¦Kalan, baştan bellidir: örtük faiz eksi fonlama faizin.
> Banks and funds lending money through the market; keeping futures and shares in line.¦Piyasa üzerinden borç veren banka ve fonlar; vadeli ile hisseyi hizada tutmak.
> The other way round (sell share, buy future) gives you cheap funding when the future is low.¦Tersi (hisse sat, vadeli al), vadeli düşükken sana ucuz fonlama verir.
! The future is settled every day: when the price rises you need cash long before the share is sold.¦Vadeli her gün uzlaşır: fiyat yükselince, hisse satılmadan çok önce nakit gerekir.
1 The share crashes before expiry. Your locked profit¦Vade öncesi hisse çöküyor. Kilitli kârın
+ Does not change¦Değişmez
- Is lost¦Kaybolur
- Doubles¦İki katına çıkar
= The future gains what the share loses.¦Hissenin kaybettiğini vadeli kazanır.
2 Hidden rate 48%, your funding 40%. You¦Örtük faiz %48, fonlaman %40. Sen
+ Buy the share and sell the future¦Hisseyi al, vadeliyi sat
- Sell the share and buy the future¦Hisseyi sat, vadeliyi al
- Do nothing¦Bir şey yapma
= You lend at 48 and borrow at 40.¦48'den verir, 40'tan alırsın.
3 What can still go wrong?¦Yine de ne ters gidebilir?
+ Margin calls on the future while the share rises¦Hisse yükselirken vadelide teminat çağrısı
- The share price at expiry¦Vade sonu hisse fiyatı
- Nothing at all¦Hiçbir şey
= The profit is fixed, the cash needed on the way is not.¦Kâr sabittir, yolda gereken nakit değil.
@trs
~ You want the return of a share without buying it.¦Hisseyi satın almadan getirisini istiyorsun.
~ The bank buys it and passes everything on: price change and dividends.¦Banka satın alır ve her şeyi aktarır: fiyat değişimi ve temettü.
~ You pay interest on the amount, as if the bank had lent you the money.¦Tutar üzerinden faiz ödersin; banka sana borç vermiş gibi.
~ If the share falls, you pay the fall and the interest.¦Hisse düşerse düşüşü de faizi de ödersin.
> Funds building leverage; investors in markets where buying directly is hard.¦Kaldıraç kuran fonlar; doğrudan alımın zor olduğu piyasalardaki yatırımcılar.
> Holders who want to pass on the risk but keep the share.¦Riski devredip hisseyi elinde tutmak isteyenler.
! No votes, and the bank can ask for more security every day.¦Oy hakkı yoktur; banka her gün ek teminat isteyebilir.
1 The share falls 10% in a quarter. The receiver of the return¦Hisse çeyrekte %10 düşüyor. Getiriyi alan taraf
+ Pays the 10% and the interest¦%10'u ve faizi öder
- Pays only the interest¦Yalnız faizi öder
- Receives 10%¦%10 alır
= Total return includes losses.¦Toplam getiri kaybı da kapsar.
2 A TRS is closest to¦TRS en çok neye benzer?
+ Buying the share with borrowed money¦Borçla hisse almaya
- Buying a call¦Call almaya
- A deposit¦Mevduata
= No floor under the loss, interest on the full amount.¦Kaybın tabanı yoktur, tutarın tamamına faiz ödenir.
3 Interest 42% a year, dividends 3%. The share must rise per quarter to break even by about¦Faiz yılda %42, temettü %3. Başa baş için hisse çeyrekte yaklaşık ne kadar yükselmeli?
+ 9.75%¦%9,75
- 42%¦%42
- 3.75%¦%3,75
= (42 − 3) / 4.¦(42 − 3) / 4.
@var
~ You want to trade how much a share moves, not where it goes.¦Hissenin nereye gittiğini değil, ne kadar oynadığını işlemek istiyorsun.
~ An option does this too, but its delta must be hedged all the time.¦Opsiyon da bunu yapar ama deltası sürekli hedge edilmelidir.
~ The variance swap pays the average of squared daily moves minus an agreed level.¦Varyans swapı, günlük hareketlerin karelerinin ortalaması eksi anlaşılan düzeyi öder.
~ Because of the square, big moves pay more than their share.¦Kare yüzünden büyük hareket payından fazla öder.
~ It can be built from options of all strikes; that sets the price.¦Bütün kullanımlardaki opsiyonlardan kurulabilir; fiyatı da bu belirler.
> Funds selling expected volatility against real one; protection against crashes.¦Beklenen oynaklığı gerçekleşene karşı satan fonlar; çöküşe karşı koruma.
! The seller has no limit: one crash day enters with its square.¦Satanın sınırı yoktur: tek çöküş günü karesiyle girer.
1 What decides the payment?¦Ödemeyi ne belirler?
+ How much the price moved¦Fiyatın ne kadar oynadığı
- Whether it rose¦Yükselip yükselmediği
- The dividend¦Temettü
= Squares have no direction.¦Karenin yönü yoktur.
2 Strike 25, realised 35. Compared with a volatility swap of the same vega, variance pays¦Kullanım 25, gerçekleşen 35. Aynı vegalı oynaklık swapına göre varyans
+ More¦Daha çok öder
- Less¦Daha az öder
- The same¦Aynısını öder
= Convexity: 35² − 25² grows faster than 35 − 25.¦Konveksite: 35² − 25², 35 − 25'ten hızlı büyür.
3 Why is the variance strike usually above the ATM volatility?¦Varyans kullanımı neden çoğu zaman ATM oynaklığın üstündedir?
+ It includes the expensive low strikes (skew)¦Pahalı düşük kullanımları da içerir (skew)
- Banks add a fee¦Bankalar ücret ekler
- Because of dividends¦Temettü yüzünden
= The replicating basket holds many out-of-the-money puts.¦Kopyalayan sepette bol miktarda OTM put vardır.
@opt
~ You think the share will rise but fear a fall.¦Hisse yükselir diyorsun ama düşüşten korkuyorsun.
~ You pay a premium for the right to buy at the strike.¦Kullanımdan alma hakkı için prim ödersin.
~ Above the strike you earn the difference. Below you let it go.¦Kullanımın üstünde farkı kazanırsın. Altında bırakırsın.
~ You need strike plus premium to earn anything.¦Kazanmak için kullanım artı prim gerekir.
~ Time and volatility are what you paid for: both bring chances.¦Ödediğin şey zaman ve oynaklıktır: ikisi de şans getirir.
> Limited-risk views; protection of short positions; building block of all structured notes.¦Riski sınırlı görüşler; açığa satışı korumak; bütün yapılandırılmış ürünlerin parçası.
! Being right is not enough: right too late or too little also loses.¦Haklı olmak yetmez: geç ya da az haklı olmak da kaybettirir.
1 The most the buyer of a call can lose?¦Call alanın en büyük kaybı?
+ The premium¦Prim
- The strike¦Kullanım fiyatı
- No limit¦Sınırsız
= He never has to buy.¦Almak zorunda değildir.
2 Strike 105, premium 5, share ends at 108. Your result¦Kullanım 105, prim 5, hisse 108 bitiyor. Sonucun
+ −2¦−2
- +3¦+3
- −5¦−5
= 3 of payoff minus 5 of premium.¦3 ödeme eksi 5 prim.
3 The share does not move for a month. The call¦Hisse bir ay oynamıyor. Call
+ Loses value (theta)¦Değer kaybeder (theta)
- Keeps its value¦Değerini korur
- Gains¦Kazanır
= A month of chances is gone.¦Bir aylık şans gitti.
@ppn
~ Put part of 100 into a zero-coupon bond that grows back to 100.¦100'ün bir kısmını, yeniden 100'e büyüyen kuponsuz tahvile koy.
~ The rest is the interest you gave up. Buy calls with it.¦Kalan, vazgeçtiğin faizdir. Onunla call al.
~ How many calls you can afford is the participation.¦Kaç call alabildiğin katılım oranıdır.
~ High rates and low volatility make it generous; the opposite makes it poor.¦Yüksek faiz ve düşük oynaklık cömert yapar; tersi cimri.
> Savers who cannot accept a loss but want a share of the rise.¦Kayıp kabul edemeyen ama yükselişten pay isteyen tasarruf sahipleri.
! Protected means: at the end, in this currency, if the issuer is alive.¦Korumalı demek: vade sonunda, bu para biriminde, ihraççı ayaktaysa.
1 What pays for the call?¦Call'un parasını ne öder?
+ The interest you give up¦Vazgeçtiğin faiz
- The bank, as a gift¦Banka, hediye olarak
- Your principal¦Ana paran
= Zero-coupon bond plus call = 100.¦Kuponsuz tahvil artı call = 100.
2 Interest rates fall. The participation of a new note¦Faizler düşüyor. Yeni üründe katılım
+ Falls¦Düşer
- Rises¦Artar
- Stays¦Aynı kalır
= The zero gets more expensive, less is left for calls.¦Kuponsuz pahalanır, call'a az para kalır.
3 The share ends below the start. What did you really lose?¦Hisse başlangıcın altında bitti. Gerçekte ne kaybettin?
+ The interest of a deposit¦Mevduatın faizini
- Nothing at all¦Hiçbir şey
- The fall of the share¦Hissenin düşüşünü
= You get 100, a deposit would have paid more.¦100 alırsın, mevduat daha çok öderdi.
@rvc
~ Invest 100 for a year and get a high coupon.¦100'ü bir yıllığına yatır, yüksek kupon al.
~ In return you sold a put: if the share is below the strike, you must take it.¦Karşılığında put sattın: hisse kullanımın altındaysa onu almak zorundasın.
~ Coupon = interest on the 100 plus the premium of the put.¦Kupon = 100'ün faizi artı put primi.
~ You keep the coupon in any case; your break-even lies below the strike.¦Kupon her durumda senindir; başa başın kullanımın altındadır.
> Investors who expect a quiet or slightly rising share.¦Sakin ya da hafif yükselen hisse bekleyen yatırımcılar.
! Gain limited to the coupon, loss almost as large as the share's.¦Kazanç kuponla sınırlı, kayıp hisseninki kadar büyük olabilir.
1 Which option is inside?¦İçinde hangi opsiyon var?
+ A put you sold¦Sattığın put
- A call you bought¦Aldığın call
- A put you bought¦Aldığın put
= That is the source of the high coupon.¦Yüksek kuponun kaynağı budur.
2 Two shares, same strike. The one with the higher coupon is¦İki hisse, aynı kullanım. Kuponu yüksek olan
+ The more volatile one¦Daha oynak olandır
- The safer one¦Daha güvenli olandır
- The one with no risk¦Risksiz olandır
= Volatile puts are expensive.¦Oynak hissenin put'u pahalıdır.
3 The share doubles. You get¦Hisse iki katına çıkıyor. Alırsın
+ 100 plus the coupon¦100 artı kupon
- 200 plus the coupon¦200 artı kupon
- The shares¦Hisseleri
= You sold protection, you did not buy the rise.¦Koruma sattın, yükselişi almadın.
@dsc
~ Take a share and sell a call on it.¦Bir hisse al, üstüne call sat.
~ The premium is given to you as a lower price.¦Prim sana daha düşük fiyat olarak verilir.
~ Below the cap you behave like a shareholder with a cushion.¦Tavanın altında, yastığı olan bir hisse sahibi gibisin.
~ Above the cap nothing more is paid.¦Tavanın üstünde fazlası ödenmez.
> Investors who think the share will move sideways.¦Hisse yatay gider diyen yatırımcılar.
! The cushion is only the discount. After that you fall with the share.¦Yastık yalnız iskontodur. Sonra hisseyle birlikte düşersin.
1 Where does the discount come from?¦İskonto nereden gelir?
+ From the call you sold¦Sattığın call'dan
- From dividends only¦Yalnız temettüden
- It is a sale¦İndirim kampanyasıdır
= Share minus call.¦Hisse eksi call.
2 A discount certificate has the same payoff as¦İskontolu sertifikanın ödemesi neyle aynıdır?
+ A reverse convertible¦Ters dönüştürülebilirle
- A capital protected note¦Ana para korumalı ürünle
- A long call¦Alınmış call'la
= Share minus call equals cash minus put: put-call parity.¦Hisse eksi call, nakit eksi put'a eşittir: put-call paritesi.
3 The cap is moved up. The discount¦Tavan yukarı alınıyor. İskonto
+ Gets smaller¦Küçülür
- Gets larger¦Büyür
- Stays¦Aynı kalır
= A call further out is cheaper, so you are paid less.¦Uzaktaki call ucuzdur, sana az ödenir.
@aut
~ It starts like a reverse convertible with a barrier: high coupon, sold put.¦Bariyerli ters dönüştürülebilir gibi başlar: yüksek kupon, satılmış put.
~ On each date: share at or above the start, the note pays 100 plus all coupons and ends.¦Her tarihte: hisse başlangıçta ya da üstündeyse ürün 100 artı bütün kuponları öder ve biter.
~ If not, it goes on and the coupon is remembered.¦Değilse sürer, kupon hatırlanır.
~ At the end without a call: above the barrier 100, below it the whole fall.¦Çağrılmadan sona gelirse: bariyerin üstünde 100, altında düşüşün tamamı.
~ So good times are short and bad times are long.¦Yani iyi günler kısa, kötü günler uzundur.
> Investors in low-rate times who want a coupon; banks collecting volatility and correlation.¦Faizin düşük olduğu dönemde kupon isteyen yatırımcılar; oynaklık ve korelasyon toplayan bankalar.
! Below the barrier you lose from 100, not from the barrier.¦Bariyerin altında kaybın bariyerden değil 100'den başlar.
1 The share is at 105 on the first date, trigger 100. What happens?¦İlk tarihte hisse 105, tetik 100. Ne olur?
+ The note ends with 100 plus one coupon¦Ürün 100 artı bir kuponla biter
- It goes on for four years¦Dört yıl sürer
- You get 105¦105 alırsın
= You are paid the coupon, not the rise.¦Kuponu alırsın, yükselişi değil.
2 Never called, barrier 60, the share ends at 59. You get¦Hiç çağrılmadı, bariyer 60, hisse 59 bitti. Alırsın
+ 59¦59
- 99¦99
- 60¦60
= One point under the barrier costs 41, not 1.¦Bariyerin bir puan altı 1 değil 41 kaybettirir.
3 For a fair walk, what is the chance that a yearly autocall is still alive after 2 dates?¦Adil yürüyüşte yıllık autocall'un 2 tarihten sonra hâlâ yaşama olasılığı?
+ 3/8¦3/8
- 1/4¦1/4
- 1/2¦1/2
= Not 1/2 × 1/2: after a first year below the start, the second is also more likely below.¦1/2 × 1/2 değil: ilk yıl altta kalan, ikinci yıl da büyük olasılıkla alttadır.
@rac
~ Agree on a band, for example a rate between 3 and 6.¦Bir bant kararlaştır, örneğin faiz 3 ile 6 arasında.
~ Count the days inside. The coupon is paid for that share of days.¦İçeride geçen günleri say. Kupon o gün oranında ödenir.
~ You sold many small digital options: one for each day.¦Çok sayıda küçük dijital opsiyon sattın: her gün için bir tane.
~ That is why the full coupon is above the market.¦Bu yüzden tam kupon piyasanın üstündedir.
> Investors who expect quiet markets.¦Sakin piyasa bekleyen yatırımcılar.
! In wild markets you hold a long note without a coupon.¦Hareketli piyasada elinde kuponsuz, uzun bir tahvil kalır.
1 60 of 90 days inside, full coupon 3. You get¦90 günün 60'ı içeride, tam kupon 3. Alırsın
+ 2¦2
- 3¦3
- 0¦0
= 3 × 60/90.¦3 × 60/90.
2 Volatility rises. The value of the note¦Oynaklık artıyor. Ürünün değeri
+ Falls¦Düşer
- Rises¦Artar
- Stays¦Aynı kalır
= More days outside the band.¦Bant dışında daha çok gün.
3 The band is made narrower and the full coupon stays. The note is¦Bant daraltılıyor, tam kupon aynı. Ürün
+ Worse for you¦Senin için daha kötü
- Better for you¦Senin için daha iyi
- The same¦Aynı
= Fewer days will count for the same promise.¦Aynı söz için daha az gün sayılır.
@acu
~ You agree to buy a fixed number of shares every period at a price below today.¦Her dönem bugünkünden düşük bir fiyattan sabit sayıda hisse almayı kabul edersin.
~ If the price rises above the knock-out, the deal ends: your cheap purchases stop.¦Fiyat bitiş sınırını aşarsa anlaşma biter: ucuz alımın durur.
~ If the price falls below your purchase price, you must buy double.¦Fiyat alım fiyatının altına düşerse iki katını almak zorundasın.
~ You bought a few knock-out calls and sold twice as many puts.¦Birkaç bitişli call aldın, iki katı put sattın.
> Investors who want to collect a share over time and accept a fall.¦Hisseyi zamanla toplamak isteyen ve düşüşü kabul eden yatırımcılar.
! The amount at risk is all remaining purchases, doubled.¦Riskteki tutar, kalan bütün alımların iki katıdır.
1 The price is below your purchase price. This month you buy¦Fiyat, alım fiyatının altında. Bu ay alırsın
+ Double¦İki katını
- The normal number¦Normal sayıda
- Nothing¦Hiçbir şey
= The gearing works against you.¦Kaldıraç sana karşı çalışır.
2 Your largest gain is limited because¦En büyük kazancın sınırlıdır, çünkü
+ The deal ends when the price is high¦Fiyat yükselince anlaşma biter
- The bank takes a fee¦Banka ücret alır
- Shares cannot rise for long¦Hisse uzun yükselemez
= The knock-out stops the good side only.¦Bitiş sınırı yalnız iyi tarafı durdurur.
3 1,000 shares a month at 90, price now 70, 8 months left. Loss at this price on what is still to come?¦Ayda 1.000 hisse, 90'dan; fiyat 70, 8 ay kaldı. Bu fiyatta, daha gelecek alımların zararı?
+ 320,000¦320.000
- 160,000¦160.000
- 20,000¦20.000
= 8 × 2,000 × 20.¦8 × 2.000 × 20.
`;

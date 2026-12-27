// The quick option formulas, part by part. Blocks: @id; i idea; p part (LaTeX, why it is there); d where it comes from (text, LaTeX); b when it breaks; h memory hook. Fields are split by ¦, English first.
const RAW = String.raw`
@day
i¦Volatility is quoted per year, but you live day by day. Variance adds up over days, so the size of a move grows with the square root of time. One day is one 252nd of a trading year.¦Oynaklık yıllık söylenir, ama sen gün gün yaşarsın. Varyans günler boyunca toplanır, bu yüzden hareketin boyu sürenin kareköküyle büyür. Bir gün, işlem yılının 252'de biridir.
p¦IV¦One standard deviation of the yearly move, in percent.¦Yıllık hareketin bir standart sapması, yüzde olarak.
p¦16¦The root of the number of trading days: √252 = 15.87, rounded to 16.¦İşlem günü sayısının karekökü: √252 = 15.87, yuvarlanmış hali 16.
d¦Variance of a year is 252 daily variances¦Yıllık varyans, 252 günlük varyansın toplamıdır¦\sigma_{yıl}^2=252\,\sigma_{gün}^2
d¦Take the root and solve for the day¦Karekök al, günü yalnız bırak¦\sigma_{gün}=\frac{\sigma_{yıl}}{\sqrt{252}}\approx\frac{IV}{16}
b¦It is always 0.8% too small, which nobody notices. It fails on event days: earnings and central bank days carry far more than one day of variance.¦Hep %0.8 küçük kalır, kimse fark etmez. Olay günlerinde bozulur: bilanço ve merkez bankası günleri bir günlükten çok daha fazla varyans taşır.
h¦16 vol is 1% a day, 32 vol is 2% a day.¦16 vol günde %1, 32 vol günde %2.
@abs
i¦A standard deviation is not the average move. Big days are squared, so they pull it up. The average move without its sign is only about 80% of one sigma.¦Standart sapma ortalama hareket değildir. Büyük günlerin karesi alınır ve onu yukarı çeker. İşaretsiz ortalama hareket, bir sigmanın yalnız %80'i kadardır.
p¦IV¦The yearly volatility in percent.¦Yıllık oynaklık, yüzde.
p¦20¦16 for one day, divided by 0.8 for the average instead of the sigma: 16 / 0.8 = 20.¦Bir gün için 16, sigma yerine ortalama istediğin için bölü 0.8: 16 / 0.8 = 20.
d¦Average size of a normal move¦Normal bir hareketin ortalama boyu¦E|X|=\sqrt{\tfrac{2}{\pi}}\,\sigma\approx0.80\,\sigma
d¦Put the daily sigma in¦Günlük sigmayı yerine koy¦0.80\times\frac{IV}{16}=\frac{IV}{20}
b¦Real markets have more very quiet and very wild days than the normal curve, so the average is a little smaller and the extremes are larger.¦Gerçek piyasada çok sakin ve çok sert günler normal eğriden fazladır; ortalama biraz küçük, uçlar daha büyük çıkar.
h¦One sigma: 16. Average day: 20.¦Bir sigma: 16. Ortalama gün: 20.
@wk
i¦The same idea as the daily rule with 52 weeks in the year.¦Günlük kuralın aynısı, bu kez yılda 52 hafta var.
p¦IV¦The yearly volatility in percent.¦Yıllık oynaklık, yüzde.
p¦7.2¦The root of 52 weeks: 7.21.¦52 haftanın karekökü: 7.21.
d¦One week is 1/52 of a year¦Bir hafta yılın 52'de biridir¦\sqrt{T}=\sqrt{\tfrac1{52}}=\tfrac1{7.21}
d¦So the weekly sigma is¦Buna göre haftalık sigma¦\frac{IV}{7.2}
b¦It treats all weeks alike. A week with an event moves more, a holiday week less.¦Bütün haftaları eşit sayar. Olaylı hafta fazla, tatil haftası az oynar.
h¦A week is a bit more than two days of move: 16 / 7.2 = 2.2, not 5.¦Bir hafta, iki günlük hareketten biraz fazladır: 16 / 7.2 = 2.2; 5 değil.
@A
i¦Everything on this page is measured with one ruler: how far does the price usually go by expiry? That ruler is A.¦Bu sayfadaki her şey tek bir cetvelle ölçülür: fiyat vadeye kadar genelde ne kadar gider? O cetvel A'dır.
p¦S¦Turns a percentage into points of price.¦Yüzdeyi fiyat puanına çevirir.
p¦\sigma¦The yearly volatility as a decimal: 20% is 0.20.¦Yıllık oynaklık, ondalık olarak: %20 yerine 0.20.
p¦\sqrt T¦Shrinks the year to your time. T is in years; the root is there because variances add up, not moves.¦Yılı senin sürene küçültür. T yıl cinsindendir; kök vardır, çünkü toplanan hareketler değil varyanslardır.
d¦Variance over T years¦T yıllık varyans¦\sigma^2\,T
d¦Back to a move, in points¦Harekete geri dön, puan olarak¦A=S\sqrt{\sigma^2T}=S\,\sigma\sqrt T
b¦The true one-sigma move up is S(e^x − 1) with x = σ√T, a bit more than A. The one down is a bit less. Above x = 20% the gap is worth correcting.¦Gerçek bir sigma yukarı hareket S(e^x − 1)'dir (x = σ√T), A'dan biraz fazla. Aşağısı biraz azdır. x %20'yi geçince düzeltmeye değer.
h¦First A, then everything else.¦Önce A, sonra gerisi.
@call
i¦An ATM call wins only when the price goes up, half of the time. The average win, with the losing half counted as zero, is 0.4 of the usual move.¦ATM call yalnız fiyat yükselince, yani yarı yarıya kazanır. Kaybeden yarıyı sıfır sayınca ortalama kazanç, olağan hareketin 0.4 katıdır.
p¦0.4¦The height of the normal curve in the middle, 1/√(2π) = 0.3989. It is also the average of "the positive part" of a standard normal number.¦Normal eğrinin ortadaki yüksekliği, 1/√(2π) = 0.3989. Aynı zamanda standart normal bir sayının "artı kısmının" ortalamasıdır.
p¦D¦Discounts the payoff: you are paid at expiry, you pay today. It is 1 when the rate is zero.¦Ödemeyi bugüne iskonto eder: vadede alırsın, bugün ödersin. Faiz sıfırsa 1'dir.
p¦F\sigma\sqrt T¦The usual move A by expiry, in points, measured from the forward.¦Vadeye kadar olağan hareket A, puan olarak, forwarddan ölçülür.
d¦The payoff at the money is the positive part of the move¦ATM'de ödeme, hareketin artı kısmıdır¦\max(F_T-F,0)\approx A\,\max(Z,0)
d¦Its average is the peak of the bell¦Onun ortalaması çanın tepesidir¦E[\max(Z,0)]=\int_0^\infty z\,\varphi(z)\,dz=\varphi(0)=0.3989
d¦Discount¦İskonto et¦C\approx0.4\,D\,A
b¦Only for a strike at the forward. For large x = σ√T it is slightly too high: by about x²/24, so 1% at x = 50%.¦Yalnız kullanım forwarddayken. Büyük x = σ√T için biraz yüksek kalır: yaklaşık x²/24 kadar, yani x = %50'de %1.
h¦Move times 0.4. A year at 20 vol on 100 costs 8.¦Hareket çarpı 0.4. 100'lük hisse, 20 vol, bir yıl: 8.
@str
i¦A straddle wins in both directions, so its value is the average size of the move, whatever the sign.¦Straddle iki yönde de kazanır; değeri, işarete bakmadan hareketin ortalama boyudur.
p¦0.8¦Two times 0.4: one call and one put. It is also √(2/π), the average size of a normal move.¦İki kere 0.4: bir call, bir put. Aynı zamanda √(2/π), yani normal hareketin ortalama boyu.
p¦D¦The discount factor from expiry to today.¦Vadeden bugüne iskonto çarpanı.
p¦F\sigma\sqrt T¦The usual move A in points.¦Olağan hareket A, puan olarak.
d¦At the forward, call and put cost the same (parity)¦Forwardda call ile put aynı fiyattadır (parite)¦C-P=D(F-K)=0
d¦Add them¦Topla¦R=2C\approx0.8\,D\,A
b¦The same limits as the 0.4 rule: strike at the forward, x below about 50%.¦0.4 kuralıyla aynı sınırlar: kullanım forwardda, x yaklaşık %50'nin altında.
h¦The straddle is the average move, not the one-sigma move.¦Straddle ortalama harekettir, bir sigmalık hareket değil.
@strA
i¦The market shows you a straddle price. Turn the 0.8 rule around and you read the one-sigma move from it, without any model.¦Piyasa sana straddle fiyatını gösterir. 0.8 kuralını ters çevir, modelsiz bir sigmalık hareketi oku.
p¦1.25¦One divided by 0.8. It takes you from the average move to one sigma.¦Bir bölü 0.8. Ortalama hareketten bir sigmaya götürür.
p¦R¦The price of call plus put at the same ATM strike.¦Aynı ATM kullanımda call artı put fiyatı.
p¦D¦Undoes the discounting, because R was paid today.¦R bugün ödendiği için iskontoyu geri alır.
d¦Start from the straddle rule¦Straddle kuralından başla¦R\approx0.8\,D\,A
d¦Solve for A¦A'yı yalnız bırak¦A\approx\frac{1}{0.8}\cdot\frac RD=1.25\,\frac RD
b¦The straddle must be at the forward. If it is off by half a sigma, the straddle contains intrinsic value and A comes out too large.¦Straddle forwardda olmalı. Yarım sigma uzaktaysa içinde içsel değer vardır ve A fazla çıkar.
h¦Straddle 8, sigma 10.¦Straddle 8, sigma 10.
@iv
i¦The ATM price is a straight line in volatility. So you can walk back from the price to the volatility with one division.¦ATM fiyat, oynaklıkta düz bir çizgidir. Bu yüzden fiyattan oynaklığa tek bölmeyle geri dönersin.
p¦2.5¦One divided by 0.4.¦Bir bölü 0.4.
p¦C¦The price of one ATM option. For a straddle use half of it, or 1.25 instead of 2.5.¦Tek ATM opsiyonun fiyatı. Straddle'da yarısını al ya da 2.5 yerine 1.25 kullan.
p¦D F\sqrt T¦Takes out price level, discounting and time, so that only the yearly volatility is left.¦Fiyat düzeyini, iskontoyu ve süreyi çıkarır; geriye yalnız yıllık oynaklık kalır.
d¦Start from the 0.4 rule¦0.4 kuralından başla¦C\approx0.4\,D\,F\,\sigma\sqrt T
d¦Solve for the volatility¦Oynaklığı yalnız bırak¦\sigma\approx\frac{C}{0.4\,D\,F\sqrt T}=\frac{2.5\,C}{D\,F\sqrt T}
b¦Only at the forward. Away from it the premium holds intrinsic value or a thin tail, and the result is wrong.¦Yalnız forwardda. Uzakta prim, içsel değer ya da ince bir kuyruk içerir ve sonuç yanlış çıkar.
h¦Price × 2.5, divided by the price of the stock, divided by the root of time.¦Prim × 2.5, bölü hisse fiyatı, bölü sürenin kökü.
@t4
i¦Four times the time is twice the root, so twice the move and twice the ATM price.¦Dört kat süre, iki kat kök demektir; yani iki kat hareket ve iki kat ATM fiyat.
p¦2¦The root of 4. For any other time ratio take the root of that ratio.¦4'ün karekökü. Başka bir süre oranında o oranın karekökünü al.
p¦C_T¦The ATM price you already know.¦Zaten bildiğin ATM fiyat.
d¦Write both prices with the 0.4 rule¦İki fiyatı da 0.4 kuralıyla yaz¦\frac{C_{4T}}{C_T}=\frac{0.4\,S\sigma\sqrt{4T}}{0.4\,S\sigma\sqrt T}
d¦Everything but the root cancels¦Kök dışında her şey sadeleşir¦=\sqrt4=2
b¦It needs the same volatility for both dates and no carry. With a steep term structure use each date's own volatility.¦İki vadede aynı oynaklık ve sıfır taşıma ister. Vade yapısı dikse her vadenin kendi oynaklığını kullan.
h¦Twice the price buys four times the time.¦İki kat fiyat, dört kat süre alır.
@near
i¦Near the money the call price is a gentle curve. Start at the ATM price, take off half a point for each point of distance, and add back a little for the bend.¦Para çevresinde call fiyatı yumuşak bir eğridir. ATM fiyattan başla, uzaklığın her puanı için yarım puan düş, eğrilik için birazını geri ekle.
p¦D A¦The price unit: discounted usual move. The bracket is in units of A.¦Fiyat birimi: iskontolu olağan hareket. Parantez A birimindedir.
p¦z¦Distance of the strike from the forward in units of A: (K − F) / A.¦Kullanımın forwarda uzaklığı, A birimiyle: (K − F) / A.
p¦0.4¦The ATM price, the starting point.¦ATM fiyat, başlangıç noktası.
p¦-\frac z2¦The slope: at the money the call finishes in the money half of the time, so each point of strike costs half a point.¦Eğim: ATM'de call yarı yarıya parada biter, bu yüzden kullanımın her puanı yarım puan eder.
p¦0.2z^2¦The bend (convexity): half of the bell height 0.4. It keeps the price from falling as fast as a line.¦Eğrilik (konvekslik): çan yüksekliği 0.4'ün yarısı. Fiyatın düz çizgi kadar hızlı düşmesini önler.
d¦Exact price in units of A¦A birimiyle tam fiyat¦u(z)=\varphi(z)-z\,N(-z)
d¦Value, slope and bend at zero¦Sıfırdaki değer, eğim ve eğrilik¦u(0)=0.4,\quad u'(0)=-\tfrac12,\quad u''(0)=0.4
d¦Taylor up to the second term¦İkinci terime kadar Taylor¦u(z)\approx0.4-\tfrac z2+0.2z^2
b¦Good to |z| = 1. Further out the curve bends less than a parabola and the formula turns up again, which is nonsense.¦|z| = 1'e kadar iyidir. Ötesinde eğri parabol kadar kıvrılmaz ve formül yeniden yükselir; bu saçmadır.
h¦0.4, minus half, plus a fifth of the square.¦0.4, eksi yarısı, artı karenin beşte biri.
@wing
i¦An out-of-the-money option is paid only in the tail. Its value is the part of the bell beyond the strike, minus what you must pay to get there.¦OTM opsiyon yalnız kuyrukta ödenir. Değeri, çanın kullanımdan sonraki kısmı eksi oraya varmak için ödediğin kısımdır.
p¦D A¦The price unit: discounted usual move.¦Fiyat birimi: iskontolu olağan hareket.
p¦\varphi(z)¦The average size of the moves beyond the strike, spread over all cases.¦Kullanımın ötesindeki hareketlerin, bütün durumlara yayılmış ortalama boyu.
p¦z\,N(-z)¦The distance z that you give up each time, multiplied by the chance N(−z) of getting there.¦Her seferinde vazgeçtiğin z uzaklığı, oraya varma olasılığı N(−z) ile çarpılmış.
d¦The payoff in units of A¦A birimiyle ödeme¦\max(Z-z,0)
d¦Average over the tail¦Kuyruk üzerinden ortalama¦\int_z^\infty(t-z)\varphi(t)\,dt=\varphi(z)-z\,N(-z)
d¦Learn the table instead of the integral¦İntegral yerine tabloyu ezberle¦0:0.40\quad\tfrac12:0.20\quad1:0.083\quad1\tfrac12:0.029\quad2:0.0085
b¦It assumes a symmetric bell. The lognormal model gives upside calls more and downside puts less, and the market adds skew on top.¦Simetrik bir çan varsayar. Lognormal model yukarı call'lara fazla, aşağı putlara az verir; piyasa üstüne bir de skew ekler.
h¦40, 20, 8, 3, 1: every half sigma cuts the price to less than half.¦40, 20, 8, 3, 1: her yarım sigma fiyatı yarının altına indirir.
@one
i¦One sigma away an option costs about a fifth of the ATM option. It is one line of the wing table that you use all the time.¦Bir sigma uzaktaki opsiyon, ATM opsiyonun yaklaşık beşte biri eder. Kanat tablosunun en çok kullandığın satırıdır.
p¦C_{ATM}¦The price of the ATM option of the same expiry.¦Aynı vadenin ATM opsiyon fiyatı.
p¦5¦0.40 / 0.083 = 4.8, rounded to 5.¦0.40 / 0.083 = 4.8, yuvarlanmış hali 5.
d¦Two lines of the table¦Tablodan iki satır¦u(0)=0.399,\quad u(1)=0.0833
d¦Divide¦Böl¦\frac{0.0833}{0.399}=0.21\approx\frac15
b¦A lognormal call one sigma up costs 10 to 20% more, a put one sigma down that much less. Skew usually reverses this in equities.¦Bir sigma yukarıdaki lognormal call %10-20 daha pahalı, aşağıdaki put o kadar ucuzdur. Hissede skew genelde bunu tersine çevirir.
h¦One sigma, one fifth.¦Bir sigma, beşte bir.
@strg
i¦A strangle one sigma out on both sides is two wing options, each a fifth of the ATM option. So it is a fifth of the straddle.¦İki yanda bir sigma uzaktaki strangle, her biri ATM opsiyonun beşte biri olan iki kanattır. Yani straddle'ın beşte biridir.
p¦R¦The ATM straddle of the same expiry.¦Aynı vadenin ATM straddle'ı.
p¦5¦The same fifth as for one wing option.¦Tek kanattaki beşte birin aynısı.
d¦Two wings¦İki kanat¦2\times\frac{C_{ATM}}5
d¦Two ATM options are one straddle¦İki ATM opsiyon bir straddle eder¦=\frac{R}{5}
b¦The errors of the two sides cancel in the model, so it is better than the one-sided rule. Skew and smile still change it.¦İki yanın hataları modelde birbirini götürür, bu yüzden tek yanlı kuraldan iyidir. Skew ve smile yine değiştirir.
h¦Straddle 10, one-sigma strangle 2.¦Straddle 10, bir sigmalık strangle 2.
@csp
i¦A narrow call spread is almost a bet: it pays the full width above and nothing below. So its price is the width times the chance.¦Dar bir call spread neredeyse bir bahistir: üstte tam genişliği öder, altta hiçbir şey. Fiyatı, genişlik çarpı olasılıktır.
p¦w¦The width, the most the spread can pay.¦Genişlik; spread'in ödeyebileceği en yüksek tutar.
p¦D¦The discount factor.¦İskonto çarpanı.
p¦P(S_T>K_{mid})¦The chance of finishing above the middle strike. In the middle the half-paid cases balance out.¦Ortadaki kullanımın üstünde bitme olasılığı. Ortada, yarım ödenen durumlar birbirini dengeler.
d¦Each small step of strike is worth the chance above it¦Kullanımın her küçük adımı, üstünde bitme olasılığı kadar eder¦-\frac{\partial C}{\partial K}=D\,P(S_T>K)
d¦Add the steps from K to K + w¦K'dan K + w'ye adımları topla¦C(K)-C(K+w)\approx w\,D\,P(S_T>K_{mid})
b¦The width must be small against A, about a third or less. For wide spreads price both legs.¦Genişlik A'ya göre küçük olmalı, yaklaşık üçte biri ya da azı. Geniş spread'de iki bacağı ayrı fiyatla.
h¦Price over width is the probability.¦Fiyat bölü genişlik, olasılıktır.
@fly
i¦A tight butterfly pays only if the price lands on its strike. Its price is the area of a small triangle times the density there.¦Sıkı bir butterfly yalnız fiyat onun kullanımına düşerse öder. Fiyatı, küçük bir üçgenin alanı çarpı oradaki yoğunluktur.
p¦w^2¦The area of the payoff triangle: base 2w, height w, half of the product.¦Ödeme üçgeninin alanı: taban 2w, yükseklik w, çarpımın yarısı.
p¦\varphi(z)¦The height of the bell at that distance: 0.4 at the money, 0.24 at one sigma.¦O uzaklıkta çanın yüksekliği: ATM'de 0.4, bir sigmada 0.24.
p¦A¦Spreads the bell over points of price: a wider market means less chance for each point.¦Çanı fiyat puanlarına yayar: piyasa genişse her puana düşen olasılık azalır.
p¦D¦The discount factor.¦İskonto çarpanı.
d¦Density per point of price¦Fiyatın puanı başına yoğunluk¦f(K)\approx\frac{\varphi(z)}{A}
d¦Area times density, discounted¦Alan çarpı yoğunluk, iskontolu¦D\cdot w^2\cdot\frac{\varphi(z)}{A}
b¦The wings must be close compared with A. For wide flies the bell is not flat over the triangle.¦Kanatlar A'ya göre yakın olmalı. Geniş butterfly'da çan, üçgen boyunca düz değildir.
h¦Double the wings, four times the price.¦Kanadı ikiye katla, fiyat dört katına çıkar.
@itm
i¦An in-the-money option is a forward position plus insurance. The insurance is the out-of-the-money option on the same strike.¦ITM opsiyon, bir forward pozisyon artı sigortadır. Sigorta, aynı kullanımdaki OTM opsiyondur.
p¦D(F-K)¦Intrinsic value on the forward: what you are ahead already.¦Forward üzerinden içsel değer: şimdiden önde olduğun kısım.
p¦P_{OTM}¦The put on the same strike, read from the wing table. It is all the time value there is.¦Aynı kullanımdaki put, kanat tablosundan okunur. Zaman değerinin tamamı budur.
d¦Put-call parity¦Put-call paritesi¦C-P=D(F-K)
d¦Move the put over¦Put'u karşıya geçir¦C=D(F-K)+P_{OTM}
b¦Parity itself is exact for European options. The error comes only from the wing table used for the put.¦Parite, Avrupa tipinde tam eşitliktir. Hata yalnız put için kullanılan kanat tablosundan gelir.
h¦Never price an ITM option directly. Price the other side.¦ITM opsiyonu doğrudan fiyatlama. Karşı tarafı fiyatla.
@cal
i¦A calendar buys the long date and sells the short one. At the money both are 0.4 of their moves, so only the roots of time differ.¦Takvim spreadi uzun vadeyi alır, kısayı satar. ATM'de ikisi de hareketinin 0.4 katıdır; fark yalnız sürelerin kökündedir.
p¦0.4\,S\sigma¦The ATM price for one full year.¦Tam bir yıllık ATM fiyat.
p¦\sqrt{T_2}-\sqrt{T_1}¦The roots are subtracted, not the times. √ first, then minus.¦Süreler değil, kökler çıkarılır. Önce √, sonra eksi.
d¦Price each leg¦Her bacağı fiyatla¦0.4\,S\sigma\sqrt{T_2}\quad\text{ve}\quad0.4\,S\sigma\sqrt{T_1}
d¦Subtract¦Çıkar¦0.4\,S\sigma\left(\sqrt{T_2}-\sqrt{T_1}\right)
b¦It uses one volatility for both dates. In practice each leg has its own, and the difference matters more than the time.¦İki vade için tek oynaklık kullanır. Gerçekte her bacağın kendi oynaklığı vardır ve bu fark süreden önemlidir.
h¦Root first, then subtract.¦Önce kök, sonra çıkarma.
@datm
i¦At the forward the call delta is a little above a half, because a rise in percent adds more points than a fall takes away.¦Forwardda call deltası yarımın biraz üstündedir; çünkü yüzde olarak yükseliş, düşüşün aldığından fazla puan ekler.
p¦0.5¦Up or down is an even chance.¦Yukarı ya da aşağı, eşit şans.
p¦0.2¦Half of the bell height 0.4, because d₁ is x / 2 at the forward.¦Çan yüksekliği 0.4'ün yarısı, çünkü forwardda d₁ = x / 2'dir.
p¦\sigma\sqrt T¦The volatility over the whole life, called x. More of it, more skew of the lognormal bell.¦Bütün ömrün oynaklığı, x. Arttıkça lognormal çan daha çok yatar.
d¦At the forward the log term is zero¦Forwardda logaritma sıfırdır¦d_1=\frac{\ln(F/K)}{x}+\frac x2=\frac x2
d¦N near zero is a line with slope 0.4¦N, sıfır çevresinde eğimi 0.4 olan bir çizgidir¦N(d)\approx0.5+0.4\,d
d¦Put them together¦Birleştir¦\Delta\approx0.5+0.4\cdot\tfrac x2=0.5+0.2\,x
b¦Forward delta, strike at the forward. With a dividend or foreign rate multiply by e^(−qT).¦Forward delta, kullanım forwardda. Temettü ya da yabancı faiz varsa e^(−qT) ile çarp.
h¦A year at 20 vol: 54 delta, not 50.¦20 vol, bir yıl: 54 delta, 50 değil.
@dprm
i¦Price and delta of an ATM option hold the same x, so you can read one from the other.¦ATM opsiyonun fiyatı ve deltası aynı x'i taşır; birini ötekinden okursun.
p¦0.5¦The even chance.¦Eşit şans.
p¦\frac{C}{DF}¦The premium as a share of the forward: about 0.4 x.¦Primin forwarda oranı: yaklaşık 0.4 x.
p¦2¦Half of it, because delta needs 0.2 x and the premium is 0.4 x.¦Yarısı alınır, çünkü delta 0.2 x ister, prim ise 0.4 x'tir.
d¦The exact ATM price¦Tam ATM fiyat¦\frac{C}{DF}=N\!\left(\tfrac x2\right)-N\!\left(-\tfrac x2\right)=2N\!\left(\tfrac x2\right)-1
d¦Solve for N, which is the delta¦N'yi yalnız bırak; o, deltadır¦\Delta=0.5+\frac{C}{2DF}
b¦At the forward this is not even an approximation, it is exact. Away from the forward it does not hold.¦Forwardda yaklaşık bile değil, tam eşitliktir. Forward dışında geçmez.
h¦Premium 8%: delta 54.¦Prim %8: delta 54.
@dany
i¦Delta falls along the normal curve as the strike moves away. Near the money the curve is a line with slope 0.4.¦Kullanım uzaklaştıkça delta normal eğri boyunca düşer. Para çevresinde bu eğri, eğimi 0.4 olan bir çizgidir.
p¦0.5¦The middle of the curve.¦Eğrinin ortası.
p¦0.4¦The steepness of N at zero, the height of the bell again.¦N'nin sıfırdaki dikliği; yine çanın yüksekliği.
p¦d_1¦Distance in sigmas with the lognormal shift: about x / 2 − z. Positive means in the money.¦Lognormal kaymalı uzaklık, sigma cinsinden: yaklaşık x / 2 − z. Artıysa opsiyon paradadır.
d¦d₁ in simple distance¦Düz uzaklıkla d₁¦d_1\approx\frac{F-K}{A}+\frac x2=\frac x2-z
d¦Line through the middle of N¦N'nin ortasından geçen çizgi¦\Delta=N(d_1)\approx0.5+0.4\,d_1
b¦Beyond |d₁| = 0.7 the curve flattens and the line overshoots. Use the anchors: 25, 16, 10, 5 delta at 0.67, 1, 1.28, 1.65 sigma.¦|d₁| = 0.7'nin ötesinde eğri yatıklaşır, çizgi fazla gider. Çıpaları kullan: 0.67, 1, 1.28, 1.65 sigmada 25, 16, 10, 5 delta.
h¦Each tenth of a sigma is 4 delta.¦Sigmanın her onda biri 4 deltadır.
@pitm
i¦The chance to finish above the forward is a little below a half, the mirror of the delta. A lognormal price has its middle below its average.¦Forwardın üstünde bitme şansı yarımın biraz altındadır; deltanın aynasıdır. Lognormal fiyatın ortancası ortalamasının altındadır.
p¦0.5¦The even chance.¦Eşit şans.
p¦-0.2\,\sigma\sqrt T¦The same shift as in delta, with the other sign: d₂ is −x / 2.¦Deltadaki kaymanın aynısı, ters işaretle: d₂ = −x / 2.
d¦At the forward¦Forwardda¦d_2=d_1-x=-\frac x2
d¦Chance above the strike¦Kullanımın üstünde bitme olasılığı¦N(d_2)\approx0.5+0.4\,d_2=0.5-0.2\,x
b¦This is the chance in the pricing model, without the drift investors expect.¦Bu, fiyatlama modelindeki olasılıktır; yatırımcının beklediği getiriyi içermez.
h¦Delta 54, chance 46: the gap is x times 0.4.¦Delta 54, olasılık 46: fark x çarpı 0.4.
@k25
i¦A 25-delta call sits where a quarter of the bell is left above it. That point is 0.67 sigma from the middle.¦25 deltalık call, çanın dörtte birinin üstte kaldığı yerdedir. Bu nokta ortadan 0.67 sigma uzaktadır.
p¦F¦The forward, the middle of the bell.¦Forward, çanın ortası.
p¦0.67¦The z value with 25% above it. For 16 delta use 1, for 10 delta 1.28.¦Üstünde %25 bırakan z değeri. 16 delta için 1, 10 delta için 1.28.
p¦\sigma\sqrt T¦Turns sigmas into a percentage of the price.¦Sigmayı fiyatın yüzdesine çevirir.
d¦The condition¦Koşul¦N(d_1)=0.25\ \Rightarrow\ d_1=-0.6745
d¦Solve for the strike and keep the first term¦Kullanımı yalnız bırak, ilk terimi tut¦K=F\,e^{0.6745x+x^2/2}\approx F(1+0.67\,x)
b¦The left-out part is about 0.7 x² of the price: nothing for a month, 3% for x = 20%.¦Atlanan kısım fiyatın yaklaşık 0.7 x² kadarıdır: bir ayda önemsiz, x = %20'de %3.
h¦25 delta, two thirds of a sigma.¦25 delta, sigmanın üçte ikisi.
@touch
i¦A path that ends beyond a level must have touched it. After touching, it is an even bet whether it ends beyond or comes back. So touching is twice as likely.¦Bir seviyenin ötesinde biten yol ona mutlaka dokunmuştur. Dokunduktan sonra ötede bitmek ya da geri dönmek yarı yarıyadır. Yani dokunma iki kat olasıdır.
p¦2¦For every path that touches and stays beyond, there is a mirrored path that touches and comes back.¦Dokunup ötede kalan her yol için, dokunup geri dönen bir ayna yol vardır.
p¦P(\text{beyond})¦The chance to finish beyond the level, close to the delta of an option struck there.¦Seviyenin ötesinde bitme olasılığı; orada kullanımı olan opsiyonun deltasına yakın.
d¦Mirror principle¦Ayna ilkesi¦P(\text{dokun, geri dön})=P(\text{dokun, ötede bit})
d¦Add both¦İkisini topla¦P(\text{dokun})=2\,P(\text{ötede bit})
b¦Needs no drift and constant watching. If you look only once a day, some touches are missed and the chance is lower.¦Sürüklenme olmamasını ve sürekli izlemeyi ister. Günde bir bakıyorsan bazı dokunuşları kaçırırsın, olasılık düşer.
h¦A 16-delta strike gets touched about one time in three.¦16 deltalık kullanıma yaklaşık üçte bir dokunulur.
@digi
i¦A digital pays a fixed amount if the price finishes above the strike. It is the pure probability, multiplied by the payout.¦Dijital opsiyon, fiyat kullanımın üstünde biterse sabit tutar öder. Saf olasılıktır, ödemeyle çarpılır.
p¦Q¦The fixed payout.¦Sabit ödeme.
p¦D¦The discount factor.¦İskonto çarpanı.
p¦0.5-0.4\left(z+\tfrac x2\right)¦The chance to finish above: an even chance, minus 4 points for each tenth of a sigma, with the small lognormal shift x / 2.¦Üstte bitme olasılığı: eşit şans, eksi sigmanın her onda biri için 4 puan; küçük lognormal kayma x / 2 ile.
d¦The chance in the model¦Modeldeki olasılık¦N(d_2),\quad d_2\approx-z-\tfrac x2
d¦The line through the middle of N¦N'nin ortasından geçen çizgi¦N(d_2)\approx0.5-0.4\left(z+\tfrac x2\right)
b¦Only within about 0.7 sigma of the forward. The market price also holds the slope of the smile, which can add or take away several points.¦Yalnız forwarda yaklaşık 0.7 sigma yakınken. Piyasa fiyatında smile'ın eğimi de vardır; birkaç puan ekleyip çıkarabilir.
h¦ATM digital: a bit under half of the payout.¦ATM dijital: ödemenin yarısının biraz altı.
@pprob
i¦You paid the average move. Most days are smaller than average, a few are much larger. So the buyer of a straddle loses more often than he wins, at a fair price.¦Ortalama hareketi ödedin. Çoğu sonuç ortalamadan küçük, birkaçı çok büyüktür. Bu yüzden straddle alan, adil fiyatta bile kazandığından sık kaybeder.
p¦0.8¦The break-even distance in sigmas: the straddle costs 0.8 A.¦Sigma cinsinden başa baş uzaklığı: straddle 0.8 A eder.
p¦2N(-0.8)¦Both tails beyond the break-even points.¦Başa baş noktalarının ötesindeki iki kuyruk.
d¦You win if the move is larger than the price¦Hareket fiyattan büyükse kazanırsın¦|Z|>0.8
d¦Both tails¦İki kuyruk¦2N(-0.8)=2\times0.212=0.42
b¦Fat tails make it lower still: more small moves, fewer but bigger winners. It says nothing about the average result, which is zero at a fair price.¦Kalın kuyruk bunu daha da düşürür: daha çok küçük hareket, az ama büyük kazanç. Ortalama sonuç hakkında bir şey söylemez; adil fiyatta o sıfırdır.
h¦Straddle buyer: 42 wins, 58 losses.¦Straddle alan: 42 kazanç, 58 kayıp.
@gamma
i¦Delta has to travel from 0 to 1 while the price crosses the usual range. The narrower the range, the faster the trip: that speed is gamma.¦Fiyat olağan aralığı geçerken delta 0'dan 1'e gitmek zorundadır. Aralık darsa yolculuk hızlıdır; bu hız gammadır.
p¦0.4\,e^{-z^2/2}¦The height of the bell at the strike: 0.4 at the money, 0.24 at one sigma, 0.05 at two.¦Kullanımda çanın yüksekliği: ATM'de 0.4, bir sigmada 0.24, iki sigmada 0.05.
p¦A¦The usual move in points. A small A (little time, low volatility) makes gamma large.¦Olağan hareket, puan. Küçük A (az süre, düşük oynaklık) gammayı büyütür.
d¦Delta is N of the distance¦Delta, uzaklığın N'sidir¦\Delta=N\!\left(\tfrac{S-K}{A}+\dots\right)
d¦Its slope: the bell divided by the ruler¦Onun eğimi: çan bölü cetvel¦\Gamma=\frac{\varphi(z)}{A}
b¦The exact formula uses d₁, not z, and S σ√T. The gap grows in the wings when σ√T is large.¦Tam formül z değil d₁ ve S σ√T kullanır. σ√T büyükken kanatlarda fark büyür.
h¦Bell over ruler.¦Çan bölü cetvel.
@gprm
i¦At the money price and gamma are both made of A, one with A on top and one with A below. Their product is therefore a constant.¦ATM'de fiyat da gamma da A'dan yapılmıştır; birinde A üstte, ötekinde altta. Bu yüzden çarpımları sabittir.
p¦0.16¦0.4 times 0.4: one from the price, one from the gamma.¦0.4 çarpı 0.4: biri fiyattan, biri gammadan.
p¦C¦The ATM option price.¦ATM opsiyon fiyatı.
d¦Two rules¦İki kural¦C=0.4\,A,\qquad\Gamma=\frac{0.4}{A}
d¦Multiply, A cancels¦Çarp, A sadeleşir¦C\cdot\Gamma=0.16
b¦ATM and zero carry only. Take the price of one option, not of the straddle.¦Yalnız ATM ve sıfır taşıma. Straddle'ın değil, tek opsiyonun fiyatını al.
h¦Cheap ATM option, big gamma.¦Ucuz ATM opsiyon, büyük gamma.
@vega
i¦The option price at the money is a line in volatility. Vega is the slope of that line for one point of IV.¦ATM opsiyon fiyatı oynaklıkta bir çizgidir. Vega, bir IV puanı için bu çizginin eğimidir.
p¦0.4¦The ATM share of the move.¦Hareketin ATM payı.
p¦S\sqrt T¦What one unit of volatility is worth in points over this time.¦Bir birim oynaklığın bu sürede puan karşılığı.
p¦100¦One point of IV is 0.01, not 1.¦Bir IV puanı 1 değil 0.01'dir.
p¦e^{-z^2/2}¦Fades out away from the money: 1 at the money, 0.61 at one sigma, 0.14 at two.¦Paradan uzaklaştıkça söner: ATM'de 1, bir sigmada 0.61, iki sigmada 0.14.
d¦At the money¦ATM'de¦C=0.4\,S\,\sigma\sqrt T
d¦Slope in σ, per point¦σ'ya göre eğim, puan başına¦\nu=\frac{\partial C}{\partial\sigma}\cdot\frac1{100}=\frac{0.4\,S\sqrt T}{100}
b¦Volatility itself is not in the ATM formula: ATM vega hardly changes with IV. In the wings it does, that is vomma.¦ATM formülünde oynaklığın kendisi yoktur: ATM vega IV ile neredeyse değişmez. Kanatlarda değişir; bu vommadır.
h¦100 stock, one year: 0.40. A quarter: 0.20.¦100'lük hisse, bir yıl: 0.40. Üç ay: 0.20.
@vprm
i¦If the ATM price is a line through zero, the slope is price over volatility.¦ATM fiyat sıfırdan geçen bir çizgiyse, eğimi fiyat bölü oynaklıktır.
p¦C¦The ATM price.¦ATM fiyat.
p¦IV¦The volatility in points: use 20, not 0.20.¦Oynaklık, puan olarak: 0.20 değil 20 yaz.
d¦Price is a line through the origin¦Fiyat, başlangıçtan geçen bir çizgidir¦C=\nu\times IV
d¦Solve for vega¦Vegayı yalnız bırak¦\nu=\frac{C}{IV}
b¦Only at the money. A wing option is not proportional to IV: at half the volatility it is worth far less than half.¦Yalnız ATM'de. Kanat opsiyonu IV ile orantılı değildir: yarı oynaklıkta yarısından çok daha az eder.
h¦Option at 4, vol 20: each point is 0.20.¦Opsiyon 4, vol 20: her puan 0.20.
@theta
i¦Theta is the rent you pay for gamma. Each day you pay exactly what a one-sigma day would earn you.¦Theta, gamma için ödediğin kiradır. Her gün, bir sigmalık bir günün sana kazandıracağı kadar ödersin.
p¦\tfrac12\Gamma h^2¦What a hedged option earns when the price moves by h.¦Fiyat h kadar oynayınca hedge'li opsiyonun kazancı.
p¦h¦One sigma for one calendar day: S × IV / 1911, because √365 × 100 = 1911.¦Bir takvim günü için bir sigma: S × IV / 1911, çünkü √365 × 100 = 1911.
p¦-¦Time takes the money that movement gives.¦Hareketin verdiğini zaman alır.
d¦Black-Scholes with zero rates¦Sıfır faizle Black-Scholes¦\Theta+\tfrac12\sigma^2S^2\,\Gamma=0
d¦For one day¦Bir gün için¦\Theta_{gün}=-\tfrac12\Gamma\left(\tfrac{S\sigma}{\sqrt{365}}\right)^2
b¦Interest and dividends are left out. With TRY rates they can be larger than the gamma rent itself.¦Faiz ve temettü dışarıdadır. TL faiziyle bunlar gamma kirasından büyük olabilir.
h¦Theta is minus gamma times half a day squared.¦Theta, eksi gamma çarpı günlük hareketin karesinin yarısı.
@tprm
i¦The ATM price grows with the root of time. A root loses half a percent for each percent of its time.¦ATM fiyat sürenin köküyle büyür. Kök, sürenin her yüzde biri için yüzde yarım kaybeder.
p¦C¦The premium that melts.¦Eriyen prim.
p¦n¦Days left, in the same kind of days as theta.¦Kalan gün; theta ile aynı gün türünden.
p¦2¦Comes from the root: the slope of √n is 1 / (2√n).¦Kökten gelir: √n'nin eğimi 1 / (2√n)'dir.
d¦Price as a function of days¦Günlere göre fiyat¦C=c\,\sqrt n
d¦Lose one day¦Bir gün kaybet¦\Theta=-\frac{c}{2\sqrt n}=-\frac{C}{2n}
b¦ATM, no carry. In the last days the one-day step is no longer small: with 2 days left it takes 29%, not 25%.¦ATM, sıfır taşıma. Son günlerde bir günlük adım küçük sayılmaz: 2 gün kala %25 değil %29 alır.
h¦30 days left: one sixtieth of the premium tonight.¦30 gün kaldıysa bu gece primin altmışta biri gider.
@move
i¦Theta is the bill, gamma pays it. The move at which they are equal is one sigma of a day, whatever the strike.¦Theta fatura, gamma onu öder. Eşit oldukları hareket, kullanım ne olursa olsun günün bir sigmasıdır.
p¦S¦Turns percent into points.¦Yüzdeyi puana çevirir.
p¦IV¦Volatility in points, for example 20.¦Oynaklık, puan olarak; örneğin 20.
p¦1911¦100 to turn points into a decimal, times √365 = 19.11 for one calendar day.¦Puanı ondalığa çeviren 100, çarpı bir takvim günü için √365 = 19.11.
d¦Bill equals income¦Fatura eşittir gelir¦\tfrac12\Gamma h^2=-\Theta=\tfrac12\Gamma S^2\sigma^2\tfrac1{365}
d¦Gamma cancels¦Gamma sadeleşir¦h=\frac{S\sigma}{\sqrt{365}}
b¦Use 1587 (√252) if your theta is per trading day. With interest the bill has a second part that no move pays for.¦Thetan iş günü başınaysa 1587 (√252) kullan. Faiz varsa faturanın, hareketin ödemediği ikinci bir kısmı olur.
h¦You need a one-sigma day, every day.¦Her gün bir sigmalık gün gerekir.
@lev
i¦You control half a share for a small premium. Leverage is the value you control over the money you paid.¦Küçük bir primle yarım hisseyi yönetirsin. Kaldıraç, yönettiğin değer bölü ödediğin paradır.
p¦1.25¦Delta over the 0.4 of the price: 0.5 / 0.4.¦Delta bölü fiyattaki 0.4: 0.5 / 0.4.
p¦\sigma\sqrt T¦The premium as a share of the price is 0.4 of this. Little time or low volatility means a cheap option and high leverage.¦Primin fiyata oranı bunun 0.4 katıdır. Az süre ya da düşük oynaklık, ucuz opsiyon ve yüksek kaldıraç demektir.
d¦Percent change of the option per percent of the stock¦Hissenin yüzdesi başına opsiyonun yüzdesi¦\lambda=\frac{\Delta S}{C}
d¦Put the ATM rules in¦ATM kurallarını koy¦\frac{0.5\,S}{0.4\,S\,x}=\frac{1.25}{x}
b¦Delta is a bit above 0.5, so the truth is higher by about 0.5. Leverage works in both directions.¦Delta 0.5'in biraz üstündedir, doğrusu yaklaşık 0.5 fazladır. Kaldıraç iki yönde de çalışır.
h¦x of 10%: twelve and a half times.¦x %10 ise on iki buçuk kat.
@rho
i¦With a call you pay the strike later. Higher rates make "later" more valuable, but only if you end up paying at all.¦Call'da kullanımı sonra ödersin. Faiz yükselince "sonra" değerlenir; ama yalnız gerçekten ödersen.
p¦K¦The money you pay late, or receive late with a put.¦Geç ödediğin para; put'ta geç aldığın para.
p¦T¦How long you keep it, in years.¦Ne kadar süre elinde tuttuğun, yıl.
p¦P(ITM)¦The chance that you exercise: about a half at the money.¦Kullanma olasılığın: ATM'de yaklaşık yarım.
p¦\pm\frac1{100}¦Plus for calls, minus for puts; per one point of interest.¦Call'da artı, put'ta eksi; bir faiz puanı başına.
d¦The strike part of the price¦Fiyatın kullanım kısmı¦-K\,e^{-rT}\,N(d_2)
d¦Slope in r, per point¦r'ye göre eğim, puan başına¦\rho=\frac{K\,T\,D\,N(d_2)}{100}
b¦Discounting (D) is left out, which matters when r T is above 10%. Then multiply by D.¦İskonto (D) dışarıda; r T %10'u geçince önemlidir. O zaman D ile çarp.
h¦Half the strike, borrowed for T.¦Kullanımın yarısı, T süresince borç.
@gv
i¦Gamma and vega are the same bell with different rulers. Once you have one, multiply to get the other.¦Gamma ile vega aynı çandır, cetvelleri farklıdır. Birini bulunca çarpıp ötekine geçersin.
p¦\Gamma¦The bell over A.¦Çan bölü A.
p¦S^2¦Gamma is per point squared; this takes it back to money.¦Gamma, puanın karesi başınadır; bu onu paraya çevirir.
p¦\sigma T¦How much variance one more unit of volatility adds over the life.¦Bir birim fazla oynaklığın ömür boyunca eklediği varyans.
p¦100¦Per point of IV.¦IV puanı başına.
d¦Gamma and vega side by side¦Gamma ve vega yan yana¦\Gamma=\frac{\varphi}{S\sigma\sqrt T},\qquad\nu=\frac{S\varphi\sqrt T}{100}
d¦Divide¦Böl¦\frac{\nu}{\Gamma}=\frac{S^2\sigma T}{100}
b¦Exact in the model for every strike with zero carry. It fails only when the smile moves with the price.¦Sıfır taşımayla modelde her kullanımda tamdır. Yalnız smile fiyatla birlikte oynarsa bozulur.
h¦Short dates are gamma, long dates are vega: T decides.¦Kısa vade gamma, uzun vade vega: kararı T verir.
@vanna
i¦If volatility rises, far strikes come closer in sigmas, so their delta moves toward a half. Vanna is the speed of that.¦Oynaklık artınca uzak kullanımlar sigma cinsinden yaklaşır ve deltaları yarıma doğru gider. Vanna bunun hızıdır.
p¦\varphi(z)¦The bell height at the strike.¦Kullanımda çanın yüksekliği.
p¦z¦The distance. At the money it is zero and so is vanna. The sign tells the direction.¦Uzaklık. ATM'de sıfırdır, vanna da sıfırdır. İşareti yönü söyler.
p¦IV¦A point is a small change at 40 vol and a big one at 10.¦Bir puan 40 vol'de küçük, 10 vol'de büyük bir değişimdir.
d¦Distance shrinks when σ grows¦σ büyüyünce uzaklık kısalır¦\frac{\partial z}{\partial\sigma}=-\frac z\sigma
d¦Delta follows with the bell¦Delta çan kadar izler¦\frac{\partial\Delta}{\partial\sigma}=\varphi(z)\,\frac z\sigma
b¦The exact form has d₂ instead of −z. Close to the money the small shift x / 2 matters, so the quick value is poor there.¦Tam formülde −z yerine d₂ vardır. Paraya yakınken küçük kayma x / 2 önem kazanır; orada pratik değer zayıftır.
h¦Vol up: every delta walks toward 50.¦Vol artar: bütün deltalar 50'ye yürür.
@vomma
i¦A wing option gains vega when volatility rises, because the wing moves closer. An ATM option does not.¦Oynaklık artınca kanat opsiyonu vega kazanır, çünkü kanat yaklaşır. ATM opsiyon kazanmaz.
p¦\nu¦The vega you have now.¦Şu anki vega.
p¦z^2¦Zero at the money, 1 at one sigma, 4 at two. Squared, so both wings gain.¦ATM'de sıfır, bir sigmada 1, ikide 4. Karesi alındığı için iki kanat da kazanır.
p¦IV¦Makes the change relative to the level of volatility.¦Değişimi oynaklığın düzeyine oranlar.
d¦Vega holds the factor e^(−z²/2)¦Vegada e^(−z²/2) çarpanı vardır¦\nu\propto e^{-z^2/2}
d¦z shrinks as σ grows¦σ büyüdükçe z küçülür¦\frac{\partial\nu}{\partial\sigma}=\nu\,z\cdot\frac z\sigma=\frac{\nu z^2}{\sigma}
b¦The exact factor is d₁ d₂, which is slightly negative at the money. Good from about one sigma out.¦Tam çarpan d₁ d₂'dir; ATM'de çok az eksidir. Bir sigmadan sonra iyidir.
h¦Wings are long the volatility of volatility.¦Kanatlar, oynaklığın oynaklığına uzundur.
@charm
i¦Time passing is like volatility falling: far strikes drift further away in sigmas, and their delta fades.¦Zamanın geçmesi oynaklığın düşmesi gibidir: uzak kullanımlar sigma cinsinden uzaklaşır, deltaları söner.
p¦\varphi(z)\,z¦The same piece as in vanna: bell times distance.¦Vannadaki parçanın aynısı: çan çarpı uzaklık.
p¦2n¦One day is 1/n of the time, and the root halves it.¦Bir gün sürenin 1/n'sidir, kök bunu yarıya böler.
p¦-¦OTM call deltas fall as days pass; ITM call deltas rise.¦Günler geçtikçe OTM call deltası düşer, ITM call deltası yükselir.
d¦Distance grows as time runs out¦Süre azaldıkça uzaklık büyür¦z\propto\frac1{\sqrt n},\qquad\frac{dz}{d\text{gün}}=\frac{z}{2n}
d¦Delta follows with the bell¦Delta çan kadar izler¦\frac{d\Delta}{d\text{gün}}=-\varphi(z)\,\frac{z}{2n}
b¦Zero carry. In the last days it explodes near the strike and one step per day is too coarse.¦Sıfır taşıma. Son günlerde kullanım çevresinde patlar, günde bir adım kaba kalır.
h¦The Monday hedge: deltas moved while you slept.¦Pazartesi hedge'i: sen uyurken deltalar yürüdü.
@veta
i¦Vega shrinks with the root of time. In the wings it shrinks faster, because the strike also moves away.¦Vega sürenin köküyle küçülür. Kanatlarda daha hızlı küçülür, çünkü kullanım da uzaklaşır.
p¦\frac{\nu}{2n}¦The root effect: half a percent of vega for each percent of time.¦Kök etkisi: sürenin her yüzdesi için vegadan yüzde yarım.
p¦1+z^2¦1 for the root of time, z² for the strike moving away.¦1 sürenin kökü, z² kullanımın uzaklaşması için.
d¦Vega holds two factors of time¦Vegada süre iki yerdedir¦\nu\propto\sqrt n\;e^{-z^2/2},\quad z\propto\tfrac1{\sqrt n}
d¦Lose one day¦Bir gün kaybet¦\frac{d\nu}{d\text{gün}}=-\frac{\nu}{2n}\,(1+z^2)
b¦Zero carry, small x. The step of one day must be small against the days left.¦Sıfır taşıma, küçük x. Bir günlük adım, kalan güne göre küçük olmalı.
h¦At two sigma vega dies five times faster than at the money.¦İki sigmada vega, ATM'dekinden beş kat hızlı ölür.
@speed
i¦Gamma is a hill over the strike. Speed tells whether you are climbing it or coming down when the price rises.¦Gamma, kullanımın üstünde bir tepedir. Speed, fiyat yükselince tepeye mi çıktığını yoksa indiğini mi söyler.
p¦\frac{\Gamma}{S}¦Gamma, per point of price.¦Gamma, fiyatın puanı başına.
p¦\frac{z}{\sigma\sqrt T}¦Slope of the bell: positive when the strike is above, because you walk toward it.¦Çanın eğimi: kullanım yukarıdaysa artı, çünkü ona doğru yürürsün.
p¦1.5¦1 because S sits below in gamma, and a half from the lognormal shift.¦1, gammada S altta olduğu için; yarım da lognormal kaymadan.
d¦Exact form¦Tam hali¦\text{speed}=-\frac{\Gamma}{S}\left(1+\frac{d_1}{x}\right)
d¦Put in d₁ ≈ x / 2 − z¦d₁ ≈ x / 2 − z koy¦-\frac\Gamma S\left(1+\tfrac12-\frac zx\right)=\frac\Gamma S\left(\frac zx-1.5\right)
b¦Small x only. When z / x is close to 1.5 the two parts cancel and the relative error is large.¦Yalnız küçük x. z / x 1.5'e yakınken iki kısım birbirini götürür ve oransal hata büyür.
h¦Price moves toward the strike: gamma grows.¦Fiyat kullanıma yaklaşır: gamma büyür.
@zomma
i¦More volatility makes the bell wider and lower. Gamma falls in the middle and rises in the wings.¦Oynaklık artınca çan genişler ve alçalır. Gamma ortada düşer, kanatlarda yükselir.
p¦\frac{\Gamma}{IV}¦If only the width changed, gamma would fall by its share: one point of IV over the level.¦Yalnız genişlik değişseydi gamma kendi payı kadar düşerdi: bir IV puanı bölü düzey.
p¦z^2-1¦−1 for the lower bell, +z² for the wing coming closer. They balance at one sigma.¦−1 alçalan çan için, +z² yaklaşan kanat için. Bir sigmada dengelenir.
d¦Gamma has σ in two places¦Gammada σ iki yerdedir¦\Gamma\propto\frac1\sigma\,e^{-z^2/2}
d¦Slope of both¦İkisinin eğimi¦\frac{\partial\Gamma}{\partial\sigma}=\frac{\Gamma}{\sigma}\,(z^2-1)
b¦Near one sigma it changes sign, so the relative error is large there. Judge the size, not the percent.¦Bir sigma çevresinde işaret değiştirir, oransal hata orada büyüktür. Yüzdeye değil büyüklüğe bak.
h¦Inside one sigma vol kills gamma, outside it feeds it.¦Bir sigmanın içinde vol gammayı öldürür, dışında besler.
@color
i¦As time passes the bell gets narrower and higher. Gamma grows at the money and dies in the wings.¦Süre geçtikçe çan daralır ve yükselir. Gamma ATM'de büyür, kanatlarda ölür.
p¦\frac{\Gamma}{2n}¦One day is 1/n of the time, halved by the root.¦Bir gün sürenin 1/n'sidir, kök bunu yarıya böler.
p¦1-z^2¦The mirror of zomma: +1 for the higher bell, −z² for the wing moving away.¦Zommanın aynası: +1 yükselen çan için, −z² uzaklaşan kanat için.
d¦Time and volatility enter together as σ√n¦Süre ve oynaklık birlikte, σ√n olarak girer¦\Gamma\propto\frac1{\sqrt n}\,e^{-z^2/2}
d¦Lose one day¦Bir gün kaybet¦\frac{d\Gamma}{d\text{gün}}=\frac{\Gamma}{2n}\,(1-z^2)
b¦Zero carry. Changes sign near one sigma, so the percent error is large there.¦Sıfır taşıma. Bir sigma çevresinde işaret değiştirir, yüzde hata orada büyüktür.
h¦Expiry week: the middle gets sharp, the wings go quiet.¦Vade haftası: orta sivrilir, kanatlar susar.
@ultima
i¦Vomma itself changes with volatility. Ultima tells whether the gain of the wings speeds up or runs out.¦Vommanın kendisi de oynaklıkla değişir. Ultima, kanatların kazancı hızlanıyor mu tükeniyor mu, onu söyler.
p¦\frac{\nu\,z^2}{IV^2}¦Vomma once more divided by the volatility.¦Vomma, bir kez daha oynaklığa bölünmüş.
p¦z^2-3¦Three effects pull down as σ grows: twice from z², once from 1/σ. The wing coming closer adds z².¦σ büyürken üç etki aşağı çeker: ikisi z²'den, biri 1/σ'dan. Yaklaşan kanat z² ekler.
d¦Vomma has σ in three places¦Vommada σ üç yerdedir¦\frac{\nu z^2}{\sigma},\quad\nu\propto e^{-z^2/2},\ z^2\propto\sigma^{-2}
d¦Slope¦Eğim¦\frac{\nu z^2}{\sigma^2}\,(z^2-2-1)
b¦Far wings only, and only for big jumps in volatility.¦Yalnız uzak kanatlar ve oynaklıkta büyük sıçramalar için.
h¦Turns at √3 sigma.¦√3 sigmada döner.
@dg
i¦A price change has a straight part and a bent part. Delta is the line, gamma is the bend.¦Fiyat değişiminin düz ve eğri bir kısmı vardır. Delta çizgi, gamma eğriliktir.
p¦V¦Where you start.¦Başladığın yer.
p¦\Delta h¦The straight part: move times delta.¦Düz kısım: hareket çarpı delta.
p¦\tfrac12\Gamma h^2¦The bend. The half is there because delta grows along the way: on average only half of the change is earned.¦Eğrilik. Yarım vardır, çünkü delta yol boyunca büyür: ortalama olarak değişimin yarısı kazanılır.
d¦Average delta on the way¦Yoldaki ortalama delta¦\Delta+\tfrac12\Gamma h
d¦Times the move¦Çarpı hareket¦\left(\Delta+\tfrac12\Gamma h\right)h=\Delta h+\tfrac12\Gamma h^2
b¦Good up to about half of A. Beyond that gamma itself changes on the way and you should reprice.¦A'nın yarısına kadar iyidir. Ötesinde gamma da yolda değişir; yeniden fiyatla.
h¦Line plus half a bend.¦Çizgi artı yarım eğrilik.
@vol3
i¦The same picture for volatility: vega is the line, vomma is the bend.¦Aynı resim oynaklık için: vega çizgi, vomma eğriliktir.
p¦3\,\nu¦Three points of IV, each worth one vega.¦Üç IV puanı, her biri bir vega.
p¦\tfrac12\,9\,\text{vomma}¦Half of 3² times vomma: vega grows on the way.¦3²'nin yarısı çarpı vomma: vega yolda büyür.
d¦Average vega on the way¦Yoldaki ortalama vega¦\nu+\tfrac12\cdot3\cdot\text{vomma}
d¦Times three points¦Çarpı üç puan¦3\nu+4.5\,\text{vomma}
b¦At the money vomma is about zero and the line alone is enough. In the wings leaving it out is a real mistake.¦ATM'de vomma yaklaşık sıfırdır, çizgi yeter. Kanatlarda onu atlamak gerçek bir hatadır.
h¦ATM: vega only. Wings: vega and vomma.¦ATM: yalnız vega. Kanat: vega ve vomma.
@rv
i¦You bought volatility at the implied level and hedged. If the market then moves more, you earn vega for each point of the difference.¦Oynaklığı implied düzeyinden aldın ve hedge ettin. Piyasa daha çok oynarsa, farkın her puanı için vega kazanırsın.
p¦\nu¦Vega at the start: the money for one point of volatility over the whole life.¦Başlangıçtaki vega: bütün ömür boyunca bir oynaklık puanının parası.
p¦\sigma_{real}-\sigma_{imp}¦What the market did minus what you paid.¦Piyasanın yaptığı eksi senin ödediğin.
d¦Each day earns gamma and pays theta¦Her gün gamma kazandırır, theta ödetir¦\tfrac12\Gamma S^2\left(\sigma_{real}^2-\sigma_{imp}^2\right)dt
d¦Added up over the life¦Ömür boyunca toplanınca¦\approx\nu\,(\sigma_{real}-\sigma_{imp})
b¦It is an average over many paths. A single path earns more if the big moves come near the strike, less if they come far away.¦Birçok yolun ortalamasıdır. Büyük hareketler kullanıma yakın gelirse tek yol daha çok, uzakta gelirse daha az kazandırır.
h¦Bought at 20, realised 25: five vegas.¦20'den aldın, 25 gerçekleşti: beş vega.
@fvol
i¦Two expiries hide the volatility of the time between them. Variances add up over time, so take the first one out of the total.¦İki vade, aradaki dönemin oynaklığını saklar. Varyanslar süreyle toplanır; ilkini toplamdan çıkar.
p¦2\sigma_2¦The long date covers two periods, so it counts twice.¦Uzun vade iki dönemi kapsar, bu yüzden iki kez sayılır.
p¦-\sigma_1¦Take out the first period, which you know.¦Bildiğin ilk dönemi çıkar.
d¦Variances add up (second date is twice the first)¦Varyanslar toplanır (ikinci vade birincinin iki katı)¦2T\,\sigma_2^2=T\,\sigma_1^2+T\,\sigma_{12}^2
d¦If the two are close, variances behave like volatilities¦İkisi yakınsa varyanslar oynaklık gibi davranır¦\sigma_{12}\approx2\sigma_2-\sigma_1
b¦Only when the second date is twice the first and the volatilities are close. Otherwise subtract variances. If the result is negative the prices do not fit together.¦Yalnız ikinci vade birincinin iki katıysa ve oynaklıklar yakınsa. Yoksa varyansları çıkar. Sonuç eksiyse fiyatlar birbiriyle uyuşmuyordur.
h¦20 now, 22 for twice the time: 24 in between.¦Şimdi 20, iki kat sürede 22: arada 24.
@fwd
i¦Holding the stock costs interest and brings dividends. The forward is today's price plus that net cost.¦Hisseyi taşımak faiz ister, temettü getirir. Forward, bugünkü fiyat artı bu net maliyettir.
p¦S¦Today's price.¦Bugünkü fiyat.
p¦r¦What the money costs, per year.¦Paranın yıllık maliyeti.
p¦-q¦What you receive for holding: dividends, or the foreign rate in FX.¦Elde tutmanın getirisi: temettü, dövizde yabancı faiz.
p¦T¦The time you carry, in years.¦Taşıdığın süre, yıl.
d¦Buy with borrowed money, deliver later¦Borçla al, sonra teslim et¦F=S\,e^{(r-q)T}
d¦For small carry¦Küçük taşımada¦e^{y}\approx1+y
b¦Above 10% carry add half of the square: 20% carry gives 1.22, not 1.20. With TRY rates always check.¦Taşıma %10'u geçince karesinin yarısını ekle: %20 taşıma 1.20 değil 1.22 verir. TL faizinde her zaman bak.
h¦Interest pushes up, dividends pull down.¦Faiz yukarı iter, temettü aşağı çeker.
@par
i¦Call minus put is a forward contract. So one option and the forward give you the other option, without any model.¦Call eksi put, bir forward sözleşmesidir. Yani bir opsiyon ve forward, sana ötekini modelsiz verir.
p¦C¦The option you know.¦Bildiğin opsiyon.
p¦D¦The discount factor, because the difference is paid at expiry.¦İskonto çarpanı; fark vadede ödenir.
p¦F-K¦What the forward at strike K is worth at expiry.¦K kullanımlı forwardın vadedeki değeri.
d¦At expiry, whatever the price¦Vadede, fiyat ne olursa olsun¦\max(S_T-K,0)-\max(K-S_T,0)=S_T-K
d¦Value today¦Bugünkü değer¦C-P=D(F-K)
b¦Exact for European options. American options and unknown dividends break it into a range.¦Avrupa tipinde tamdır. Amerikan tipi ve bilinmeyen temettü bunu bir aralığa çevirir.
h¦Call minus put is the forward.¦Call eksi put, forwarddır.
`;
export const TXT = {}; let cur; for (const l of RAW.split('\n')) { if (l[0] === '@') { cur = TXT[l.slice(1).trim()] = { p: [], d: [] }; continue; } const f = l.split('¦'); if (f.length < 3) continue; if (f[0] === 'p') cur.p.push([f[1], [f[2], f[3]]]); else if (f[0] === 'd') cur.d.push([[f[1], f[2]], f[3]]); else cur[f[0]] = [f[1], f[2]]; }

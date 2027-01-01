import './s1.js'; import './s2.js'; import './s3.js'; import './s5.js'; import './s4.js'; import './s6.js'; import './cnt.js';
export { SK, byId, make, P, n, pn, sg, LVL, GEN_VERSION } from './dsl.js';
export const AC = [
  ['cards', ['Cards', 'Kartlar'], ['Totals, remaining decks, higher or lower, five-card hands.', 'Toplamlar, kalan deste, büyük-küçük, beş kartlık eller.']],
  ['dice', ['Dice', 'Zarlar'], ['The 36 cells, information, rerolls and options on dice.', '36 hücre, bilgi, yeniden atma ve zar üzerine opsiyon.']],
  ['coins', ['Coins', 'Yazı tura'], ['Sequences, runs, waiting times, hidden coins, ruin.', 'Diziler, seriler, bekleme süreleri, gizli para, iflas.']],
  ['prob', ['Probability', 'Olasılık'], ['Counting, conditioning, Bayes, normal, choosing a method.', 'Sayma, koşullama, Bayes, normal, yöntem seçme.']],
  ['odds', ['Odds, casino and poker', 'Oran, casino ve poker'], ['Odds, dice races, roulette, outs, pot odds, blackjack.', 'Oranlar, zar yarışları, rulet, out, pot oranı, blackjack.']],
  ['mm', ['Edge and market making', 'Avantaj ve piyasa yapıcılık'], ['Fair value against a price, sizing, inventory, being filled.', 'Fiyata karşı adil değer, adet, envanter, emrin dolması.']],
  ['mental', ['Mental maths', 'Zihinden matematik'], ['Fast arithmetic, percent, roots, interest, notionals.', 'Hızlı aritmetik, yüzde, kök, faiz, nominal.']],
  ['frac', ['Fractions and tables', 'Kesirler ve tablolar'], ['Numbers worth knowing by heart.', 'Ezbere bilmeye değer sayılar.']],
  ['basics', ['Option basics', 'Opsiyon temelleri'], ['Rights, intrinsic value, parity, forwards, exercise.', 'Haklar, içsel değer, parite, forward, kullanım.']],
  ['be', ['Breakevens and structures', 'Başa baş ve yapılar'], ['From one option to condors, ratios and stock with options.', 'Tek opsiyondan condor, ratio ve hisseli yapılara.']],
  ['price', ['Mental pricing', 'Zihinden fiyatlama'], ['Rule of 16, 0.4, 0.8, reverse IV, wings.', '16 kuralı, 0.4, 0.8, ters IV, kanatlar.']],
  ['greeks', ['Greeks by estimate', 'Tahminle Greek\'ler'], ['Delta, gamma, vega and theta without a calculator.', 'Hesap makinesiz delta, gamma, vega ve theta.']],
  ['gx', ['Every Greek, one by one', 'Greek\'ler tek tek'], ['Exact and desk formulas, meaning, sign and units, up to color and zomma.', 'Tam ve pratik formüller, anlam, işaret, birim; color ve zomma dahil.']],
  ['pos', ['Positions and hedging', 'Pozisyon ve hedge'], ['Net Greeks, hedges, P&L explained, gamma scalping.', 'Net Greek\'ler, hedge, K/Z açıklama, gamma scalping.']],
  ['vol', ['Volatility', 'Oynaklık'], ['Forward and event volatility, smile quotes, realised.', 'Forward ve olay oynaklığı, gülümseme, gerçekleşen.']],
  ['fx', ['FX options', 'Döviz opsiyonları'], ['Forwards, delta conventions and large carry.', 'Forwardlar, delta tanımları ve büyük taşıma.']],
  ['adv', ['Advanced', 'İleri konular'], ['Digitals, densities, touching, normal model, early exercise.', 'Dijital, yoğunluk, dokunma, normal model, erken kullanım.']],
  ['copt', ['Combined: options desk', 'Birleşik: opsiyon masası'], ['Two or more ideas in one question: price, hedge, volatility and P&L together.', 'Tek soruda iki ve daha çok fikir: fiyat, hedge, oynaklık ve K/Z birlikte.']],
  ['cprob', ['Combined: games and markets', 'Birleşik: oyun ve piyasa'], ['Cards, dice and coins with prices, information and bet size.', 'Kart, zar ve para; fiyat, bilgi ve bahis büyüklüğüyle.']],
];

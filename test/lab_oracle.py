#!/usr/bin/env python3
"""Independent check of generated lab questions. Reads only the question TEXT (and visible cards/dice), recomputes the answer
with code that shares nothing with the app (enumeration, itertools, fractions, scipy), and compares. Run: node test/lab_dump.mjs 40 && python3 -I test/lab_oracle.py"""
import json, re, math, itertools, collections, sys
from functools import lru_cache
N = lambda x: 0.5 * math.erfc(-x / math.sqrt(2)); phi = lambda x: math.exp(-x * x / 2) / math.sqrt(2 * math.pi); C = math.comb
Q = json.load(open('/tmp/lab-q.json'))
nums = lambda t: [float(x.replace(',', '').replace('−', '-').replace('+', '')) for x in re.findall(r'(?<![\w.])[−+-]?\d[\d,]*\.?\d*', t)]
SU = '♠♥♦♣'; RV = dict(A=1, J=11, Q=12, K=13)
def cards(t): return [(RV.get(r) or int(r), s) for r, s in re.findall(r'(10|[2-9AJQK])([♠♥♦♣])', t)]
def ace(q): return int(re.search(r'A = (\d+)', q.get('c') or 'A = 1').group(1))
F10 = [False]
def val(c, a): return a if c[0] == 1 else min(c[0], 10) if F10[0] else c[0]
D52 = [(r, s) for s in SU for r in range(1, 14)]
def vis(q): return [(c[0], c[1]) for c in (q.get('v') or {}).get('c', [])]
FACE = {'king': lambda c: c[0] == 13, 'heart': lambda c: c[1] == '♥', 'red': lambda c: c[1] in '♥♦', 'face card': lambda c: c[0] > 10, 'ace': lambda c: c[0] == 1, '5 or lower': lambda c: c[0] <= 5, 'black': lambda c: c[1] in '♠♣', 'even number': lambda c: c[0] <= 10 and c[0] % 2 == 0, 'red card': lambda c: c[1] in '♥♦'}
def pred(t):
    for k in ('5 or lower', 'even number', 'face card', 'red card', 'king', 'heart', 'ace', 'black', 'red'):
        if k in t: return FACE[k]
def dice(n, f, m=6): L = list(itertools.product(range(1, m + 1), repeat=n)); return sum(f(x) for x in L) / len(L)
def coins(n, f, p=.5): return sum(f(''.join(s)) * p ** s.count('H') * (1 - p) ** s.count('T') for s in itertools.product('HT', repeat=n))
def bs(S, K, T, v, r=0, q=0, a=1):
    F = S * math.exp((r - q) * T); D = math.exp(-r * T); x = v * math.sqrt(T); d1 = math.log(F / K) / x + x / 2; d2 = d1 - x
    return dict(p=a * D * (F * N(a * d1) - K * N(a * d2)), d=a * math.exp(-q * T) * N(a * d1), g=math.exp(-q * T) * phi(d1) / (S * x), v=S * math.exp(-q * T) * phi(d1) * math.sqrt(T) / 100, itm=N(a * d2))
def legs(t): return [(('S' if k.startswith('share') else k[0].upper()), float(K or at), 0.0 if k.startswith('share') else float(at), (1 if b.lower() == 'buy' else -1) * int(m)) for b, m, K, k, at in re.findall(r'(?i)(buy|sell) (\d+) (?:× (\d+(?:\.\d+)?) )?(call|put|share)s? at (\d+(?:\.\d+)?)', t)]
def pl(L, x): return sum(q * ((x - K) if k == 'S' else ((max(x - K, 0) if k == 'C' else max(K - x, 0)) - p)) for k, K, p, q in L)
def analyse(L):
    ks = sorted({0.0} | {K for k, K, *_ in L if k != 'S'}); top = max([K for _, K, *_ in L]) * 10; g = ks + [top]; vals = [pl(L, x) for x in g]; roots = []
    for (a, fa), (b, fb) in zip(zip(g, vals), zip(g[1:], vals[1:])):
        if fa == 0: roots.append(a)
        if fa * fb < 0: roots.append(a - fa * (b - a) / (fb - fa))
    sl = pl(L, top + 1) - pl(L, top); return roots, (math.inf if sl > 1e-9 else max(vals)), (-math.inf if sl < -1e-9 else min(vals))
def race(a, b):  # absorbing chain on suffixes, solved by iteration
    st = {'': 1.0}; w = 0.0
    for _ in range(400):
        nx = collections.defaultdict(float)
        for s, p in st.items():
            for c in 'HT':
                t = s + c
                if t.endswith(a): w += p / 2
                elif t.endswith(b): pass
                else: nx[t[-3:]] += p / 2
        st = nx
    return w
def wait(a):
    st = {'': 1.0}; e = 0.0
    for _ in range(6000):
        e += sum(st.values()); nx = collections.defaultdict(float)
        for s, p in st.items():
            for c in 'HT':
                if not (s + c).endswith(a): nx[(s + c)[-4:]] += p / 2
        st = nx
    return e
def ruin(i, n, p):
    v = [0.0] * (n + 1); v[n] = 1.0
    for _ in range(6000):
        for k in range(1, n): v[k] = p * v[k + 1] + (1 - p) * v[k - 1]
    return v[i]
T_ = {'3 months': .25, '1 year': 1.0}
def tm(t):
    m = re.search(r'T = ([\d.]+) y', t) or re.search(r'([\d.]+) y,', t)
    if m: return float(m.group(1))
    m = re.search(r'(\d+) days \(365\)', t)
    return int(m.group(1)) / 365 if m else next(v for k, v in T_.items() if k in t)
f = lambda rx, t: float(re.search(rx, t).group(1).replace(',', '').replace('−', '-').rstrip('.'))
def oracle(q):
    F10[0] = 'J = Q = K = 10' in (q.get('c') or '')
    i, t, c = q['id'], q['q'], q.get('c') or ''; n = nums(t); v = q.get('v') or {}
    if i[:2] == 'c-':
        a = ace(q); d = D52; h = vis(q); V = lambda L: sum(val(x, a) for x in L)
        if i == 'c-sum': return V(h)
        if i == 'c-upd': o, z = t.split('In:'); return n[0] - V(cards(o)) + V(cards(z))
        if i == 'c-rb': return sum(val(x, a) * (1 if x[1] in '♥♦' else -1) for x in h)
        if i == 'c-prod': x = [val((RV.get(y) or int(y), ''), a) for y in re.findall(r'10|[2-9AJQK]', t)]; return x[0] * x[1] - (x[2] if len(x) > 2 else 0)
        if i == 'c-miss': return n[1] - V(h)
        if i == 'c-avg': return V(h) / len(h)
        if i == 'c-rest': s = cards(t); r = [x for x in d if x not in s]; return V(r) / len(r)
        if i in ('c-fair', 'e-dec'): r = [x for x in d if x not in h and ('black' not in t or x[1] in '♠♣')]; k = v['hidden']; return V(h) + (sum(V(p) for p in itertools.combinations(r, k)) / C(len(r), k))
        if i == 'c-reveal': s = cards(t); k = int(re.search(r'(\d) hidden', t).group(1)) - 1; r = [x for x in d if x not in s]; return V(s) + k * V(r) / len(r)
        if i == 'c-one':
            w = t.split('card is ')[1]
            if ' or ' in w.replace('5 or lower', ''): p, z = re.split(r'(?<!5) or ', w); g = lambda x: pred(p)(x) or pred(z)(x)
            elif 'both ' in w: p, z = w.split(' and '); g = lambda x: pred(p)(x) and pred(z)(x)
            else: g = pred(w)
            return sum(map(g, d)) / 52
        if i in ('c-hilo', 'c-den'):
            s = cards(t) if i == 'c-den' else cards(t); cur = s[-1]; back = 'back and' in t or 'put back and shuffled' in t; pool = [x for x in d if x not in (s[:-1] if back else s)]
            if 'not the same rank' in t or 'known not' in t: pool = [x for x in pool if x[0] != cur[0]]
            if i == 'c-den': return len(pool)
            w = re.search(r'card is (\w+)\?', t).group(1); return sum({'higher': val(x, a) > val(cur, a), 'lower': val(x, a) < val(cur, a), 'equal': x[0] == cur[0]}[w] for x in pool) / len(pool)
        if i == 'c-hlev': cur = cards(t)[0]; up = 'bet higher' in t; e = 0; pool = [x for x in d if x != cur]; loss = 'tie loses' in t; return sum((-1 if loss else 0) if x[0] == cur[0] else (1 if (val(x, a) > val(cur, a)) == up else -1) for x in pool) / 51
        if i in ('c-atl', 'c-exa'):
            g = pred(t.split('one ')[1] if i == 'c-atl' else t.split('exactly')[1]); K = sum(map(g, d)); k = int(n[0]); w = 1 if i == 'c-atl' else int(n[1]); P = lambda j: C(K, j) * C(52 - K, k - j) / C(52, k); return sum(P(j) for j in range(w, k + 1)) if i == 'c-atl' else P(w)
        if i == 'c-tot2': k = n[-1]; g = (lambda x, y: x + y == k) if 'total is' in t and 'above' not in t else (lambda x, y: x + y > k) if 'above' in t else (lambda x, y: abs(x - y) == k); L = list(itertools.combinations(d, 2)); return sum(g(val(x, a), val(y, a)) for x, y in L) / len(L)
        if i == 'c-match': L = list(itertools.combinations(d, 2)); R = lambda x: x[1] in '♥♦'; g = {'same rank': lambda x, y: x[0] == y[0], 'same suit': lambda x, y: x[1] == y[1], 'same colour': lambda x, y: R(x) == R(y), 'different colours': lambda x, y: R(x) != R(y), 'different suits': lambda x, y: x[1] != y[1]}[next(k for k in ('same rank', 'same suit', 'same colour', 'different colours', 'different suits') if k in t)]; return sum(g(x, y) for x, y in L) / len(L)
        if i == 'c-cond': g = pred(t.split(' is a')[1]) or pred(t); g = pred(re.search(r'is an? (.*?)\.', t).group(1)); L = [(x, y) for x in d for y in d if x != y]; B = [(x, y) for x, y in L if (g(x) if 'the first' in t else g(x) or g(y))]; return sum(g(x) and g(y) for x, y in B) / len(B)
        if i == 'c-poker': return {'one pair': 1098240, 'two pair': 123552, 'three of': 54912, 'a straight': 10200, 'a flush': 5108, 'full house?': 3744, 'four of': 624}[next(k for k in ('one pair', 'two pair', 'three of', 'a flush', 'a straight', 'full house?', 'four of') if k in t)] / C(52, 5)
        if i == 'c-wait': K = sum(map(pred(t), d)); e = 0; p = 1.0
        if i == 'c-wait':
            for k in range(52): e += p; p *= max(0, 52 - k - K) / (52 - k)
            return e
        if i == 'c-var': k = int(n[0]); vs = [x[0] for x in d]; m = sum(vs) / 52; s2 = sum((x - m) ** 2 for x in vs) / 52; cov = -s2 / 51; w = k * s2 + k * (k - 1) * cov; return math.sqrt(w) if 'Standard' in t else w
        if i == 'c-bj': b = max(x for x in {sum(y) for y in itertools.product(*[([1, 11] if r == 1 else [min(r, 10)]) for r, _ in h])} if x <= 21); return b
    if i[:2] == 'd-':
        if i == 'd-sum': return sum(v['v'])
        if i == 'd-two': return dice(2, lambda x: sum(x) == n[0])
        if i == 'd-thr': k = n[0]; return dice(2, lambda x: {'at least': sum(x) >= k, 'more than': sum(x) > k, 'at most': sum(x) <= k, 'less than': sum(x) < k}[next(w for w in ('at least', 'more than', 'at most', 'less than') if w in t)])
        if i == 'd-cond':
            L = list(itertools.product(range(1, 7), repeat=2))
            if 'Two dice total' in t: B = [x for x in L if sum(x) == n[0]]; return sum(x[0] == n[1] for x in B) / len(B)
            B = [x for x in L if (x[0] == n[0] if 'first' in t else n[0] in x)]; return sum(sum(x) == n[1] for x in B) / len(B)
        if i == 'd-atl': return dice(int(n[0]), lambda x: n[1] in x)
        if i == 'd-exa': return dice(int(n[0]), lambda x: x.count(6) == n[1])
        if i == 'd-max': return dice(int(n[0]), lambda x: (max if 'highest' in t else min)(x) == n[1])
        if i == 'd-exp': m = int(re.search(r'(\d+)-sided', t).group(1)); g = max if 'higher' in t else min if 'lower' in t else (lambda x: abs(x[0] - x[1])) if 'difference' in t else (lambda x: x[0] * x[1]); return dice(2, g, m)
        if i == 'd-ev': return sum(v['v']) + 3.5 * v['hidden']
        if i in ('d-roll', 'd-keep'):
            if i == 'd-roll': m = int(re.search(r'(\d+)-sided', t).group(1)); k = int(re.search(r'most (\d+)', t).group(1)); mm = re.search(r'roll costs ([\d.]+)', t); co = float(mm.group(1).rstrip('.')) if mm else 0
            else: m = 6; k = int(n[1]); mm = re.search(r'costs ([\d.]+)', t); co = float(mm.group(1).rstrip('.')) if mm else 0
            w = lru_cache(None)(lambda j: (m + 1) / 2 if j == 1 else sum(max(x, w(j - 1) - co) for x in range(1, m + 1)) / m); return w(k) if i == 'd-roll' else (0 if n[0] > w(k) - co else 1)
        if i == 'd-coup': m = int(re.search(r'(\d+)-sided', t).group(1)); hv = re.search(r'seen (\d)', t); hv = int(hv.group(1)) if hv else 0; return sum(m / (m - j) for j in range(hv, m))
        if i == 'd-three': return dice(3, lambda x: sum(x) == n[0])
        if i == 'd-pay': k = re.search(r'max\((?:S − (\d+)|(\d+) − S)', t); return dice(2, lambda x: max(0, sum(x) - int(k.group(1)) if k.group(1) else int(k.group(2)) - sum(x)))
        if i == 'd-load': w = [n[1] if x == n[0] else 1 for x in range(1, 7)]; return (n[1] if 'Probability' in t else sum(x * y for x, y in zip(range(1, 7), w))) / sum(w)
        if i == 'd-var': k = 1 if 'one die' in t else int(n[0]); L = [sum(x) for x in itertools.product(range(1, 7), repeat=min(k, 5))]; m = sum(L) / len(L); s = math.sqrt(sum((x - m) ** 2 for x in L) / len(L) / min(k, 5) * k); return s / (k if 'average' in t else 1)
    if i[:2] == 'y-':
        H = re.findall(r'\b[HT]{1,}\b', t)
        if i == 'y-seq': return .5 ** len(H[-1])
        if i == 'y-exa': p = n[0] if 'P(' in t else .5; k = n[-1]; return coins(int(n[-2]), lambda s: s.count('H') == k, p)
        if i == 'y-atl': return coins(int(n[0]), lambda s: s.count('H') >= n[1] if 'least' in t else s.count('H') <= n[1])
        if i == 'y-maj': return coins(int(n[0]), lambda s: s.count('H') > s.count('T'))
        if i == 'y-run': return coins(int(n[0]), lambda s: H[-1] in s)
        if i == 'y-ovl': return coins(int(n[0]), lambda s: sum(s.startswith(H[-1], j) for j in range(len(s))))
        if i == 'y-wait': return wait(H[-1])
        if i == 'y-race': return race(H[0], H[1])
        if i == 'y-ruin': return ruin(int(n[0]), int(n[-2]), {.667: 2 / 3}.get(n[2], n[2]))
        if i == 'y-geo': p = n[0]; k = n[-1]; return k / p if 'Expected' in t else ((1 - p) ** (k - 1) * p if 'exactly' in t else 1 - (1 - p) ** k)
        if i == 'y-mom': p, k = n[0], n[1]; m = k * p; s2 = m * (1 - p); return (n[2] - m) / math.sqrt(s2) if 'How many' in t else m if 'Expected' in t else s2 if 'Variance' in t else math.sqrt(s2)
        if i == 'y-bay': F, k = n[0], n[2]; po = 1 / (1 + F * .5 ** k); return po + (1 - po) / 2 if 'next' in t else po
    if i[:2] == 'p-':
        if i == 'p-comb': k = int(re.search(r'to (\d)', t).group(1)) if 'place' in t else int(n[-1]); return math.perm(int(n[0]), k) if 'place' in t else C(int(n[0]), k)
        if i == 'p-union': a, b = n[0], n[1]; ab = a * b if 'independent' in t else n[2]; w = t.split('Probability of')[-1]; return 1 - a - b + ab if 'neither' in w else a + b - 2 * ab if 'exactly' in w else a + b - ab
        if i == 'p-bay': a, b, c2 = [x / 100 for x in nums(t.replace('%', ' '))[:3]]; return a * b / (a * b + (1 - a) * c2)
        if i == 'p-tot': return n[0] * n[1] + (1 - n[0]) * n[2]
        if i == 'p-poi': l = n[0] * n[-1]; k = None if 'at least' in t else int(n[1]); return 1 - math.exp(-l) if k is None else math.exp(-l) * l ** k / math.factorial(k)
        if i == 'p-nor': m, s, x = n; return 2 * N(x / s) - 1 if 'within' in t else (1 - N((x - m) / s) if 'above' in t else N((x - m) / s))
        if i == 'p-cor': a, b, r = n; return math.sqrt(a * a + b * b + (-2 if 'difference' in t else 2) * r * a * b)
        if i == 'p-bd': k, m = int(n[0]), int(n[1]); return 1 - math.perm(m, k) / m ** k
        if i == 'p-mk': a, b = n; s = 1.0
        if i == 'p-mk':
            for _ in range(500): s = s * (1 - a) + (1 - s) * b
            return s
        if i == 'p-ce': L = [x for x in range(1, 7)] if 'A die' in t else [x + y for x in range(1, 7) for y in range(1, 7)]; L = [x for x in L if x >= n[0]]; return sum(L) / len(L)
        if i == 'p-voi': p = n[0]; return sum(max(0, x + 3.5 - p) for x in range(1, 7)) / 6 - max(0, 7 - p)
    if i[:2] == 'e-':
        if i == 'e-edge': V, b, a, k = n[:4]; fee = n[4] if 'fee' in t else 0; return ((V - a) if 'You buy' in t else (b - V)) * k - fee
        if i == 'e-dec': q2 = dict(q, id='c-fair'); F = oracle(q2); b, a = n[-2], n[-1]; return 0 if F > a else 1 if F < b else 2
        if i == 'e-bep': return n[1] * n[0] - (1 - n[1]) * n[2] if 'Expected' in t else n[1] / (n[0] + n[1])
        if i == 'e-odds': return 1 / n[0] if 'Decimal' in t else (1 / n[0] + 1 / n[1] - 1) * 100 if 'Margin' in t else (1 / n[0]) / (1 / n[0] + 1 / n[1])
        if i == 'e-inv': qb, p, qs, s, fi = n; return qb * (fi - p) + qs * (s - fi)
        if i == 'e-adv': lo, hi = n[0], n[1]; pi = f(r'has probability ([\d.]+)', t) if 'has probability' in t else .5; a, b = [float(x) for x in re.findall(r'probability ([\d.]+) when.*?, ([\d.]+) when', t)[0]]; po = pi * a / (pi * a + (1 - pi) * b); return po if 'Probability of' in t else lo + po * (hi - lo)
        if i == 'e-kel': p, b = n[0], n[1]; g = max((p * math.log(1 + b * x / 1e5) + (1 - p) * math.log(1 - x / 1e5), x) for x in range(0, 99999, 7))[1]; return g / 1e3
        if i == 'e-qty': k = 1
        if i == 'e-qty':
            while round(k * n[0] - n[1], 9) <= 0: k += 1
            return k
        if i == 'e-skew': V, k, g, w = n; k = k if 'long' in t else -k; return V - g * k + (-w / 2 if 'bid' in t else w / 2)
    if i[:2] == 'm-':
        if i == 'm-add': a, o, b = re.match(r'([\d,.]+) (.) ([\d,.]+)', t).groups(); a, b = float(a.replace(',', '')), float(b.replace(',', '')); return a + b if o == '+' else a - b
        if i in ('m-mul', 'm-dsq'): return n[0] * n[1]
        if i == 'm-div': return n[0] / n[1]
        if i == 'm-pct': return n[0] * n[1] / 100
        if i == 'm-chg': return (n[1] / n[0] - 1) * 100 if 'From' in t else (1 / (1 - n[0] / 100) - 1) * 100 if 'fell' in t else ((1 + n[0] / 100) * (1 + n[1] / 100) - 1) * 100
        if i == 'm-sqrt': return math.sqrt(f(r'√(\d+)', t))
        if i == 'm-bp': return n[0] * 1e-4 * n[1] * 1e6
        if i == 'm-int': return 1 / (1 + n[0] / 100 * n[-1] / 365) if 'Discount' in t else n[0] * 1e6 * n[1] / 100 * n[2] / 365
        if i == 'm-cmp': return n[1] if False else (72 / n[1] if '72' in t else ((1 + n[0] / 100) ** n[1] - 1) * 100)
        if i == 'm-wav': return (n[0] * n[1] + n[2] * n[3]) / (n[0] + n[2])
        if i == 'm-not': v0 = n[0] * n[1] * n[2]; return v0 if 'Notional' in t else v0 * n[3] / 100 if 'Margin at' in t else (v0 * n[3] / 100) / (v0 * n[4] / 100) * 100
        if i == 'm-log': return math.log(f(r'ln\(([\d.]+)\)', t))
        if i == 'm-time': k = re.search(r'for (\d+) (\w+ ?\w*)', t); u = k.group(2); return math.sqrt(int(k.group(1)) * (1 / 252 if 'trading' in u else 1 / 365 if 'calendar' in u else 1 / 52 if 'week' in u else 1 / 12 if 'month' in u else 1))
        if i == 'm-fx': return n[0] * n[1] if 'USD in TRY' in t else n[1] / n[0]
    if i[:2] == 'f-':
        if i == 'f-pct': a, b = re.match(r'(\d+)/(\d+)', t).groups(); return 100 * int(a) / int(b)
        if i == 'f-cmp': a, b = [int(x.split('/')[0]) / int(x.split('/')[1]) for x in q['opt']]; return 0 if a > b else 1
        if i == 'f-nor':
            if '= ' in t: p = n[0] / 100; lo, hi = -5, 5
            else: return 100 * N(f(r'Φ\(([−\d.]+)\)', t))
            for _ in range(80): m = (lo + hi) / 2; lo, hi = (m, hi) if N(m) < p else (lo, m)
            return lo
        if i == 'f-pow': return 2 ** int(re.search(r'\^(\d+)', t).group(1))
    if i[:2] == 'b-':
        if i == 'b-int': S, K = n[0], n[1]; iv = max(0, S - K if 'call' in t else K - S); return n[2] - iv if 'Time' in t else iv
        if i == 'b-mny': S, K = n[0], n[1]; return 1 if S == K else 0 if (S > K) == ('call' in t) else 2
        if i == 'b-pnl': k, K, p = n[:3]; x = f(r'Expiry at (\d+)', t); m = 100 if 'multiplier' in t else 1; return (1 if 'Long' in t else -1) * k * m * (max(0, x - K if 'call' in t else K - x) - p)
        if i == 'b-par': K = n[0]; D = n[1]; return K + (f(r'call ([\d.]+)', t) - f(r'put ([\d.]+)', t)) / D if 'Forward?' in t else f(r'put ([\d.]+)', t) + D * (f(r'forward (\d+)', t) - K) if 'Call?' in t else f(r'call ([\d.]+)', t) - D * (f(r'forward (\d+)', t) - K)
        if i == 'b-fwd': return n[0] * math.exp((n[1] - n[2]) / 100 * n[3])
    if i[:3] == 'be-':
        if i == 'be-fee': k, K, p, _, fe = n; e = p + (fe / k / 100 if 'Long' in t else -fe / k / 100); return K + e if 'call' in t else K - e
        if 'Box' in t: return (n[1] - n[0]) * n[2]
        if 'breaks even' in t: return abs(n[1] - n[0])
        L = legs(t); r, mx, mn = analyse(L); return pl(L, f(r'Expiry at (\d+)', t)) if 'Expiry at' in t else mx if 'Maximum profit' in t else -mn if 'maximum loss' in t else r[0] if 'Lower' in t else r[-1] if 'Upper' in t else r[0]
    if i == 'h-pth': h = nums(t.split('Steps:')[1].split('Gamma P')[0].rstrip('. ')); g = n[0]; return g / 2 * (sum(x * x for x in h) if 're-hedged after' in t else sum(h) ** 2)
    if i == 'v-fwd': a, sa, b, sb = nums(t.replace('-month', ' '))[:4]; return math.sqrt((sb * sb * b - sa * sa * a) / (b - a))
    if i == 'h-att' and 'Which IV' not in t: D, g, vv, th, h, u, dd = nums(t)[:7]; return D * h + g * h * h / 2 + vv * u + th * dd
    if i == 'h-dg': D, g, h = nums(t); return D * h + g * h * h / 2
    if i in ('s-04', 's-08'): S = f(r'K = ([\d.,]+?),? ', t); IV = f(r'IV ([\d.]+)%', t) / 100; return (.4 if i == 's-04' else .8) * S * IV * math.sqrt(tm(t))
    if i == 'g-ex': K, IV, T, r = f(r'K = (\d+)', t), f(r'IV (\d+)', t) / 100, f(r'T = ([\d.]+)', t), f(r'r = (\d+)', t) / 100; b = bs(100, K, T, IV, r, 0, 1 if 'Call' in t else -1); return b['p'] if 'price' in t else b['d']
    if i == 'a-dig': D = n[-2]; z = f(r'= ([−\d.]+),', t); return N(z) * D * n[-1]
    if i == 'g-gam' and 'S = K' in t: return .4 / (f(r'K = ([\d.,]+?),? ', t) * f(r'IV ([\d.]+)%', t) / 100 * math.sqrt(tm(t)))
    if i == 'x-fwd': S, rd, rf, T = n[:4]; F = S * math.exp((rd - rf) / 100 * T); return F - S if 'points' in t else F
    return more(i, t, n, q)
def more(i, t, n, q):
    r4, up = math.sqrt, lambda w: w in t
    if i == 's-16': v = n[0]; return v * 16 if up('Typical') else v / 16 * n[1] / 100 if up('points') else v / 16 * r4(int(re.search(r'(\d+)-trading', t).group(1))) if up('trading-day') else v / 16
    if i == 's-hor': return n[0] * r4({'one week': 1 / 52, 'one month': 1 / 12, 'three months': .25, 'six months': .5, 'nine months': .75}[re.search(r'for (.*?) in', t).group(1)])
    if i == 's-mov': S = f(r'Price ([\d.,]+?),? ', t); return f(r'scale ([\d.]+)', t) / S / r4(tm(t)) * 100 if up('IV in %') else S * f(r'IV ([\d.]+)', t) / 100 * r4(tm(t))
    if i == 's-rev': return n[0] + n[1] if up('breakeven') else n[0] * (2.5 if up('One ATM') else 1.25)
    if i == 's-iv': S = f(r'K = ([\d.,]+?),? ', t); p = f(r'(?:call|straddle) ([\d.]+)', t); return p / (.8 if up('straddle') else .4) / S / r4(tm(t)) * 100
    if i == 's-dte': return (f(r'call ([\d.]+)', t) / (.4 * f(r'K = ([\d.]+)', t) * f(r'IV ([\d.]+)', t) / 100)) ** 2
    if i == 's-scl': return n[0] * r4(n[3] / n[1]) * n[4] / n[2]
    if i == 's-fwd': k = f(r'the ([\d.]+) rule', t); return k * f(r'D = ([\d.]+)', t) * f(r'K = ([\d.]+)', t) * f(r'IV ([\d.]+)', t) / 100 * r4(tm(t))
    if i == 's-otm':
        F, A, K = f(r'F = ([\d.]+)', t), f(r'move ([\d.]+)', t), f(r'strike ([\d.]+)', t); a = 1 if up('Call') else -1; s = 0; H = 4000  # numerical expectation of the normal payoff
        for j in range(-H, H + 1): z = j * 8 / H; s += phi(z) * 8 / H * max(0, a * (F + A * z - K))
        return s
    if i == 's-dig': a, b, w, D = n; return (a - b) / w / D
    if i == 's-whi': return n[0] * (1.25 if up('standard deviation') else .85 if up('85%') else 1)
    if i == 'g-prm': S, p = f(r'K = ([\d.]+)', t), f(r'(?:call|put|straddle) ([\d.]+)', t); return p / 2 / S if up('straddle') else (.5 if up('call') else -.5) + p / 2 / S
    if i == 'g-atm': x = f(r'IV ([\d.]+)', t) / 100 * r4(tm(t)); return (.5 if up('Call') else -.5) + .2 * x
    if i == 'g-dst': F, K, x = f(r'F = ([\d.]+)', t), f(r'K = ([\d.]+)', t), f(r'T = ([\d.]+)', t); return (.5 if up('Call') else -.5) + .4 * ((F - K) / F / x + x / 2)
    if i == 'g-anc': z = n[-2] if False else f(r'= ([−\d.]+)', t); return N(z) - (0 if up('Call') else 1)
    if i == 'g-stk': F, x, z = f(r'F = ([\d.]+)', t), f(r'T = ([\d.]+)', t), f(r'= ([\d.]+)\)', t); return F * (1 + (1 if up('call') else -1) * z * x)
    if i == 'g-itm': x = f(r'T = ([\d.]+)', t); return 50 + (20 if up('Delta') else -20) * x
    if i == 'g-gam': return (.16 if up('0.16 rule') else .64) / f(r'(?:costs|straddle) ([\d.]+)', t)
    if i == 'g-veg':
        if up('0.004'): return .004 * f(r'K = ([\d.,]+?),? ', t) * r4(tm(t))
        p = n[0]; return p / n[1] if up('IV in %') else p * (1 + n[-1] / n[1]) if up('moves') else p / n[1]
    if i == 'g-the': return n[0] / 2 / -n[1] if up('Days left') else -n[0] / 2 / n[1]
    if i == 'g-lnk': S, v = n[0], n[1] / 100; return S * S * v * n[2] * n[3] / 100 if up('Vega') else -n[2] * 730 / (S * v) ** 2 if up('Gamma?') else -S * S * v * v * n[2] / 730
    if i == 'g-new': return (n[2] - n[0]) / n[1] if up('How many') else n[0] + n[1] * n[2]
    if i == 'g-scl': a, k = n[0], f(r'becomes ([\d.]+)×', t); return a * (r4(k) if up('premium') or up('vega') else 1 / r4(k))
    if i == 'g-fd': a, h, m, u = f(r'value: ([\d.]+)', t), f(r'at −(\d+)', t), f(r'at −\d+, ([\d.]+) now', t), f(r'now, ([\d.]+)', t); return (u - a) / 2 / h if up('Delta') else (u - 2 * m + a) / h / h
    if i == 'g-ela': return n[1] * n[0] / n[2]
    if i == 'h-net': return sum(int(a.replace('−', '-')) * 100 * float(b.replace('−', '-')) for a, b in re.findall(r'([+−]\d+) \w+ \(\S ([−\d.]+)\)', t))
    if i == 'h-hdg':
        if up('futures'): x = -n[0] / n[1]; return q['a'] if abs(abs(x % 1) - .5) < 1e-9 else round(x)
        return -(1 if up('Long') else -1) * n[0] * n[1] * 100
    if i == 'h-att': D, g, v, th, h, d = n[:6]; return -(D * h + g * h * h / 2 + th * d) / v
    if i == 'h-thm': c = n[2] if up('cost') else 0; return r4(2 * (c - n[1]) / n[0])
    if i == 'h-two':
        if up('You need'): g, v = n[0], n[1]; b1, b2 = [float(x) for x in re.search(r'B has \((\d+), (\d+)\)', t).groups()]; return (g * b2 - v * b1) / (2 * b2 - 5 * b1)
        D, g, d, go = n[:4]; k = -g / go; return -(D + k * d) if up('After') else k
    if i == 'h-csh': h = n[0] / 100; return n[1] * h if up('delta P&L') else n[1] * h * h / 2 if up('gamma P&L') else n[1] * h
    if i == 'h-rv':
        g = n[1]
        if up('breaks even'): iv, T, c = n[2] / 100, n[3], n[4]; return 100 * r4(iv * iv + c / (g * 5000 * T))
        return g * 5000 * ((n[2] / 100) ** 2 - (n[3] / 100) ** 2) * n[4]
    if i == 'h-2nd': return n[0] + n[1] * n[2] if up('charm') else n[0] * n[1] * n[2] if up('Vanna') else n[0] * f(r'IV ([+−\d]+)', t.replace('+', '')) ** 2 / 2
    if i == 'v-evt':
        if up('trading days'): k, k1, v, _, e = n[:5]; return math.hypot(v / 16 * r4(k1), e)
        return r4(n[0] ** 2 - n[1] ** 2) if up('Event move') else math.hypot(n[0], n[1])
    if i == 'v-smi':
        if up('ATM ') and up('call −') and t.startswith('ATM'): A, B, R = n[:3]; return A + B + (R / 2 if 'Δ call' in t else -R / 2)
        c, p, A = [float(x) for x in re.findall(r'([\d.]+)%', t)[:3]]; return c - p if up('Risk') else (c + p) / 2 - A
    if i == 'v-crs': return n[0] * n[2] / n[1] if up('ATM option') else n[0] + .5 * n[3] + n[2] * (n[5] - n[4])
    if i == 'v-spr': return n[0] * n[1] if up('Full') else n[0] / n[1]
    if i == 'v-skw': return n[0] + n[1] * n[2]
    if i == 'v-rea': m = nums(t.split('%:')[1].split('Ann')[0].rstrip('. ')); return 16 * r4(sum(x * x for x in m) / len(m))
    if i == 'v-bas':
        if up('Implied'): a, b, s = n[-3:]; return (s * s - (a / 2) ** 2 - (b / 2) ** 2) / (a * b / 2)
        a, b, c = n[-3:]; return r4((a / 2) ** 2 + (b / 2) ** 2 + 2 * c * a * b / 4)
    if i == 'x-car': S, F, T, rf = n[0], f(r'forward ([\d.]+)', t), f(r', ([\d.]+)-year', t), f(r'rate ([\d.]+)%', t); return rf + 100 * math.log(F / S) / T
    if i == 'x-del': return n[1] - 0 if False else (n[0] - n[1] / n[2] if up('Premium paid') else n[0] * n[1])
    if i == 'x-amt': return 100 * n[0] / n[1] if t.startswith('Premium') else n[0] * 1e6 * n[1] if up('in TRY?') or up('hedge') else n[0] * 1e6 * n[1] / n[2]
    if i == 'x-atm': K, F, v, T = n[0], n[1], n[2] / 100, n[3]; return (F - K) / (F * v * r4(T)) if up('sigmas') else n[4] * (F - K)
    if i == 'x-dns':
        F, x = n[0], n[1]; lo, hi = F * .5, F * 2; pa = up('adjusted')
        g = (lambda K: N(math.log(F / K) / x + x / 2) * 2 - 1) if not pa else (lambda K: K / F * (2 * N(math.log(F / K) / x - x / 2) - 1))
        for _ in range(90): m = (lo + hi) / 2; lo, hi = (m, hi) if g(m) > 0 else (lo, m)
        return lo
    if i == 'a-fly': h, b = n[0], n[1]; return b / h / h / (.95 if up('0.95') else 1)
    if i == 'a-tch': return 2 * n[0] if up('finishing above') else 200 * (1 - N(n[0]))
    if i == 'a-bac': return .4 * f(r'volatility ([\d.]+)', t) * r4(f(r'T = ([\d.]+)', t))
    if i == 'a-bnd': x = n[1]; return 100 * math.exp(-x * x / 2 + (x if up('Upper') else -x))
    if i == 'a-ame': return 0 if n[0] * (1 - n[1]) > n[2] else 1
    return None
def val1(x): return float(x.replace(',', '').replace('−', '-').replace('+', ''))
def g1(rx, t): m = re.search(rx, t); return val1(m.group(1))
def TT(t): return 0.25 if '3 months' in t else 1.0 if '1 year' in t else g1(r'T = ([\d.]+)', t)
UW = lambda z: phi(z) - z * (1 - N(z))
def fresh(i, t, c, q):
    """Topics added in 1.1.0. Greeks by finite differences of the price, desk cases by a second route."""
    D = r'([−+-]?[\d,.]*\d)'
    if i.startswith('gx-') and i not in ('gx-dir', 'gx-nam', 'gx-sgn', 'gx-uni'):
        S, K, v, T = g1(r'S = ' + D, c), g1(r'K = ' + D, c), g1(r'IV ' + D, c) / 100, g1(r'T = ' + D, c); r = g1(r'r = ' + D, c) / 100 if 'r = ' in c else 0; a = -1 if re.search(r'\bputs?\b', t) else 1
        def P(S=S, v=v, T=T, r=r):
            d1 = (math.log(S / K) + (r + v * v / 2) * T) / (v * math.sqrt(T)); d2 = d1 - v * math.sqrt(T); return a * (S * N(a * d1) - K * math.exp(-r * T) * N(a * d2))
        h = S * 1e-3; dl = lambda **k: (P(S=S + h, **k) - P(S=S - h, **k)) / (2 * h); ga = lambda S0=S, **k: (P(S=S0 + 4 * h, **k) + P(S=S0 - 4 * h, **k) - 2 * P(S=S0, **k)) / (16 * h * h); ve = lambda **k: (lambda v0: (P(v=v0 + .001, **{x: y for x, y in k.items() if x != 'v'}) - P(v=v0 - .001, **{x: y for x, y in k.items() if x != 'v'})) / .2)(k.get('v', v)); e = 1e-3 * T
        sh = g1(r'[Ll]ong (?:options |calls )?(?:on )?' + D, t) if re.search(r'[Ll]ong [a-z ]*\d', t) else 1; m = 100 if 'multiplier' in t else 1
        if i == 'gx-del': x = dl(); return x if 'Delta of' in t else -sh * m * x if 'share order' in t else sh * m * x * g1(r'moves ' + D, t)
        if i == 'gx-gam': x = ga(); return x if 'Gamma of' in t else x * g1(r'moves ' + D, t) if 'delta change' in t else .5 * sh * m * x * g1(r'moves ' + D, t) ** 2
        if i == 'gx-veg': return ve() * (sh * m * g1(r'moves ' + D, t) if 'P&L' in t else 1)
        if i == 'gx-the': return -(P(T=T + e) - P(T=T - e)) / (2 * e) / 365
        if i == 'gx-rho': return (P(r=r + .001) - P(r=r - .001)) / .2
        if i == 'gx-van': return (dl(v=v + .001) - dl(v=v - .001)) / .2 * (sh * g1(r'moves ' + D, t) if 'position delta' in t else 1)
        vm = lambda: (ve(v=v + .002) - ve(v=v - .002)) / .4
        if i == 'gx-vom': return vm() if 'moves' not in t else sh * (ve() * g1(r'moves ' + D, t) + .5 * vm() * g1(r'moves ' + D, t) ** 2)
        if i == 'gx-cha': x = -(dl(T=T + e) - dl(T=T - e)) / (2 * e) / 365; return x if 'Charm' in t else -sh * x * (3 if 'weekend' in t else 1)
        if i == 'gx-spd': return (P(S=S + 4 * h) - 2 * P(S=S + 2 * h) + 2 * P(S=S - 2 * h) - P(S=S - 4 * h)) / (2 * (2 * h) ** 3)
        if i == 'gx-zom': return (ga(v=v + .002) - ga(v=v - .002)) / .4
        if i == 'gx-col': return -(ga(T=T + e) - ga(T=T - e)) / (2 * e) / 365
        if i == 'gx-vet': return -(ve(T=T + e) - ve(T=T - e)) / (2 * e) / 365
    if i == 'gx-uni':
        S = g1(r'S = ' + D, t) if 'S = ' in t else 0
        if 'vega' in t: return g1(r'vega ' + D, t) * .01
        if 'Per calendar day?' in t: return g1(r'is ' + D, t) / 365
        if '252' in t: return g1(r'is ' + D, t) * 365 / 252
        if 'Delta change' in t: return g1(r'gamma ' + D, t) * S * .01
        if 'position delta' in t: return g1(r'delta ' + D, t) * S * .01
        return g1(r'gamma ' + D, t) * (S * .01) ** 2 / 2
    if i == 'gx-dir':
        z, f = g1(r'call ' + D, t), g1(r'φ = ' + D, t)
        if 'theta' in t.lower(): A = g1(r'scale ' + D, t); return -f * A / (2 * g1(D + r' days', t))
        if 'Gamma' in t: return f / g1(r'scale ' + D, t)
        if 'days left' in t: return -z * f / g1(D + r' days', t) / 2
        return (g1(r'vega ' + D, t) * z * z if 'vega' in t else z * f) / g1(r'IV ' + D, t)
    if i.startswith('o-'):
        X = lambda: (lambda S, v, T: (S, S * v / 100 * math.sqrt(T)))(g1(r'[SF] = (?:K = )?' + D, t), g1(r'IV ' + D, t), TT(t))
        if i == 'o-reh': S, A = X(); n = g1(r'(?:Long|Short) ' + D, t) * (1 if 'Long' in t else -1); return -n * 100 * .4 * g1(r'moves ' + D, t) / A
        if i == 'o-day': S, iv, G, h = g1(r'S = ' + D, t), g1(r'IV ' + D, t), g1(r'gamma \(?' + D, t), g1(r'moves ' + D, t); return G * S * S * (h * h - iv * iv / 256) / 20000
        if i == 'o-arb': S, K, d, C1, P1 = (g1(x + D, t) for x in ('S = ', 'K = ', 'factor ', 'Call ', 'put ')); return abs(C1 - P1 + d * K - S)
        if i == 'o-fst': S, A = X(); return .8 * A
        if i == 'o-vol': S, T = g1(r'S = ' + D, t), TT(t); n = g1(r'buy ' + D, t); a, b = g1(r'at ' + D, t), g1(r'marked at ' + D, t); return n * 100 * .4 * S * math.sqrt(T) * (b - a) / 100 - (g1(r'Fees ' + D, t) if 'Fees' in t else 0)
        if i == 'o-gth': a = [val1(x) for x in re.findall(r'gamma ' + D, t)]; b = [val1(x) for x in re.findall(r'theta ' + D, t)]; return b[0] - a[0] / a[1] * b[1]
        if i == 'o-sp3': k1, k2 = (val1(x) for x in re.search(r'(\d+)/(\d+)', t).groups()); p = g1(r'at ' + D, t); a = [val1(x) for x in re.findall(r'([\d.]+)%', t)]; y = (k2 - k1) * (a[0] + a[1] / 2) / 100 - p; return y * (g1(r'on ' + D, t) * 100 if 'spreads,' in t else 1)
        if i == 'o-bep': S, A = X(); return math.erfc(g1(r'pay ' + D, t) / A / math.sqrt(2))
        if i == 'o-aft': S, d, iv = g1(r'S = ' + D, t), g1(D + r' trading', t), g1(r'IV ' + D, t); return (.4 if 'ATM call' in t else .8) * S * iv / 1600 * math.sqrt(d - 1)
        if i == 'o-siz': p, m, iv, k, B = g1(r'at ' + D, t), g1(r'multiplier ' + D, t), g1(r'IV ' + D, t), g1(r'a ' + D + r'-sigma', t), g1(r'exceed ' + D, t); n = 0; one = p * m * iv / 1600 * k; return next(j for j in range(100000) if (j + 1) * one > B + 1e-6)
        if i == 'o-cov': S, K, C1, d = g1(r'at ' + D, t), g1(r'the ' + D + ' call', t), g1(r'call at ' + D, t), g1(D + ' days', t); return ((K / (S - C1)) - 1) * 100 * 365 / d
        if i in ('o-stg', 'o-csp', 'o-fly', 'o-itm'):
            S, A = X(); ks = [val1(x) for x in re.findall(r'(?<!IV )(?<!S = )(?<!T = )(\d+(?:\.\d+)?)(?=/| /| put| call)', t)]; nc = lambda K: A * UW((K - S) / A) if K >= S else S - K + A * UW((S - K) / A)
            if i == 'o-stg': return nc(ks[1]) + (nc(ks[0]) - S + ks[0])
            if i == 'o-itm': return nc(ks[0]) + (ks[0] - S if ' put ' in t else 0)
            if i == 'o-csp': return (nc(ks[0]) - nc(ks[1])) * (g1(D + ' contracts', t) * 100 if 'contracts' in t else 1)
            a, b, k3 = (val1(x) for x in re.search(r'butterfly ([\d.]+) / ([\d.]+) / ([\d.]*\d)', t).groups()); return nc(a) - 2 * nc(b) + nc(k3)
        if i == 'o-rrw': S, A = X(); z = g1(r'z = ' + D, t); return 2 * z * A if 'Distance' in t else S + (z if 'Call strike' in t else -z) * A
        if i == 'o-spd': n = g1(r'(?:Long|Short) ' + D, t) * (1 if 'Long' in t else -1); z = g1(r'against ' + D, t); return -n * 100 * (N(z) - .5)
        if i == 'o-dec': R, d, k = g1(r'costs ' + D, t), g1(r'with ' + D, t), g1(r'After ' + D, t); f = math.sqrt(1 - k / d); return R * f if 'value now' in t else R - R * f if 'points' in t else 100 - 100 * f
        if i == 'o-cal': S = g1(r'K = ' + D, t); a, b = re.search(r'the ([\d.]+)-year ATM call at IV (\d+)%, sell the ([\d.]+)-year at (\d+)', t), 0; T2, v2, T1, v1 = map(float, a.groups()); return .004 * S * (v2 * math.sqrt(T2) - v1 * math.sqrt(T1))
        if i == 'o-fxp': M, v, T, S = g1(D + ' million', t), g1(r'IV ' + D, t), TT(t), g1(r'rate ' + D, t); return .004 * v * math.sqrt(T) * M * 1e6 * (S if 'in TRY' in t else 1)
        if i == 'o-ksg': S, A = X(); k = abs(g1(r'moved ' + D, t)); y = (k - .8) * A * (1 if 'You buy' in t else -1); return y * (g1(r'(?:buy|sell) ' + D, t) * 100 if 'straddles' in t else 1)
        if i == 'o-div': S, K, d, df, C1 = (g1(x + D, t) for x in ('S = ', 'K = ', 'dividend ', 'factor ', 'call ')); F = S / df - d; return C1 - df * (F - K)
        if i == 'o-lev': S, C1, dl, B, m = (g1(x + D, t) for x in ('S = ', 'costs ', 'delta ', 'put ', 'moves ')); return B / C1 * dl * S * m / 100
        if i == 'o-qot': C1, iv, w = g1(r'worth ' + D, t), g1(r'IV ' + D, t), g1(r'quote ' + D, t); sh = g1(r'shade ' + D, t) if 'shade' in t else 0; return C1 * (iv - sh + (w / 2 if 'ask' in t else -w / 2)) / iv
    if i.startswith('k-'):
        cs = cards(t); rest = [x for x in D52 if x not in cs]; v = lambda x: x[0]
        if i == 'k-cop': m = re.search(r'max\((card − (\d+)|(\d+) − card)', t); f = (lambda x: max(x - int(m.group(2)), 0)) if m.group(2) else (lambda x: max(int(m.group(3)) - x, 0)); return sum(f(v(x)) for x in rest) / len(rest)
        if i == 'k-cmm': hd = int(g1(D + ' hidden', t)); s = sum(map(v, cs)); fv = sum(s + v(a) for a in rest) / len(rest) if hd == 1 else sum(s + v(a) + v(b) for a, b in itertools.combinations(rest, 2)) / C(len(rest), 2); b, a = (val1(x) for x in re.search(r'Market ([\d−]+) / (\d+)', t).groups()); return g1(r'size ' + D, t) * max(fv - a, b - fv)
        if i == 'k-cin': f = (lambda x: x[0] > 10) if 'face card' in t else (lambda x: x[0] <= 10) if '10 or lower' in t else (lambda x: x[0] > 7) if 'higher than 7' in t else (lambda x: x[1] in '♥♦'); g = [v(x) for x in rest if f(x)]; return sum(map(v, cs)) + sum(g) / len(g)
        if i == 'k-dkl': k, b = g1(r'least ' + D, t), g1(r'pays ' + D, t); p = dice(2, lambda x: sum(x) >= k); w = [j / 20000 for j in range(20000)]; return 100 * max(w, key=lambda f: p * math.log(1 + b * f) + (1 - p) * math.log(1 - f))
        if i == 'k-shp': p, m = g1(r'probability ' + D, t), g1(D + ' independent', t); z = m * (2 * p - 1) / math.sqrt(4 * m * p * (1 - p)); return N(z) if 'ahead' in t else z
        if i == 'k-bev': f, k = g1('^' + D, t), g1(r'shows ' + D, t); a, b = 1.0, f * .5 ** k; p = (a + b / 2) / (a + b); return 100 * p - g1(r'costs ' + D, t) if 'ticket' in t else p
        if i == 'k-gm': m = re.search(r'is (\d+) or (\d+)', t); lo, hi = map(float, m.groups()); pi = g1(D + '%', t) / 100; bh = pi + (1 - pi) / 2; bl = (1 - pi) / 2; a = (hi * bh + lo * bl) / (bh + bl); b = (hi * bl + lo * bh) / (bh + bl); return a if t.count('Ask that') else b if 'Bid that' in t else a - b
        if i == 'k-poi': m = g1('^' + D, t) * g1(r'probability ' + D, t) * g1(r'in ' + D + ' h', t); return math.exp(-m) if 'no fill' in t else m * g1(r'Edge ' + D, t) - (g1(r'cost ' + D, t) if 'cost' in t else 0)
        if i == 'k-dpc': k = int(g1(r'of ' + D + ' dice', t)); m = re.search(r'Value of max\((S − (\d+)|(\d+) − S)', t); return dice(k, (lambda x: max(sum(x) - int(m.group(2)), 0)) if m.group(2) else (lambda x: max(int(m.group(3)) - sum(x), 0)))
        if i == 'k-cst': k = int(re.search(r'(\d+) (?:hidden|dice)', t).group(1)); return .8 * math.sqrt(k * 35 / 12 if 'dice' in t else k * 14 * (1 - (k - 1) / 51))
        if i == 'k-hop': k, K = int(g1('^' + D, t)), int(g1(r'heads − ' + D, t)); return coins(k, lambda s: max(s.count('H') - K, 0))
        if i == 'k-cop2': K, x = g1(r'S − ' + D, t), g1(r'shows ' + D, t); now = sum(max(x + y - K, 0) for y in range(1, 7)) / 6; return now - dice(2, lambda z: max(sum(z) - K, 0)) if 'Change' in t else now
        if i == 'k-fil': a, s, b, m = g1(r'with ' + D, t), g1(r'earn ' + D, t), g1(r'side fills with ' + D, t), g1(r'loss ' + D, t); return (a * s - b * m) / 100 * (g1(r'of ' + D + ' rounds', t) if 'rounds' in t else 1)
        if i == 'k-var': a, x, b, y = (val1(z) for z in re.search(r'of ([\d,]+) at (\d+)% volatility and ([\d,]+) at (\d+)%', t).groups()); r = g1(r'correlation ' + D, t); u, w = a * x / 1600, b * y / 1600; return 1.645 * math.sqrt(u * u + w * w + 2 * r * u * w)
    return None
def model(q):
    i, t = q['id'], q['q']
    if i in ('s-04', 's-08', 'g-gam', 'g-veg') and 'S = K' in t and 'IV' in t: S = f(r'K = ([\d.,]+?),? ', t); b = bs(S, S, tm(t), f(r'IV ([\d.]+)%', t) / 100, 0, 0, -1 if 'put' in t else 1); return {'s-04': b['p'], 's-08': 2 * b['p'], 'g-gam': b['g'], 'g-veg': b['v']}[i]
    if i == 'g-dst': F, K, x = f(r'F = ([\d.]+)', t), f(r'K = ([\d.]+)', t), f(r'T = ([\d.]+)', t); return bs(F, K, 1, x, 0, 0, 1 if 'Call' in t else -1)['d']
    return None
def nmb(t): return [float(x) for x in re.findall(r'(?<![\w.])-?\d+(?:\.\d+)?', t)]
DR2 = collections.Counter(a + b for a in range(1, 7) for b in range(1, 7)); DR3 = collections.Counter(sum(x) for x in itertools.product(range(1, 7), repeat=3))
def qo(i, t, q):
    x = nmb(t); D = r'(-?[\d,.]*\d)'
    if i == 'q-odds': return x[1] / (x[0] + x[1]) if 'Odds of' in t else 100 / x[0] - 1
    if i == 'q-fair': o, p = x[0], x[2] / 100; return sum(p * o * 100 if w else -(1 - p) * 100 for w in (1, 0))
    if i == 'q-need': pot, bet = x[0], x[1]; return next(k / 1e6 for k in range(1, 10 ** 6) if k / 1e6 * (pot + bet) - (1 - k / 1e6) * bet >= -1e-3 * bet / 1000)
    if i == 'q-par': os = [float(y) for y in re.search(r'odds ([\d., ]+?)\.(?: |$)', t).group(1).split(', ')]; m = math.prod(os); return m if 'Combined' in t else 100 * ((g1(r'wins with ' + D, t) / 100) ** len(os) * m - 1)
    if i == 'q-3d': k = int(re.search(r'total of (\d+)', t).group(1)); return sum(v for s, v in DR3.items() if (s >= k if 'or more' in t else s <= k if 'or less' in t else s == k)) / 216
    if i == 'q-bef': L = [int(y) for y in re.findall(r'(?:total of|before) (\d+)', t)]; w = sum((1 - sum(DR2[y] for y in L) / 36) ** k * DR2[L[0]] / 36 for k in range(3000)); return w
    if i == 'q-alt':
        a, b = [eval(y) for y in re.findall(r'(\d+/\d+)', t)]; w = [0, 0]; live = 1.0
        for k in range(4000): p = (a, b)[k % 2]; w[k % 2] += live * p; live *= 1 - p
        return w[1 if 'go second' in t else 0]
    if i == 'q-rou':
        N = int(g1(r'\(' + D + ' pockets', t)); k = int(g1(D + ' number', t))
        if 'one spin' in t: return k / N
        if 'at least one' in t: return 1 - (1 - k / N) ** int(g1('for ' + D + ' spins', t))
        B = g1(r'stake ' + D, t); return -(B / k * 36 * k / N - B)
    if i == 'q-mar':
        k = int(re.search(r'after (\d+) losses|of (\d+) losses', t).group(1) or re.search(r'of (\d+) losses', t).group(1)); qq = 19 / 37
        if 'lost in all' in t: return sum(2 ** j for j in range(k))
        if 'Chance of' in t: return qq ** k
        return sum(qq ** j * (1 - qq) * (2 ** j - sum(2 ** m for m in range(j))) for j in range(k)) - qq ** k * sum(2 ** j for j in range(k))
    if i in ('q-out', 'q-two'):
        o = int(g1(D + ' outs', t)); N = 46 if 'turn. ' in t else 47
        if i == 'q-out': return o / N
        return sum(1 for a in range(47) for b in range(47) if a != b and (a < o or b < o)) / (47 * 46)
    if i == 'q-flop':
        if 'all three' in t: return 11 / 50 * 10 / 49 * 9 / 48
        k = 2 if 'of that rank' in t else 6 if 'ace-king' in t else 3 if 'ace-ten' in t else 4 if 'nines' in t else 8; return 1 - math.prod((50 - k - j) / (50 - j) for j in range(3))
    if i == 'q-call': o, pot, cl = g1(D + ' outs', t), g1(r'pot is ' + D, t), g1(r'call ' + D, t); return (o * pot - (46 - o) * cl) / 46
    if i == 'q-cnt': c = sum(1 if 2 <= r <= 6 else -1 if r == 1 or r >= 10 else 0 for r, s in vis(q)); return c if 'running' not in t else (float(re.search(r'count was (-?\d+)', t).group(1)) + c) / g1(D + ' decks', t)
    if i == 'q-ins': d, seen = g1('^' + D, t), g1(D + ' cards? (?:is|are) out', t); m = re.search(r'(\d+) of them', t); tn = 16 * d - (int(m.group(1)) if m else 0); N = 52 * d - seen; return 100 * (2 * tn / N - (N - tn) / N)
    if i == 'q-bust': h = vis(q); v = lambda c: min(10, c[0]); rest = [c for c in D52 if c not in h]; return sum(v(h[0]) + v(h[1]) + v(c) > 21 for c in rest) / len(rest)
ok = collections.Counter(); bad = collections.defaultdict(list); sk = collections.Counter(); mo = 0
for q in Q:
    try:
        y = qo(q['id'], q['q'].replace('−', '-'), q) if q['id'][:2] == 'q-' else fresh(q['id'], q['q'], q.get('c') or '', q) if q['id'][:2] in ('gx', 'o-', 'k-') else oracle(q)
    except Exception as e: bad[q['id']].append(('EXC ' + repr(e), q['q'], q['a'])); continue
    if y is None: sk[q['id']] += 1; continue
    if abs(y - q['a']) > max(2e-6 * abs(y), 1e-6 if q['id'] not in ('e-kel', 'h-att') else 2e-2, q['tol'] * (.6 if q['id'] in ('f-nor', 'g-veg', 'v-evt', 's-otm', 's-dte', 'g-the', 'g-lnk', 'a-tch', 'x-atm', 'o-stg', 'o-csp', 'o-fly', 'o-itm', 'o-spd', 'gx-spd', 'gx-zom', 'gx-van', 'gx-cha', 'gx-col', 'gx-vom', 'gx-del', 'gx-the') else .35)): bad[q['id']].append((y, q['q'], q['a']))
    else: ok[q['id']] += 1
    if q.get('m') is not None:
        z = model(q)
        if z is not None:
            if abs(z - q['m']) > max(1e-9, abs(z) * 2e-3): bad[q['id'] + ' model'].append((z, q['q'], q['m']))
            else: mo += 1
print(f'{len(Q)} questions; {sum(ok.values())} answers recomputed independently in {len(ok)} skills, {mo} model values; {sum(len(b) for b in bad.values())} mismatches')
print('not covered here (checked by lab_math.mjs instead):', ' '.join(sorted(sk)))
for k, b in bad.items(): print(k, len(b), b[:2])
sys.exit(1 if bad else 0)

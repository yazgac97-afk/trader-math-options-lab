# Makes every icon and start picture of the Android app and the small page icon from pack/icon.ico. Needs Pillow and numpy.
import os, glob
import numpy as np
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); R = D + '/../android/app/src/main/res'; I = Image.open(D + '/icon.ico'); S = I.ico.getimage(max(I.ico.sizes())).convert('RGBA')
def full(im):
    """the same picture without transparent corners: every row is continued to the edge in its own colour"""
    a = np.array(im); h, w = a.shape[:2]; solid = a[..., 3] > 250
    for y in range(h):
        x = np.flatnonzero(solid[y])
        if len(x): a[y, :x[0] + 2] = a[y, min(x[0] + 2, w - 1)]; a[y, x[-1] - 1:] = a[y, x[-1] - 2]
    a[..., 3] = 255; return Image.fromarray(a)
Q = full(S)
def fit(w, h, k, bg=(0, 0, 0, 0), src=S):
    im = Image.new('RGBA', (w, h), bg); s = round(min(w, h) * k); im.alpha_composite(src.resize((s, s), Image.LANCZOS), ((w - s) // 2, (h - s) // 2)); return im
def layer(n, k=.70):
    """adaptive icon: the phone cuts its own shape out of the middle two thirds, so the picture fills that and runs on to the edge"""
    s = round(n * k); p = (n - s) // 2; return Image.fromarray(np.pad(np.array(Q.resize((s, s), Image.LANCZOS)), ((p, n - s - p), (p, n - s - p), (0, 0)), mode='edge'))
def ring(n):
    m = Image.new('L', (n * 4, n * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, n * 4 - 1, n * 4 - 1), fill=255); im = Q.resize((n, n), Image.LANCZOS); im.putalpha(m.resize((n, n), Image.LANCZOS)); return im
for f in glob.glob(R + '/mipmap-*/*.png'):
    n = Image.open(f).width; (layer(n) if 'foreground' in f else ring(n) if 'round' in f else fit(n, n, 1)).save(f)
for f in glob.glob(R + '/drawable*/splash.png'):
    w, h = Image.open(f).size; fit(w, h, .34, (16, 18, 21, 255)).convert('RGB').save(f)
fit(128, 128, 1).save(D + '/../src/icon64.png')

# Makes every icon and start picture of the Android app and the small page icon from pack/icon.ico. Needs Pillow.
import os, glob
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); R = D + '/../android/app/src/main/res'; S = Image.open(D + '/icon.ico').convert('RGBA')
def fit(w, h, k, bg=(0, 0, 0, 0), circle=False):
    im = Image.new('RGBA', (w, h), bg); s = round(min(w, h) * k); im.alpha_composite(S.resize((s, s), Image.LANCZOS), ((w - s) // 2, (h - s) // 2))
    if circle: m = Image.new('L', (w * 4, w * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, w * 4 - 1, w * 4 - 1), fill=255); im.putalpha(m.resize((w, w), Image.LANCZOS))
    return im
for f in glob.glob(R + '/mipmap-*/*.png'):
    n = Image.open(f).width; (fit(n, n, .52) if 'foreground' in f else fit(n, n, .76, (0, 0, 0, 255), True) if 'round' in f else fit(n, n, 1)).save(f)
for f in glob.glob(R + '/drawable*/splash.png'):
    w, h = Image.open(f).size; fit(w, h, .34, (16, 18, 21, 255)).convert('RGB').save(f)
fit(128, 128, 1).save(D + '/../src/icon64.png')

# Draws every icon and start picture of the Android app and the Windows icon from the two SVG files. Needs cairosvg and Pillow.
import io, os, glob, cairosvg
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)); R = D + '/../android/app/src/main/res'
def png(svg, n): return Image.open(io.BytesIO(cairosvg.svg2png(url=D + svg, output_width=n, output_height=n))).convert('RGBA')
def rounded(n, rnd):
    im = png('/../icon.svg', n * 4); m = Image.new('L', im.size, 0); g = ImageDraw.Draw(m); w = im.width
    g.ellipse((0, 0, w - 1, w - 1), fill=255) if rnd else g.rounded_rectangle((0, 0, w - 1, w - 1), w // 5, fill=255); im.putalpha(m); return im.resize((n, n), Image.LANCZOS)
for f in glob.glob(R + '/mipmap-*/*.png'):
    n = Image.open(f).width; (png('/icon-fg.svg', n) if 'foreground' in f else rounded(n, 'round' in f)).save(f)
for f in glob.glob(R + '/drawable*/splash.png'):
    W, H = Image.open(f).size; im = Image.new('RGB', (W, H), '#101215'); n = min(W, H) // 3; k = png('/../icon.svg', n); im.paste(k, ((W - n) // 2, (H - n) // 2), k); im.save(f)
rounded(256, False).save(D + '/icon.ico', sizes=[(s, s) for s in (16, 24, 32, 48, 64, 128, 256)])

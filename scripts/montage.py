"""Tile a tall narrow screenshot into side-by-side columns for quick review."""
import sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
colh = int(sys.argv[3]) if len(sys.argv) > 3 else 2400
im = Image.open(src).convert("RGB")
W, H = im.size
cols = [im.crop((0, y, W, min(H, y + colh))) for y in range(0, H, colh)]
per = int(sys.argv[4]) if len(sys.argv) > 4 else 5
for k in range(0, len(cols), per):
    group = cols[k:k + per]
    m = Image.new("RGB", (len(group) * (W + 20), colh), (60, 60, 60))
    for i, c in enumerate(group):
        m.paste(c, (i * (W + 20), 0))
    m.thumbnail((1800, 2000))
    m.save(f"{out}-{k // per}.jpg", quality=78)
print((len(cols) + per - 1) // per)

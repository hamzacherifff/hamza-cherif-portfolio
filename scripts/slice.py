import sys
from PIL import Image
src, prefix, h = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 1800
im = Image.open(src)
W, H = im.size
n = 0
for y in range(0, H, h):
    c = im.crop((0, y, W, min(H, y + h)))
    c.thumbnail((1100, 1400))
    c.save(f"{prefix}-{n}.jpg", quality=80); n += 1
print(n)

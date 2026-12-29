# Rebuilds the browser tab icons from the logo's two arrowheads (needs: pip install pillow).
# Run from the project root: python tools/build_favicon.py
# The arrowheads sit closer together and slightly taller than in the full logo so they stay readable at 16px.
from PIL import Image, ImageDraw

GOLD, BLUE, WHITE = '#FFBD59', '#004AAD', '#FFFFFF'
# same points as tools/build_logo.py
GOLD_CHEV = [(171, 163.5), (22.1, 250), (171, 336.5), (171, 287.5), (106.5, 250), (171, 212.5)]
BLUE_CHEV = [(328, 163.5), (477.7, 250), (328, 336.5), (328, 287.9), (393.5, 250), (328, 212.1)]
BOX, WIDTH, GAP, STRETCH, RADIUS = 64, 58, 22, 1.35, 14

scale = WIDTH / (148.9 + GAP + 149.7)
left = (BOX - WIDTH) / 2


def place(points, shift):
    return [(left + (x - shift) * scale, BOX / 2 + (y - 250) * scale * STRETCH) for x, y in points]


gold = place(GOLD_CHEV, 22.1)
blue = place(BLUE_CHEV, 328 - 148.9 - GAP)


def path(points):
    return 'M' + 'L'.join(f'{x:.2f} {y:.2f}' for x, y in points) + 'Z'


with open('public/favicon.svg', 'w', newline='\n') as f:
    f.write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {BOX} {BOX}">'
        f'<rect width="{BOX}" height="{BOX}" rx="{RADIUS}" fill="{WHITE}"/>'
        f'<path d="{path(gold)}" fill="{GOLD}"/><path d="{path(blue)}" fill="{BLUE}"/></svg>\n'
    )


def png(name, size, rounded=True):
    big = 2048
    k = big / BOX
    im = Image.new('RGBA', (big, big), (255, 255, 255, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, big - 1, big - 1), radius=RADIUS * k if rounded else 0, fill=WHITE)
    for points, colour in ((gold, GOLD), (blue, BLUE)):
        d.polygon([(x * k, y * k) for x, y in points], fill=colour)
    im.resize((size, size), Image.LANCZOS).save(f'public/{name}', optimize=True)


png('favicon-32.png', 32)
png('favicon.png', 192)
png('favicon-512.png', 512)
png('apple-touch-icon.png', 180, rounded=False)  # phones round the corners themselves

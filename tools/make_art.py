"""Draws every picture on the site from scratch. Run: python3 tools/make_art.py"""
import math, random
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / "assets" / "art"

def rgb(h, a=255):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (a,)

INK = "#3a1c14"

def new(w, h):
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    return img, ImageDraw.Draw(img)

def box(d, x, y, w, h, c):
    if w > 0 and h > 0:
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=rgb(c))

def dot(d, x, y, c):
    d.point((x, y), fill=rgb(c))

def poly(d, pts, c):
    d.polygon(pts, fill=rgb(c))

def oval(d, x, y, w, h, c):
    d.ellipse([x, y, x + w - 1, y + h - 1], fill=rgb(c))

def outline(img, c=INK):
    """Put a one pixel border around everything opaque."""
    src = img.load()
    out = img.copy()
    dst = out.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            if src[x, y][3]:
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                i, j = x + dx, y + dy
                if 0 <= i < w and 0 <= j < h and src[i, j][3] == 255:
                    dst[x, y] = rgb(c)
                    break
    return out

def save(img, name):
    img.save(OUT / f"{name}.png")

# Season palettes: leaves and grass run dark to light.
SEASONS = {
    "spring": dict(leaf=["#1f5a38", "#2f7f3c", "#55a840", "#8fcf4a", "#cdea6e"], grass=["#3f8a34", "#5aa838", "#74bf3e", "#97d24a", "#c3e766"],
                   far=["#7d9fd0", "#93b4dc", "#c9def0"], hill=["#3e8660", "#52a068", "#74ba6c"], petal=["#ffffff", "#ff9fc4", "#ffd94a", "#b99cff"]),
    "summer": dict(leaf=["#15492f", "#1f6b36", "#368d34", "#63b236", "#a6d84a"], grass=["#2f7a2c", "#478f2c", "#5ea832", "#80c03a", "#b0d94c"],
                   far=["#668fca", "#7fa8da", "#bdd8f0"], hill=["#2c7450", "#3d8c52", "#5ca652"], petal=["#ffd23c", "#ff6a4a", "#ffffff", "#ff9a2a"]),
    "fall":   dict(leaf=["#6e2418", "#a33c1c", "#d4621f", "#f0932a", "#ffc84a"], grass=["#8a6a24", "#a8832a", "#c29c32", "#d8b640", "#eed060"],
                   far=["#8f7ba8", "#ab93b8", "#e0c4c8"], hill=["#8d5a34", "#ad7438", "#cc9440"], petal=["#c8402c", "#f08c28", "#8c4a9c", "#ffd04a"]),
    "winter": dict(leaf=["#4a6890", "#7c9cc0", "#aac4dc", "#d6e6f2", "#ffffff"], grass=["#a8bed8", "#c2d4e8", "#d8e6f2", "#eaf2f9", "#ffffff"],
                   far=["#8c9cc4", "#a8b8d8", "#eef4fc"], hill=["#7f9cbc", "#9db8d2", "#c4d9ea"], petal=["#ffffff", "#cfe4ff", "#ffffff", "#e8f2ff"]),
}

def foliage(d, rnd, cx, cy, rx, ry, pal, n):
    """A leafy mass: overlapping clumps lit from the upper left."""
    def clump(x, y, r):
        oval(d, x - r, y - r, r * 2 + 1, r * 2, pal[1])
        oval(d, x - r, y - r, r * 2 - 1, r * 2 - 2, pal[2])
        oval(d, x - r + 1, y - r, r, r - 1, pal[3])
        for _ in range(3):
            dot(d, x - rnd.randint(0, r - 1), y - rnd.randint(1, r - 1), pal[4])
    oval(d, cx - rx, cy - ry, rx * 2, ry * 2, pal[0])
    spots = []
    for _ in range(n):
        a, k = rnd.random() * math.tau, math.sqrt(rnd.random())
        spots.append((int(cx + math.cos(a) * k * (rx - 3)), int(cy + math.sin(a) * k * (ry - 3))))
    for x, y in sorted(spots, key=lambda p: p[1]):
        shade = pal if y < cy + ry * 0.35 else [pal[0], pal[0], pal[1], pal[2], pal[3]]
        r = rnd.randint(4, 7)
        oval(d, x - r, y - r, r * 2 + 1, r * 2, shade[1])
        oval(d, x - r, y - r, r * 2 - 1, r * 2 - 2, shade[2])
        oval(d, x - r + 1, y - r + 1, r, r - 2, shade[3])
        dot(d, x - r // 2, y - r // 2, shade[4])
        dot(d, x - r // 2 + 2, y - r // 2 - 1, shade[4])

def oak(season):
    p = SEASONS[season]["leaf"]
    rnd = random.Random(11)
    img, d = new(72, 92)
    poly(d, [(31, 52), (42, 52), (43, 80), (50, 90), (40, 87), (36, 90), (31, 87), (22, 90), (30, 79)], "#8a4a26")
    box(d, 32, 52, 3, 34, "#b0672f")
    box(d, 40, 54, 2, 30, "#5e2e1c")
    for y in range(60, 84, 6):
        box(d, 35, y, 3, 1, "#5e2e1c")
    for cx, cy, rx, ry, n in [(19, 45, 17, 14, 16), (53, 45, 17, 14, 16), (36, 52, 18, 12, 14), (36, 24, 22, 21, 34), (23, 33, 17, 15, 16), (49, 33, 17, 15, 16)]:
        foliage(d, rnd, cx, cy, rx, ry, p, n)
    if season == "spring":
        for _ in range(38):
            x, y = rnd.randint(10, 60), rnd.randint(10, 55)
            if img.getpixel((x, y))[3]:
                box(d, x, y, 2, 2, "#ffb7d2"); dot(d, x, y, "#ffffff")
    save(outline(img, "#2a1a1c"), f"oak-{season}")

def pine(season):
    p = SEASONS[season]["leaf"]
    if season == "fall":
        p = SEASONS["summer"]["leaf"]
    if season == "winter":
        p = ["#1d4250", "#2c5c66", "#47807e", "#6fa296", "#a8c8bc"]
    rnd = random.Random(5)
    img, d = new(48, 80)
    box(d, 20, 64, 8, 14, "#8a4a26"); box(d, 21, 64, 2, 14, "#b0672f"); box(d, 26, 64, 2, 14, "#5e2e1c")
    for top, bottom, half in [(34, 68, 22), (20, 52, 18), (8, 36, 14), (1, 22, 9)]:
        poly(d, [(24, top), (24 + half, bottom - 3), (24, bottom), (24 - half, bottom - 3)], p[1])
        poly(d, [(24, top + 1), (24, bottom - 3), (25 - half, bottom - 4)], p[2])
        for x in range(24 - half, 24 + half, 4):
            tip = bottom - 3 + (2 if (x // 4) % 2 else 0)
            poly(d, [(x, tip - 3), (x + 4, tip - 3), (x + 2, tip + 1)], p[0] if x > 24 else p[1])
        for _ in range(half * 2):
            y = rnd.randint(top + 5, bottom - 6)
            spread = int(half * (y - top) / (bottom - top)) - 2
            if spread > 1:
                x = 24 + rnd.randint(-spread, spread)
                box(d, x, y, 2, 1, p[3] if x < 25 else p[0])
        if season == "winter":
            poly(d, [(24, top), (24 + half // 2, top + (bottom - top) // 2), (27, top + (bottom - top) // 2 - 3), (24, top + (bottom - top) // 2 + 1),
                     (20, top + (bottom - top) // 2 - 3), (24 - half // 2, top + (bottom - top) // 2)], "#f2f8ff")
    save(outline(img, "#142a24"), f"pine-{season}")

def bush(season):
    img, d = new(28, 20)
    rnd = random.Random(3)
    p = SEASONS[season]["leaf"]
    for cx, cy, rx, ry in [(9, 12, 8, 6), (19, 12, 8, 6), (14, 9, 9, 8)]:
        foliage(d, rnd, cx, cy, rx, ry, p, 8)
    if season != "winter":
        for x, y in [(7, 9), (17, 6), (20, 13), (12, 14)]:
            box(d, x, y, 2, 2, "#d8344a" if season != "spring" else "#ff8fbc"); dot(d, x, y, "#ffd8e0")
    save(outline(img, "#2a1a1c"), f"bush-{season}")

def ground(season):
    g = SEASONS[season]["grass"]
    rnd = random.Random(21)
    img, d = new(64, 64)
    box(d, 0, 0, 64, 64, g[2])
    def put(x, y, c):
        dot(d, x % 64, y % 64, c)
    for _ in range(26):
        x, y = rnd.randrange(64), rnd.randrange(64)
        for i in range(rnd.randint(2, 5)):
            put(x + i, y, g[3]); put(x + i + 1, y + 1, g[3])
    for _ in range(11):
        x, y = rnd.randrange(64), rnd.randrange(64)
        for dx, dy, c in [(0, 0, 1), (0, 1, 1), (2, -1, 1), (2, 0, 1), (2, 1, 1), (4, 0, 1), (4, 1, 1), (1, 2, 0), (3, 2, 0), (2, -2, 4), (0, -1, 3), (4, -1, 3)]:
            put(x + dx, y + dy, g[c])
    for i, (x, y) in enumerate([(10, 14), (44, 40), (26, 54)]):
        c = SEASONS[season]["petal"][i]
        for dx, dy in [(0, 1), (1, 0), (2, 1), (1, 2)]:
            put(x + dx, y + dy, c)
        put(x + 1, y + 1, "#ffcf3a" if season != "winter" else "#b8d0ee")
    save(img, f"ground-{season}")

def path(season):
    g = SEASONS[season]["grass"]
    dirt = ["#9a6234", "#bd8246", "#d69e5a", "#e8ba74"] if season != "winter" else ["#8f9ab4", "#aeb9d0", "#c6d0e2", "#e0e7f2"]
    rnd = random.Random(8)
    img, d = new(64, 30)
    box(d, 0, 3, 64, 24, dirt[2])
    for _ in range(130):
        x, y = rnd.randrange(63), rnd.randrange(5, 25)
        box(d, x, y, rnd.randint(1, 3), 1, rnd.choice([dirt[1], dirt[3], dirt[1]]))
    for _ in range(7):
        x, y = rnd.randrange(2, 58), rnd.randrange(8, 21)
        box(d, x, y, 4, 3, dirt[0]); box(d, x, y, 3, 2, dirt[3])
    for x in range(64):
        a = 3 + int(1.6 * math.sin(x * math.tau / 32) + rnd.random() * 1.6)
        b = 26 + int(1.6 * math.sin(x * math.tau / 21.34) - rnd.random() * 1.6)
        box(d, x, 0, 1, a, g[2]); dot(d, x, a, g[1]); dot(d, x, a + 1, dirt[0])
        box(d, x, b, 1, 30 - b, g[2]); dot(d, x, b - 1, dirt[3]); dot(d, x, b, g[3])
    save(img, f"path-{season}")

def mountains(season):
    far = SEASONS[season]["far"]
    img, d = new(320, 90)
    rnd = random.Random(2)
    def ridge(points, c, light, snow):
        poly(d, points + [(320, 90), (0, 90)], c)
        for i in range(1, len(points) - 1):
            x, y = points[i]
            if y < points[i - 1][1] and y < points[i + 1][1]:
                poly(d, [(x, y), (x - 22, y + 26), (x - 9, y + 21), (x - 4, y + 28), (x + 1, y + 9)], light)
                poly(d, [(x, y), (x - 10, y + 12), (x - 5, y + 10), (x - 2, y + 15), (x + 2, y + 9), (x + 6, y + 13), (x + 10, y + 11)], snow)
    ridge([(0, 52), (34, 20), (66, 46), (104, 8), (150, 50), (186, 28), (214, 48), (258, 14), (296, 44), (320, 52)], far[0], far[1], far[2])
    ridge([(0, 70), (28, 52), (58, 66), (92, 46), (128, 68), (170, 54), (206, 72), (240, 50), (284, 70), (320, 70)], far[1], far[1], far[1])
    for _ in range(260):
        x, y = rnd.randrange(320), rnd.randrange(60, 90)
        if img.getpixel((x, y))[3]:
            box(d, x, y, 3, 1, far[0])
    save(img, f"mountains-{season}")

def hills(season):
    h = SEASONS[season]["hill"]
    img, d = new(320, 56)
    rnd = random.Random(9)
    def row(base, c, light, size):
        for x in range(0, 320, 9):
            top = base + int(6 * math.sin(x * math.tau / 160) + 3 * math.sin(x * math.tau / 64)) + rnd.randint(-2, 2)
            for shift in (-320, 0, 320):
                cx = x + shift
                poly(d, [(cx, top - size), (cx + 7, top + 4), (cx - 7, top + 4)], c)
                poly(d, [(cx, top - size), (cx - 6, top + 3), (cx - 2, top + 2)], light)
            box(d, x - 5, top + 3, 14, 56 - top, c)
    row(18, h[0], h[1], 12)
    row(32, h[1], h[2], 10)
    row(46, h[2], h[2], 7)
    save(img, f"hills-{season}")

def window(d, x, y, w=14, h=14, snow=False):
    box(d, x - 2, y - 2, w + 4, h + 4, INK)
    box(d, x - 1, y - 1, w + 2, h + 2, "#e8c080")
    box(d, x, y, w, h, "#4a86b8")
    poly(d, [(x, y), (x + w - 5, y), (x, y + h - 5)], "#8fd0e8")
    dot(d, x + 2, y + 2, "#ffffff"); dot(d, x + 3, y + 2, "#ffffff"); dot(d, x + 2, y + 3, "#ffffff")
    box(d, x + w // 2 - 1, y, 2, h, "#e8c080"); box(d, x, y + h // 2 - 1, w, 2, "#e8c080")
    box(d, x - 3, y + h + 2, w + 6, 3, "#9a5a2c"); box(d, x - 3, y + h + 2, w + 6, 1, "#d8944a")

def roof(d, img, cx, top, bottom, half_top, half_bottom, colors, snow):
    """Shingled roof drawn as offset rows."""
    dark, mid, light = colors
    for y in range(top, bottom):
        k = (y - top) / (bottom - top)
        half = int(half_top + (half_bottom - half_top) * k)
        row = (y - top) // 5
        inner = (y - top) % 5
        box(d, cx - half, y, half * 2, 1, dark if inner == 4 else light if inner == 0 else mid)
        if inner != 4:
            for x in range(cx - half + (row % 2) * 4, cx + half, 8):
                dot(d, x, y, dark)
        box(d, cx - half, y, 2, 1, "#ffd8a0"); box(d, cx + half - 2, y, 2, 1, dark)
    box(d, cx - half_top - 1, top - 3, half_top * 2 + 2, 4, dark); box(d, cx - half_top - 1, top - 3, half_top * 2 + 2, 1, light)
    box(d, cx - half_bottom - 1, bottom, half_bottom * 2 + 2, 3, "#5c2418")
    if snow:
        box(d, cx - half_top - 2, top - 5, half_top * 2 + 4, 7, "#ffffff")
        for x in range(cx - half_top - 2, cx + half_top, 7):
            oval(d, x, top - 1, 9, 6, "#ffffff")
        for x in range(cx - half_bottom, cx + half_bottom - 4, 6):
            oval(d, x, bottom - 3, 8, 5, "#e4f0fc")

def planks(d, x, y, w, h, base, dark, light, step=6):
    box(d, x, y, w, h, base)
    for j in range(y, y + h, step):
        box(d, x, j, w, 1, light); box(d, x, j + step - 1, w, 1, dark)
        for i in range(x + 5 + (j * 7) % 19, x + w - 2, 23):
            box(d, i, j + 1, 1, step - 2, dark)

def farmhouse(season):
    snow = season == "winter"
    img, d = new(132, 112)
    # chimney
    box(d, 94, 8, 14, 34, "#8c8490")
    for j in range(10, 40, 5):
        box(d, 94, j, 14, 1, "#5c5668"); box(d, 99 + (j % 2) * 4, j, 1, 5, "#5c5668")
    box(d, 92, 6, 18, 5, "#6c6678"); box(d, 92, 6, 18, 1, "#c4bcc8")
    planks(d, 14, 56, 104, 46, "#d89a54", "#a4662e", "#f0bc74")
    roof(d, img, 66, 18, 58, 38, 62, ("#7c2a1e", "#b4462a", "#da6a38"), snow)
    # gable over the door
    poly(d, [(28, 60), (50, 34), (72, 60)], "#f0bc74")
    poly(d, [(26, 60), (50, 31), (74, 60), (70, 60), (50, 37), (30, 60)], "#7c2a1e")
    d.line([(27, 59), (50, 31)], fill=rgb("#ffb066"))
    oval(d, 44, 43, 12, 12, INK); oval(d, 45, 44, 10, 10, "#8fd0e8"); box(d, 49, 44, 2, 10, "#e8c080"); box(d, 45, 48, 10, 2, "#e8c080")
    planks(d, 30, 60, 40, 42, "#c8844a", "#8c5026", "#e4a862")
    # door
    box(d, 39, 69, 22, 33, INK); box(d, 40, 70, 20, 32, "#8a4424")
    for i in (44, 49, 54):
        box(d, i, 71, 1, 31, "#5c2a18")
    box(d, 40, 70, 20, 2, "#b8662e"); box(d, 55, 86, 3, 3, "#ffd84a"); dot(d, 55, 86, "#ffffff")
    window(d, 80, 70, 14, 15); window(d, 99, 70, 12, 15)
    window(d, 17, 70, 8, 15)
    for x in (14, 28, 70, 115):
        box(d, x, 58, 3, 44, "#8c5026"); box(d, x, 58, 1, 44, "#f0bc74")
    # stone footing and porch step
    box(d, 12, 102, 108, 8, "#9a929c")
    for i in range(12, 120, 12):
        box(d, i, 102, 1, 8, "#625a6c"); box(d, i + 1, 102, 11, 1, "#c8c0c8")
    box(d, 34, 104, 32, 6, "#c8844a"); box(d, 34, 104, 32, 2, "#f0bc74")
    flowers = SEASONS[season]["petal"]
    for k, x in enumerate((77, 81, 85, 89, 93, 98, 102, 106, 110)):
        if not snow:
            box(d, x, 85, 2, 3, "#3f8a34"); box(d, x, 83 + k % 2, 3, 3, flowers[k % 4])
    save(outline(img), f"house-{season}")

def barn(season):
    snow = season == "winter"
    img, d = new(104, 96)
    planks(d, 12, 46, 80, 42, "#b83c30", "#7c2024", "#dc5c40")
    poly(d, [(12, 47), (22, 24), (52, 12), (82, 24), (92, 47)], "#b83c30")
    for j in range(24, 46, 6):
        box(d, 20 - (j - 24) // 3, j, 64 + (j - 24) * 2 // 3, 1, "#dc5c40")
    top = [(5, 49), (17, 21), (52, 6), (87, 21), (99, 49), (91, 49), (81, 27), (52, 14), (23, 27), (13, 49)]
    poly(d, top, "#ffffff" if snow else "#5c5470")
    d.line([(6, 47), (18, 21), (52, 7), (86, 21), (98, 47)], fill=rgb("#c8dcf4" if snow else "#9088a4"), width=2)
    window(d, 45, 28, 14, 12)
    box(d, 34, 56, 36, 32, INK); box(d, 35, 57, 34, 31, "#8c2c28")
    for x0 in (36, 53):
        box(d, x0, 58, 15, 30, "#a83830")
        d.line([(x0, 58), (x0 + 14, 87)], fill=rgb("#f4e0c0"), width=2)
        d.line([(x0 + 14, 58), (x0, 87)], fill=rgb("#f4e0c0"), width=2)
        for a, b, w, h in [(x0, 58, 15, 2), (x0, 86, 15, 2), (x0, 58, 2, 30), (x0 + 13, 58, 2, 30)]:
            box(d, a, b, w, h, "#f4e0c0")
    window(d, 19, 60, 9, 10); window(d, 77, 60, 9, 10)
    for x in (12, 89):
        box(d, x, 46, 3, 42, "#f4e0c0")
    box(d, 10, 88, 84, 6, "#9a929c")
    for i in range(10, 94, 10):
        box(d, i, 88, 1, 6, "#625a6c"); box(d, i + 1, 88, 9, 1, "#c8c0c8")
    save(outline(img), f"barn-{season}")

def fence():
    img, d = new(18, 22)
    for y in (8, 14):
        box(d, 0, y, 18, 3, "#b87438"); box(d, 0, y, 18, 1, "#e8aa60")
    box(d, 5, 3, 7, 17, "#c88444"); box(d, 5, 3, 2, 17, "#ecb468"); box(d, 10, 3, 2, 17, "#8c5026"); box(d, 6, 2, 5, 1, "#f4cc88")
    dot(d, 8, 9, INK); dot(d, 8, 15, INK)
    o = outline(img)
    px, op = img.load(), o.load()
    for y in range(22):
        for x in (0, 17):
            if not px[x, y][3]:
                op[x, y] = (0, 0, 0, 0)
    save(o, "fence")

def crops():
    sheet, _ = new(80, 22)
    for k in range(4):
        img, d = new(20, 22)
        oval(d, 2, 15, 16, 6, "#6e3e24"); box(d, 5, 16, 10, 2, "#96582e")
        if k == 0:
            box(d, 9, 12, 2, 4, "#4a9a34"); oval(d, 5, 10, 5, 3, "#8fd04a"); oval(d, 11, 10, 5, 3, "#8fd04a")
        else:
            for x, y in [(3, 9), (11, 8), (6, 4)]:
                oval(d, x, y, 8, 7, "#2f7f34"); oval(d, x + 1, y, 5, 4, "#63b83a"); dot(d, x + 2, y + 1, "#b8e860")
        if k == 2:  # pumpkin
            oval(d, 4, 10, 13, 9, "#d86018"); oval(d, 6, 10, 5, 8, "#f88c28"); box(d, 8, 11, 2, 3, "#ffc060"); box(d, 9, 8, 2, 3, "#4a7a28")
        if k == 3:  # berries
            for x, y in [(4, 11), (12, 12), (8, 7)]:
                oval(d, x, y, 5, 5, "#d02c48"); dot(d, x + 1, y + 1, "#ffb0bc")
        sheet.alpha_composite(outline(img, "#2a1a1c"), (k * 20, 0))
    save(sheet, "crops")

def mailbox():
    img, d = new(24, 36)
    box(d, 10, 18, 5, 16, "#a8662e"); box(d, 10, 18, 2, 16, "#d89450")
    oval(d, 3, 4, 18, 14, "#3c78b0"); box(d, 3, 11, 18, 9, "#3c78b0")
    oval(d, 5, 5, 12, 8, "#68aad8"); box(d, 5, 10, 6, 8, "#68aad8"); box(d, 3, 18, 18, 2, "#285484")
    box(d, 8, 12, 9, 2, INK); box(d, 19, 1, 2, 11, "#c82c34"); box(d, 15, 1, 5, 5, "#e84848")
    save(outline(img), "mailbox")

def chest():
    img, d = new(32, 28)
    oval(d, 3, 3, 26, 16, "#b86a2c"); box(d, 3, 11, 26, 14, "#a05824")
    oval(d, 5, 4, 20, 8, "#dc9048"); box(d, 3, 12, 26, 2, INK)
    for x in (7, 22):
        box(d, x, 4, 3, 21, "#e8b83c"); box(d, x, 4, 1, 21, "#fff08c")
    box(d, 13, 10, 6, 7, "#ffd84a"); box(d, 15, 12, 2, 3, INK); box(d, 4, 22, 24, 2, "#743c1c")
    save(outline(img), "chest")

def coin():
    img, d = new(14, 14)
    oval(d, 1, 1, 12, 12, "#c87818"); oval(d, 2, 2, 10, 10, "#ffc83c"); box(d, 6, 4, 2, 6, "#e09020"); box(d, 4, 4, 2, 2, "#fff4b0")
    save(outline(img), "coin")

# Original villagers: look = skin ramp, hair ramp, clothes ramp, style.
PEOPLE = {
    "farmer": dict(skin=["#c07048", "#eda878", "#ffcf9c"], hair=["#5c2a1c", "#8c4424", "#bc6830"], top=["#245068", "#367a8c", "#58a8a8"], style="hat"),
    "rowan": dict(skin=["#6c3c28", "#9c5c3c", "#c48058"], hair=["#1c1418", "#34242c", "#584048"], top=["#3c5828", "#5c8034", "#88a848"], style="curls"),
    "marigold": dict(skin=["#b86c50", "#e8a47c", "#ffd0aa"], hair=["#74747c", "#a8a8b0", "#dcdce0"], top=["#a85c1c", "#dc8c28", "#fcbc48"], style="bun"),
}

# Original villager sprites, placed pixel by pixel on a 16 x 31 grid.
HEADS = {
"farmer": """
................
.....aaaaaa.....
....aAAAAaaz....
...aAAAaaaaaz...
...rrrrrrrrrr...
.aAAAAaaaaaaaaz.
..zzzzzzzzzzzz..
..jhhhhhhhhhhj..
..jhSShhSShhhj..
..hSSSSSSSSssj..
..jSweSSSSwesj..
..sSeeSSSSeesd..
...SrSSSSSSrs...
...sSSSddSSsd...
....sSSSSSsd....
.....dssssd.....
......dssd......
""",
"rowan": """
....jhhj.hhj....
..jhHHhjhHHhhj..
.jhHhhhHHhhHhhj.
.hHhhHhhhhHhhhj.
jhhhHhhhHhhhHhhj
jhHhhhhhhhhhhhhj
.jhhhSShhSShhhj.
.jhhSSSSSSSshhj.
..jSSSSSSSSssj..
..yyyySSSSyyyy..
..ySweyyyyweyd..
..sSeeSSSSeesd..
...yySSSSSSyy...
...sSSSddSSsd...
....sSSSSSsd....
.....dssssd.....
......dssd......
""",
"marigold": """
......hHHj......
.....hHHhhj.rr..
.....jhhhhjryrr.
....jjjjjjj.rr..
...hHHHhhhhhj...
..hHHhhhhhhhhj..
.hHHhhhhhhhhhhj.
.hHhhSSShhSShhj.
.hHhSSSSSSSsshj.
.hhSSSSSSSSsshj.
.hhSweSSSSweshj.
.hhSeeSSSSeeshj.
.hhySrSSSSrsyhj.
.hhysSSddSsdyhj.
.hj.sSSSSSsd.hj.
.jj..dssssd..jj.
......dssd......
""",
}
BODY = """
....uTTssttu....
..uTTTTtsttttu..
..TTuTTttttuttu.
..TtuTTttttuttu.
..TtuTtttttuttu.
..SsuTtttttusd..
..SsuyyyyyyusdD.
....pppyyppq....
....pppppppq....
....pppq.pqq....
....ppq..pqq....
....ppq..pqq....
...bbbb..bbbb...
...bbbb..bbbb...
"""

def person(name):
    q = PEOPLE[name]
    s, h, t = q["skin"], q["hair"], q["top"]
    colours = {"S": s[2], "s": s[1], "d": s[0], "H": h[2], "h": h[1], "j": h[0], "T": t[2], "t": t[1], "u": t[0],
               "p": "#54487c", "q": "#383054", "b": "#7c4424", "e": INK, "w": "#ffffff", "y": "#e8b43c", "r": "#d84c48",
               "a": "#e8b848", "A": "#fce088", "z": "#a87428"}
    rows = HEADS[name].strip().split("\n") + BODY.strip().split("\n")
    sheet, _ = new(72, 34)
    for f in range(4):
        img, d = new(18, 34)
        for j, row in enumerate(rows):
            drop = 1 if f == 1 and j < 23 else 0  # breathing
            for i, key in enumerate(row[:16]):
                if f == 3 and j in (10, 11) and key in "we":  # blink
                    key = "S" if j == 10 else "d"
                if key in colours:
                    dot(d, i + 1, j + 1 + drop, colours[key])
        sheet.alpha_composite(outline(img), (f * 18, 0))
    save(sheet, name)

def portrait(name, happy=False):
    q = PEOPLE[name]
    s, h, t = q["skin"], q["hair"], q["top"]
    bg, d = new(64, 64)
    box(d, 0, 0, 64, 64, "#e8b878")
    for y in range(0, 64, 8):
        for x in range((y // 8 % 2) * 8, 64, 16):
            box(d, x, y, 8, 8, "#e0ac6c")
    img, d = new(64, 64)
    if q["style"] == "bun":
        oval(d, 24, 2, 22, 18, h[1]); oval(d, 28, 4, 11, 7, h[2]); oval(d, 11, 11, 42, 40, h[1]); box(d, 11, 30, 8, 24, h[1]); box(d, 45, 30, 8, 24, h[0])
    oval(d, 8, 47, 48, 34, t[1]); oval(d, 12, 49, 22, 14, t[2]); box(d, 44, 56, 8, 8, t[0])
    box(d, 26, 40, 12, 12, s[0]); poly(d, [(24, 49), (32, 58), (40, 49), (38, 47), (26, 47)], s[1])
    oval(d, 16, 14, 32, 35, s[1]); oval(d, 18, 17, 19, 22, s[2]); oval(d, 13, 28, 6, 9, s[1]); oval(d, 45, 28, 6, 9, s[0])
    for x in (22, 36):
        box(d, x, 25, 7, 2, h[0]); box(d, x + 1, 29, 5, 6, "#ffffff"); box(d, x + 2, 29, 4, 6, "#4a2c28" if name != "marigold" else "#2c5c78")
        box(d, x + 2, 29, 4, 2, INK); box(d, x + 2, 31, 2, 2, "#ffffff"); box(d, x + 1, 28, 5, 1, INK)
    box(d, 31, 34, 2, 4, s[0]); dot(d, 30, 37, s[0])
    box(d, 20, 37, 5, 2, "#ea8a74"); box(d, 40, 37, 5, 2, "#ea8a74")
    box(d, 28, 42, 9, 1, "#8c342c"); dot(d, 27, 41, "#8c342c"); dot(d, 37, 41, "#8c342c"); box(d, 30, 43, 5, 1, "#e07868")
    if q["style"] == "hat":
        box(d, 15, 20, 5, 17, h[1]); box(d, 44, 20, 5, 17, h[0])
        for x, w in [(17, 9), (25, 8), (32, 6)]:
            poly(d, [(x, 17), (x + w, 17), (x + 1, 26)], h[1])
        oval(d, 15, 1, 34, 28, "#e8b848")
        oval(d, 18, 3, 17, 10, "#fce088"); box(d, 15, 13, 34, 5, "#b84430"); box(d, 15, 13, 34, 1, "#e06448")
        oval(d, 4, 15, 56, 10, "#e8b848"); box(d, 10, 17, 24, 2, "#fce088"); box(d, 12, 23, 40, 2, "#a87428")
        for x in range(9, 56, 5):
            dot(d, x, 20, "#c89434"); dot(d, x + 2, 8 + x % 5, "#c89434")
        poly(d, [(18, 49), (26, 54), (22, 64), (17, 64)], "#2c3c64"); poly(d, [(46, 49), (38, 54), (42, 64), (47, 64)], "#2c3c64")
        box(d, 20, 55, 3, 3, "#ffd84a"); box(d, 41, 55, 3, 3, "#ffd84a")
    elif q["style"] == "curls":
        rnd = random.Random(4)
        spots = [(14, 17), (19, 10), (27, 7), (35, 8), (43, 11), (49, 18), (12, 25), (51, 26), (24, 15), (32, 14), (40, 16), (17, 21), (47, 22)]
        for x, y in spots:
            oval(d, x - 7, y - 6, 14, 13, h[0]); oval(d, x - 6, y - 6, 11, 10, h[1]); oval(d, x - 4, y - 4, 4, 3, h[2])
        for x in (21, 35):
            d.rectangle([x, 27, x + 9, 36], outline=rgb("#d8a438"))
        box(d, 31, 30, 4, 1, "#d8a438")
        poly(d, [(19, 48), (45, 48), (42, 56), (32, 59), (22, 56)], "#c84834"); box(d, 22, 49, 20, 2, "#f07050"); poly(d, [(36, 55), (44, 55), (46, 64), (39, 64)], "#a83428")
    else:
        poly(d, [(15, 30), (16, 18), (26, 12), (40, 12), (47, 19), (49, 29), (42, 21), (34, 18), (25, 22), (19, 24)], h[1])
        poly(d, [(19, 19), (28, 14), (36, 15), (25, 18)], h[2])
        oval(d, 38, 7, 9, 9, "#e85c74"); oval(d, 41, 10, 3, 3, "#ffd84a")
        oval(d, 12, 37, 5, 6, "#ffd84a"); oval(d, 47, 37, 5, 6, "#e0a828")
        box(d, 24, 56, 16, 8, "#f4e0c0"); box(d, 30, 59, 4, 4, "#4c8c9c")
    if happy:  # closed smiling eyes and an open grin
        for x in (22, 36):
            box(d, x, 28, 8, 8, s[2] if x == 22 else s[1])
            d.line([(x + 1, 33), (x + 3, 30), (x + 5, 33)], fill=rgb(INK), width=2)
        box(d, 26, 40, 13, 6, s[1])
        poly(d, [(27, 40), (37, 40), (35, 45), (29, 45)], "#8c342c"); box(d, 29, 40, 7, 2, "#ffffff"); box(d, 30, 43, 4, 2, "#e07868")
        box(d, 19, 36, 6, 3, "#ee8078"); box(d, 40, 36, 6, 3, "#ee8078")
        if name == "rowan":
            for x in (21, 35):
                d.rectangle([x, 27, x + 9, 36], outline=rgb("#d8a438"))
    bg.alpha_composite(outline(img))
    save(bg, f"face-{name}-happy" if happy else f"face-{name}")

def critter(name):
    sheet, _ = new(44, 20)
    for f in range(2):
        img, d = new(22, 20)
        if name == "chicken":
            y = f
            oval(d, 4, 7 + y, 13, 10 - y, "#f4ecdc"); oval(d, 11, 2 + y * 2, 8, 9, "#f4ecdc"); oval(d, 6, 10 + y, 7, 5, "#d8c8b4")
            poly(d, [(2, 6 + y), (7, 9 + y), (5, 13)], "#f4ecdc"); box(d, 13, 1 + y * 2, 4, 2, "#e03c38"); box(d, 18, 6 + y * 2, 3, 2, "#f8a828"); dot(d, 16, 5 + y * 2, INK)
            box(d, 8, 16, 1, 3, "#e89028"); box(d, 13, 16, 1, 3, "#e89028")
        else:
            oval(d, 7, 9, 11, 10, "#4c4458"); oval(d, 4, 3, 12, 10, "#5c546c")
            poly(d, [(4, 7), (4, 0), (9, 4)], "#5c546c"); poly(d, [(15, 7), (15, 0), (10, 4)], "#5c546c")
            dot(d, 5, 3, "#e89098"); dot(d, 14, 3, "#e89098")
            for x in (7, 12):
                box(d, x, 7, 2, 2 - f, "#c8f060")
            box(d, 9, 10, 2, 1, "#e89098"); box(d, 8, 14, 4, 5, "#e8e0ec")
            d.line([(17, 17), (20, 14 - f * 2), (19, 10 - f * 3)], fill=rgb("#4c4458"), width=2)
        sheet.alpha_composite(outline(img), (f * 22, 0))
    save(sheet, name)

def cloud():
    img, d = new(72, 28)
    for x, y, w, h in [(4, 12, 28, 14), (18, 3, 30, 22), (38, 9, 26, 17), (50, 15, 20, 11)]:
        oval(d, x, y, w, h, "#ffffff")
    box(d, 12, 20, 52, 6, "#ffffff")
    px = img.load()
    for x in range(72):
        for y in range(27, 19, -1):
            if px[x, y][3]:
                px[x, y] = rgb("#d4ecfc")
    save(img, "cloud")

# Interface pieces
def bevel(d, x, y, w, h, layers):
    for i, c in enumerate(layers):
        d.rectangle([x + i, y + i, x + w - 1 - i, y + h - 1 - i], outline=rgb(c))

def corners(img, cut):
    px = img.load()
    w, h = img.size
    for i in range(cut):
        for j in range(cut - i):
            for x, y in ((i, j), (w - 1 - i, j), (i, h - 1 - j), (w - 1 - i, h - 1 - j)):
                px[x, y] = (0, 0, 0, 0)

def interface():
    paper, wood = "#fcd990", ["#4a1e10", "#8c3c14", "#e0842c", "#f8ac44", "#e0842c", "#b85a1c", "#4a1e10", "#c87430", "#f0b868"]
    img, d = new(48, 48)
    box(d, 0, 0, 48, 48, paper)
    bevel(d, 0, 0, 48, 48, wood)
    for x, y in ((2, 2), (37, 2), (2, 37), (37, 37)):  # carved corner blocks
        box(d, x - 1, y - 1, 11, 11, "#4a1e10"); box(d, x, y, 9, 9, "#c8661c"); box(d, x, y, 9, 2, "#ffc460"); box(d, x, y, 2, 9, "#ffc460")
        box(d, x + 3, y + 3, 3, 3, "#7c3010"); dot(d, x + 3, y + 3, "#ffe49c")
    corners(img, 3)
    save(img, "frame")
    for name, base, hi, lo in [("button", "#f0a840", "#ffdc80", "#b8621c"), ("button-hover", "#ffc854", "#fff0b0", "#d07c24")]:
        img, d = new(16, 16)
        box(d, 0, 0, 16, 16, "#4a1e10"); box(d, 1, 1, 14, 14, lo); box(d, 1, 1, 13, 13, hi); box(d, 3, 3, 11, 11, base); box(d, 3, 12, 11, 2, lo)
        corners(img, 2)
        save(img, name)
    img, d = new(24, 24)
    box(d, 0, 0, 24, 24, "#8c3c14"); box(d, 1, 1, 22, 22, "#d8843c"); box(d, 3, 3, 20, 20, "#ffe4a8"); box(d, 3, 3, 18, 18, "#f4c474")
    corners(img, 2)
    save(img, "slot")
    rnd = random.Random(14)
    img, d = new(64, 64)
    box(d, 0, 0, 64, 64, paper)
    for _ in range(90):
        box(d, rnd.randrange(63), rnd.randrange(64), rnd.randint(1, 2), 1, rnd.choice(["#f8d084", "#ffe2a0"]))
    save(img, "paper")
    img, d = new(64, 32)
    for j in (0, 16):
        box(d, 0, j, 64, 16, "#a85620"); box(d, 0, j, 64, 2, "#d8843c"); box(d, 0, j + 14, 64, 2, "#5c2810")
        for _ in range(14):
            box(d, rnd.randrange(56), j + rnd.randrange(3, 13), rnd.randint(3, 9), 1, rnd.choice(["#8c4218", "#c06c2c"]))
        box(d, 20 + j * 2, j, 1, 14, "#7c3814")
    save(img, "wood")

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for season in SEASONS:
        for make in (oak, pine, bush, ground, path, mountains, hills, farmhouse, barn):
            make(season)
    for name in PEOPLE:
        person(name); portrait(name); portrait(name, happy=True)
    critter("chicken"); critter("cat")
    for make in (fence, crops, mailbox, chest, coin, cloud, interface):
        make()

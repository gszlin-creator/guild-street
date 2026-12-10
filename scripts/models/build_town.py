#!/usr/bin/env python3
"""Write every street building, every level, as MagicaVoxel files.

Run from the repo root: python3 scripts/models/build_town.py
Output: public/models/buildings/<id>-<level>.vox and .json.

The look follows George's references: a warm voxel town with clay tile roofs,
chunky stone, plaster in a few colours, green shutters, flower boxes, and
lanterns. Two voxels per building block (`src/render/blocks.ts` U), so a
22-block-wide plot is 44 voxels wide. The front of a building faces +Y.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_vox as bv  # noqa: E402

P = bv.PALETTE
P.update({
    27: (255, 120, 40, 255),  # forge fire (glows)
    28: (120, 255, 150, 255),  # alchemy glow (glows)
    29: (196, 98, 62, 255),  # terracotta
    30: (170, 80, 50, 255),
    31: (220, 130, 86, 255),
    32: (84, 98, 124, 255),  # slate
    33: (66, 78, 102, 255),
    34: (178, 158, 130, 255),  # warm stone
    35: (152, 134, 110, 255),
    36: (112, 98, 82, 255),  # mortar
    37: (228, 190, 124, 255),  # ochre plaster
    38: (140, 170, 196, 255),  # blue plaster
    39: (216, 154, 134, 255),  # rose plaster
    40: (70, 114, 80, 255),  # shutters
    41: (204, 62, 60, 255),  # flowers
    42: (238, 142, 172, 255),
    43: (74, 122, 58, 255),  # leaves
    44: (98, 162, 142, 255),  # copper
    45: (232, 186, 82, 255),  # gold
    46: (54, 76, 134, 255),  # banner
    47: (180, 58, 50, 255),  # awning
    48: (238, 222, 188, 255),
    49: (152, 104, 64, 255),  # light wood
    50: (58, 56, 62, 255),  # iron
    51: (152, 72, 54, 255),  # brick
    52: (128, 60, 46, 255),
    53: (22, 18, 16, 255),  # dark opening
    54: (255, 222, 150, 255),  # candle (glows)
    55: (228, 222, 208, 255),  # white stone
    56: (232, 142, 42, 255),  # produce
    57: (122, 172, 62, 255),
    58: (242, 212, 82, 255),
})
GLOW = [12, 13, 27, 28, 54]

OUT = bv.ROOT / "buildings"
FOOT = {  # blocks, from src/render/buildings.ts
    "guild": (22, 14),
    "tavern": (22, 14),
    "alchemist": (18, 12),
    "forge": (18, 12),
    "market": (18, 12),
    "shrine": (16, 12),
    "gate": (18, 16),
}
LEVELS = {"guild": 3, "tavern": 3, "alchemist": 3, "forge": 3, "market": 3, "shrine": 2, "gate": 1}


class Town(bv.Grid):
    """A grid with the town's building parts. x across, y depth (front is high y), z up."""

    def __init__(self, bid: str, height: int = 96):
        w, d = FOOT[bid]
        self.W = w * 2
        self.F = d * 2 - 1  # the facade plane
        super().__init__(self.W, d * 2 + 7, height)
        self.lamps: list[list[float]] = []

    # Walls ---------------------------------------------------------------

    def shell(self, x0, x1, y0, z0, z1, paint, thick=2):
        """Four walls from y0 back to the facade at self.F. `paint(x, z)` colours the street face."""
        for z in range(z0, z1):
            for x in range(x0, x1):
                for t in range(thick):
                    self.set(x, self.F - t, z, paint(x, z))
                    self.set(x, y0 + t, z, paint(x, z))
            for y in range(y0, self.F + 1):
                for t in range(thick):
                    self.set(x0 + t, y, z, paint(x0, z))
                    self.set(x1 - 1 - t, y, z, paint(x1 - 1, z))

    def floor_slab(self, x0, x1, y0, z):
        self.fill(x0, y0, z, x1, self.F + 1, z + 1, 36)

    # Paints ----------------------------------------------------------------

    @staticmethod
    def stone(x, z):
        row = z // 3
        col = (x + (row % 2) * 2) // 4
        if z % 3 == 2 or (x + (row % 2) * 2) % 4 == 3:
            return 36
        return 34 if (row * 7 + col * 3) % 5 else 35

    @staticmethod
    def brick(x, z):
        if z % 2 == 1 and (x + (z // 2 % 2) * 2) % 4 == 0:
            return 36
        return 51 if (x // 4 + z) % 3 else 52

    @staticmethod
    def plaster(color):
        shade = {3: 4, 37: 34, 38: 32, 39: 31, 55: 34}.get(color, color)
        return lambda x, z: shade if (x * 13 + z * 7) % 23 == 0 else color

    @staticmethod
    def white(x, z):
        return 55 if (x // 6 + z // 3) % 4 else 34

    # Parts -----------------------------------------------------------------

    def plinth(self, x0, x1, y0, h):
        self.shell(x0, x1, y0, 0, h, self.stone)
        self.fill(x0 - 1, y0 - 1, 0, x1 + 1, self.F + 2, 1, 36)

    def beams(self, x0, x1, z0, z1, every=10):
        f = self.F + 1
        self.fill(x0, f, z0, x1, f + 1, z0 + 1, 6)
        self.fill(x0, f, z1 - 1, x1, f + 1, z1, 6)
        xs = list(range(x0, x1, every)) + [x1 - 1]
        for x in xs:
            self.fill(x, f, z0, x + 1, f + 1, z1, 6)
        for a, b in zip(xs, xs[1:]):
            if b - a > 6:
                for i in range(min(b - a, z1 - z0) - 1):
                    if (a // every) % 2 == 0:
                        self.set(a + 1 + i, f, z0 + 1 + i * (z1 - z0 - 2) // max(1, b - a - 1), 5)

    def window(self, x, z, w=4, h=5, glow=12, shutters=True, flowers=True, arch=False):
        f = self.F
        self.fill(x - 1, f, z - 1, x + w + 1, f + 2, z + h + 1, 6)
        self.carve(x, f - 1, z, x + w, f + 2, z + h)
        self.fill(x, f - 1, z, x + w, f, z + h, glow)
        self.fill(x + w // 2, f, z, x + w // 2 + 1, f + 1, z + h, 6)
        self.fill(x, f, z + h // 2, x + w, f + 1, z + h // 2 + 1, 6)
        if arch:
            self.fill(x, f, z + h, x + w, f + 2, z + h + 1, 36)
            self.fill(x + 1, f, z + h + 1, x + w - 1, f + 2, z + h + 2, 36)
        if shutters:
            self.fill(x - 3, f + 1, z, x - 1, f + 2, z + h, 40)
            self.fill(x + w + 1, f + 1, z, x + w + 3, f + 2, z + h, 40)
        if flowers:
            self.fill(x - 1, f + 1, z - 2, x + w + 1, f + 3, z - 1, 49)
            for i in range(x - 1, x + w + 1):
                self.set(i, f + 2, z - 1, (41, 43, 42, 43)[i % 4])

    def door(self, x, w=6, h=10, color=9):
        f = self.F
        self.carve(x, f - 1, 1, x + w, f + 2, h)
        self.fill(x, f - 1, 1, x + w, f, h, color)
        for i in range(x, x + w, 2):
            self.fill(i, f - 1, 1, i + 1, f, h, 19)
        self.fill(x - 1, f, 1, x, f + 2, h + 1, 36)
        self.fill(x + w, f, 1, x + w + 1, f + 2, h + 1, 36)
        for i, inset in enumerate((0, 0, 1, 2)):
            self.fill(x - 1 + inset, f, h + i, x + w + 1 - inset, f + 2, h + i + 1, 36)
        self.set(x + w - 2, f, 5, 45)
        self.fill(x - 1, f + 1, 0, x + w + 1, f + 4, 1, 35)

    def lantern(self, x, z):
        f = self.F + 2
        self.fill(x, f - 1, z + 3, x + 1, f + 2, z + 4, 50)
        self.fill(x, f + 1, z, x + 1, f + 2, z + 3, 50)
        self.fill(x - 1, f, z - 3, x + 2, f + 3, z, 13)
        self.fill(x - 1, f, z, x + 2, f + 3, z + 1, 50)
        self.fill(x - 1, f, z - 4, x + 2, f + 3, z - 3, 50)
        self.lamps.append([x + 0.5, f + 1.5, z - 1.5])

    def gable_roof(self, x0, x1, y0, z0, tiles=(29, 30, 31), overhang=2, rise=1):
        """Ridge runs along x. Each course steps in one voxel front and back."""
        y1 = self.F + 1
        k = 0
        while y0 - overhang + k < y1 + overhang - k:
            z = z0 + k // rise
            ya, yb = y0 - overhang + k, y1 + overhang - k - 1
            for x in range(x0 - overhang, x1 + overhang):
                stagger = (x + (z % 2) * 2) % 4
                c = tiles[0] if stagger else tiles[1]
                if stagger == 1 and k % 3 == 0:
                    c = tiles[2]
                self.set(x, ya, z, c)
                self.set(x, yb, z, c)
                if yb - ya > 1:
                    self.set(x, ya + 1, z, tiles[1])
                    self.set(x, yb - 1, z, tiles[1])
            for y in range(ya + 1, yb):
                for x in (x0, x1 - 1):
                    self.set(x, y, z, self.gable_paint(x, z))
            k += 1
        ridge = z0 + (k - 1) // rise
        self.fill(x0 - overhang, (y0 + y1) // 2 - 1, ridge + 1, x1 + overhang, (y0 + y1) // 2 + 1, ridge + 2, tiles[1])
        return ridge + 2

    gable_paint = staticmethod(lambda x, z: 3)

    def chimney(self, x, y, z0, h, paint=None):
        paint = paint or self.brick
        for z in range(z0, z0 + h):
            for i in range(4):
                for j in range(4):
                    self.set(x + i, y + j, z, paint(x + i, z))
        self.fill(x - 1, y - 1, z0 + h, x + 5, y + 5, z0 + h + 1, 36)
        self.carve(x + 1, y + 1, z0 + h - 1, x + 3, y + 3, z0 + h + 1)

    def dormer(self, x, y, z, w=6, glow=12):
        self.fill(x, y, z, x + w, y + 3, z + 6, 3)
        self.fill(x + 1, y + 2, z + 1, x + w - 1, y + 3, z + 5, glow)
        self.fill(x + w // 2, y + 2, z + 1, x + w // 2 + 1, y + 3, z + 5, 6)
        for i in range(w // 2 + 1):
            self.fill(x - 1 + i, y - 1, z + 6 + i, x + w + 1 - i, y + 4, z + 7 + i, 30 if i % 2 else 29)

    def ivy(self, x, z0, z1):
        f = self.F + 1
        for z in range(z0, z1):
            for dx in range(-1 + (z % 3 == 0), 2 - (z % 4 == 0)):
                if (x + dx * 3 + z * 5) % 7 < 5:
                    self.set(x + dx, f, z, 43 if (z + dx) % 3 else 11)

    def save(self, name: str) -> None:
        meta = {"emissive": GLOW}
        if self.lamps:
            meta["lamps"] = self.lamps
        bv.write_vox(OUT / f"{name}.vox", self.sx, self.sy, self.sz, self.cells, meta)


# Buildings -----------------------------------------------------------------


def guild(level: int) -> None:
    g = Town("guild")
    W, F = g.W, g.F
    y0 = 4
    storey = 16
    floors = 1 + (level >= 2)
    g.gable_paint = Town.stone
    g.plinth(1, W - 1, y0, 4)
    top = 4 + storey * floors
    g.shell(1, W - 1, y0, 4, top, Town.stone)
    g.door(W // 2 - 4, 8, 13, 9)
    for x in (6, W - 11):
        g.window(x, 7, 5, 7, arch=True, flowers=level >= 2)
    if floors == 2:
        g.floor_slab(1, W - 1, y0, 4 + storey)
        for x in (6, W // 2 - 2, W - 11):
            g.window(x, 4 + storey + 4, 4, 6, arch=True)
    # Banner over the door.
    g.fill(W // 2 - 4, F + 2, top - 9, W // 2 + 4, F + 3, top - 1, 46)
    g.fill(W // 2 - 1, F + 3, top - 7, W // 2 + 1, F + 4, top - 3, 45)
    g.fill(W // 2 - 5, F + 2, top - 1, W // 2 + 5, F + 4, top, 6)
    ridge = g.gable_roof(1, W - 1, y0, top, tiles=(32, 33, 32))
    g.lantern(W // 2 - 7, 12)
    g.lantern(W // 2 + 7, 12)
    if level >= 2:
        # Bell tower on the roof.
        tx = W // 2 - 4
        for z in range(top, ridge + 10):
            for i in range(8):
                for j in range(8):
                    if i in (0, 7) or j in (0, 7):
                        g.set(tx + i, F - 14 + j, z, Town.stone(tx + i, z))
        g.carve(tx + 2, F - 15, ridge + 3, tx + 6, F - 5, ridge + 8)
        g.fill(tx + 3, F - 11, ridge + 4, tx + 5, F - 9, ridge + 7, 45)
        for i in range(6):
            g.fill(tx - 1 + i, F - 15 + i, ridge + 10 + i, tx + 9 - i, F - 5 - i, ridge + 11 + i, 33 if i % 2 else 32)
        g.set(W // 2, F - 10, ridge + 16, 45)
    if level >= 3:
        g.chimney(4, y0 + 2, top, ridge - top + 6, Town.stone)
        g.dormer(W - 16, F - 6, top + 2, 7)
        for x in range(2, W - 2, 3):
            g.set(x, F + 1, 4, 45)
        g.ivy(3, 1, 18)
    g.save(f"guild-{level}")


def tavern(level: int) -> None:
    g = Town("tavern")
    W, F = g.W, g.F
    y0 = 4
    floors = 1 + (level >= 2)
    g.plinth(1, W - 1, y0, 10)
    g.door(W // 2 - 3, 6, 10, 9)
    g.window(5, 3, 6, 5, glow=12, shutters=False, flowers=False)
    g.window(W - 11, 3, 6, 5, glow=12, shutters=False, flowers=False)
    top = 10
    for f_ in range(floors):
        z0 = top
        g.shell(1 - f_, W - 1 + f_, y0, z0, z0 + 13, Town.plaster(3))
        g.beams(1 - f_, W - 1 + f_, z0, z0 + 13)
        for x in (5, W // 2 - 2, W - 9):
            g.window(x, z0 + 4, 4, 5)
        top = z0 + 13
    ridge = g.gable_roof(1 - (floors - 1), W - 1 + (floors - 1), y0, top)
    g.chimney(W - 10, y0 + 3, top - 2, ridge - top + 6)
    # Hanging sign: an iron bracket and a board. The game paints the inn's name over the board (RENDER.sign).
    g.fill(1, F + 1, 20, 13, F + 2, 21, 50)
    g.fill(2, F + 1, 19, 3, F + 7, 20, 50)
    g.fill(10, F + 1, 19, 11, F + 7, 20, 50)
    g.fill(0, F + 6, 12, 13, F + 7, 19, 15)
    g.lantern(W // 2 + 6, 11)
    # Barrels.
    for bx in (W - 6, W - 9):
        g.fill(bx, F + 2, 0, bx + 3, F + 5, 4, 49)
        g.fill(bx, F + 2, 1, bx + 3, F + 5, 2, 50)
    if level >= 2:
        g.dormer(8, F - 6, top + 1)
        g.ivy(2, 1, 20)
    if level >= 3:
        # Balcony with flowers and a second lantern.
        bz = top - 13
        g.fill(W // 2 - 8, F + 2, bz, W // 2 + 8, F + 5, bz + 1, 5)
        for x in range(W // 2 - 8, W // 2 + 8, 2):
            g.fill(x, F + 4, bz + 1, x + 1, F + 5, bz + 4, 6)
        g.fill(W // 2 - 8, F + 4, bz + 4, W // 2 + 8, F + 5, bz + 5, 6)
        for x in range(W // 2 - 7, W // 2 + 7):
            g.set(x, F + 3, bz + 1, (41, 42, 43)[x % 3])
        g.dormer(W - 16, F - 6, top + 1)
        g.lantern(4, 11)
    g.save(f"tavern-{level}")


def alchemist(level: int) -> None:
    g = Town("alchemist")
    W, F = g.W, g.F
    y0 = 5
    g.gable_paint = Town.plaster(38)
    g.plinth(1, W - 1, y0, 4)
    top = 4 + 14 * (1 + (level >= 2))
    g.shell(1, W - 1, y0, 4, top, Town.plaster(38))
    g.door(5, 6, 11, 49)
    g.window(W - 13, 6, 8, 6, glow=28, shutters=False)
    for z in range(5, 12, 3):
        g.set(W - 12 + (z % 4), F, z, 41)
    if level >= 2:
        g.floor_slab(1, W - 1, y0, 18)
        g.window(6, 22, 4, 5)
        g.window(W - 11, 22, 4, 5, glow=28)
    ridge = g.gable_roof(1, W - 1, y0, top, tiles=(32, 33, 44))
    g.lantern(W // 2, 12)
    if level >= 3:
        # Copper-domed turret.
        tx, ty = W - 12, F - 12
        for z in range(top - 6, ridge + 8):
            for i in range(10):
                for j in range(10):
                    if (i in (0, 9) or j in (0, 9)) and not ((i in (0, 9)) and (j in (0, 9))):
                        g.set(tx + i, ty + j, z, 38)
        g.window(tx + 3, ridge, 4, 5, glow=28, shutters=False, flowers=False)
        for i in range(6):
            r = 5 - i
            for x in range(tx + 5 - r, tx + 5 + r):
                for y in range(ty + 5 - r, ty + 5 + r):
                    g.set(x, y, ridge + 8 + i, 44)
        g.fill(tx + 4, ty + 4, ridge + 14, tx + 6, ty + 6, ridge + 17, 45)
    g.chimney(4, y0 + 2, top, ridge - top + 4)
    g.save(f"alchemist-{level}")


def forge(level: int) -> None:
    g = Town("forge")
    W, F = g.W, g.F
    y0 = 4
    top = 16 + 6 * (level - 1)
    g.gable_paint = Town.brick
    g.plinth(1, W - 1, y0, 3)
    g.shell(1, W - 1, y0, 3, top, Town.brick)
    # Open forge mouth with the hearth glowing inside.
    g.carve(4, F - 1, 1, W - 12, F + 2, 12)
    g.fill(4, F - 5, 1, W - 12, F - 3, 12, 36)
    g.fill(6, F - 4, 1, W - 14, F - 2, 5, 27)
    g.fill(8, F - 3, 5, W - 16, F - 2, 7, 13)
    for i, inset in enumerate((0, 1, 2)):
        g.fill(3 + inset, F, 12 + i, W - 11 - inset, F + 2, 13 + i, 35)
    g.lamps.append([W / 2 - 4, F - 2, 5])
    # Anvil.
    g.fill(W // 2 - 6, F + 2, 0, W // 2 - 2, F + 4, 3, 50)
    g.fill(W // 2 - 8, F + 2, 3, W // 2 - 1, F + 4, 5, 50)
    g.door(W - 9, 5, 10, 49)
    if level >= 2:
        g.window(W - 9, 14, 4, 4)
        # Awning over the mouth.
        for i in range(4):
            g.fill(3, F + 1 + i, 15 - i, W - 11, F + 2 + i, 16 - i, 47 if (i % 2) else 48)
    ridge = g.gable_roof(1, W - 1, y0, top, tiles=(33, 32, 50))
    g.chimney(W - 10, y0 + 4, 4, ridge + 8 - 4)
    if level >= 3:
        g.chimney(3, y0 + 2, top, ridge - top + 8)
        # Rack of blades on the wall.
        for x in range(W - 15, W - 11):
            g.fill(x * 1, F + 1, 4, x + 1, F + 2, 10, 22 if x % 2 else 50)
    g.save(f"forge-{level}")


def market(level: int) -> None:
    g = Town("market", 64)
    W, F = g.W, g.F
    y0 = 6
    # Posts and a striped awning; each level adds a stall and then a roof.
    stalls = level
    width = (W - 2) // stalls
    for s in range(stalls):
        x0 = 1 + s * width
        x1 = x0 + width - 1
        for x in (x0, x1 - 1):
            g.fill(x, F, 0, x + 1, F + 1, 13, 49)
            g.fill(x, y0, 0, x + 1, y0 + 1, 13, 49)
        g.fill(x0, y0, 0, x1, F + 1, 1, 34)
        g.fill(x0 + 1, F - 3, 1, x1 - 1, F, 5, 49)
        for x in range(x0 + 2, x1 - 2):
            g.set(x, F - 2, 5, (56, 57, 58, 41)[(x + s) % 4])
            g.set(x, F - 1, 5, (57, 58, 41, 56)[(x + s) % 4])
        for i in range(6):
            for x in range(x0 - 1, x1 + 1):
                c = 47 if (x // 3 + s) % 2 == 0 else 48
                g.set(x, F + 1 - i * 3, 13 + i, c)
                g.set(x, F - i * 3, 13 + i, c)
                g.set(x, F - 1 - i * 3, 13 + i, c)
        g.fill(x0 - 1, F + 1, 12, x1 + 1, F + 2, 13, 47)
        g.lamps.append([(x0 + x1) / 2, F - 2, 11])
    # Crates and sacks out front.
    for x in range(3, W - 4, 9):
        g.fill(x, F + 2, 0, x + 4, F + 6, 3, 49)
        g.fill(x, F + 2, 3, x + 4, F + 6, 4, 57 if x % 2 else 56)
    if level >= 3:
        g.fill(1, y0 - 2, 18, W - 1, F - 6, 22, 36)
        g.gable_roof(1, W - 1, y0 - 2, 22, overhang=1)
        g.lantern(W // 2, 12)
    g.save(f"market-{level}")


def shrine(level: int) -> None:
    g = Town("shrine")
    W, F = g.W, g.F
    y0 = 6
    g.gable_paint = Town.white
    g.fill(0, y0 - 1, 0, W, F + 4, 2, 34)
    g.fill(2, y0, 2, W - 2, F + 1, 3, 55)
    top = 20 + 6 * (level - 1)
    g.shell(4, W - 4, y0, 3, top, Town.white)
    # Columns across the front.
    for x in range(2, W - 1, 6):
        g.fill(x, F + 1, 3, x + 2, F + 3, top, 55)
        g.fill(x - 1, F, top - 1, x + 3, F + 4, top, 34)
    g.carve(W // 2 - 3, F - 1, 3, W // 2 + 3, F + 2, 14)
    g.fill(W // 2 - 3, F - 3, 3, W // 2 + 3, F - 2, 14, 53)
    g.fill(W // 2 - 1, F - 2, 3, W // 2 + 1, F - 1, 7, 45)
    g.fill(W // 2 - 1, F - 2, 7, W // 2 + 1, F - 1, 9, 54)
    g.lamps.append([W / 2, F, 8])
    for x in (W // 2 - 6, W // 2 + 5):
        g.fill(x, F + 2, 3, x + 1, F + 3, 6, 55)
        g.set(x, F + 2, 6, 54)
    g.fill(1, y0 - 1, top, W - 1, F + 4, top + 2, 34)
    if level >= 2:
        for i in range(8):
            r = 8 - i
            for x in range(W // 2 - r, W // 2 + r):
                for y in range((y0 + F) // 2 - r, (y0 + F) // 2 + r):
                    g.set(x, y, top + 2 + i, 45 if i == 7 else 44)
        g.fill(W // 2, (y0 + F) // 2, top + 10, W // 2 + 1, (y0 + F) // 2 + 1, top + 14, 45)
    else:
        g.gable_roof(1, W - 1, y0, top + 2, tiles=(55, 34, 45), overhang=1)
    g.save(f"shrine-{level}")


def gate(level: int) -> None:
    g = Town("gate", 56)
    W, F = g.W, g.F
    y0 = 6
    # A squat stone gatehouse over the stair down into the Cellars.
    g.shell(1, W - 1, y0, 0, 22, Town.stone)
    g.carve(W // 2 - 7, F - 1, 0, W // 2 + 7, F + 2, 14)
    g.fill(W // 2 - 7, y0 + 2, 0, W // 2 + 7, F - 1, 1, 53)
    for i in range(6):
        g.fill(W // 2 - 6, F - 2 - i * 2, 0, W // 2 + 6, F - i * 2, 1 + 0, 36 if i % 2 else 35)
        g.carve(W // 2 - 6, F - 2 - i * 2, 0, W // 2 + 6, F - i * 2, 0 + 1) if i > 2 else None
    g.fill(W // 2 - 7, F - 2, 1, W // 2 + 7, F - 1, 14, 53)
    for x in range(W // 2 - 6, W // 2 + 7, 3):
        g.fill(x, F, 6, x + 1, F + 1, 14, 50)
    g.fill(W // 2 - 6, F, 9, W // 2 + 7, F + 1, 10, 50)
    for i, inset in enumerate((0, 0, 1, 2, 3)):
        g.fill(W // 2 - 8 + inset, F, 14 + i, W // 2 + 8 - inset, F + 2, 15 + i, 35)
    # Crenellations.
    for x in range(1, W - 1, 4):
        g.fill(x, F - 1, 22, x + 2, F + 1, 25, 34)
        g.fill(x, y0, 22, x + 2, y0 + 2, 25, 34)
    g.fill(W // 2 - 1, F + 1, 18, W // 2 + 1, F + 2, 21, 45)
    for x in (W // 2 - 11, W // 2 + 10):
        g.fill(x, F + 2, 8, x + 1, F + 3, 13, 50)
        g.fill(x - 1, F + 2, 13, x + 2, F + 4, 16, 27)
        g.lamps.append([x + 0.5, F + 3, 15])
    g.save(f"gate-{level}")


if __name__ == "__main__":
    for bid, top in LEVELS.items():
        for level in range(1, top + 1):
            globals()[bid](level)

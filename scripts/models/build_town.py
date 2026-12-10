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
# The shared palette, town colours included, lives in build_vox.PALETTE.
# Bold accents for the funkier street (200 and up, clear of the hero slots).
P.update(
    {
        200: (44, 150, 146, 255),  # teal
        201: (120, 70, 156, 255),  # purple plaster
        202: (156, 104, 194, 255),  # lilac
        203: (230, 176, 54, 255),  # mustard
        204: (214, 84, 60, 255),  # coral
        205: (62, 112, 190, 255),  # banner blue
        206: (120, 244, 132, 255),  # potion green (glows)
        207: (240, 112, 222, 255),  # magenta (glows)
        208: (34, 96, 96, 255),  # dark teal
        209: (72, 38, 100, 255),  # dark purple
        210: (250, 240, 214, 255),  # froth
        211: (178, 120, 38, 255),  # dark mustard
    }
)
GLOW = [12, 13, 27, 28, 54, 206, 207]

OUT = bv.ROOT / "buildings"
FOOT = {  # blocks, from src/render/buildings.ts
    "guild": (22, 14),
    "tavern": (22, 14),
    "alchemist": (18, 12),
    "forge": (18, 12),
    "market": (18, 12),
    "shrine": (16, 12),
    "gate": (18, 16),
    "mill": (16, 16),  # scenery beside the canal for now; see src/render/canal.ts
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
        # No greenery on the stronghold street (George, 2026-12-10): ivy is left out.
        return
        f = self.F + 1
        for z in range(z0, z1):
            for dx in range(-1 + (z % 3 == 0), 2 - (z % 4 == 0)):
                if (x + dx * 3 + z * 5) % 7 < 5:
                    self.set(x + dx, f, z, 43 if (z + dx) % 3 else 11)

    # Funk ------------------------------------------------------------------

    def witch_hat(self, cx, cy, z0, r, h, tiles=(32, 33), bend=0):
        """A round, stepped cone with a flared rim. `bend` pushes the tip sideways, so it sags like a hat."""
        for k in range(h):
            t = k / h
            rr = r * (1 - t) + 0.6 + (1.0 if k == 0 else 0)
            ox = round(bend * t * t * 4)
            for x in range(int(cx - rr) - 1, int(cx + rr) + 2):
                for y in range(int(cy - rr) - 1, int(cy + rr) + 2):
                    if (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= rr * rr:
                        self.set(x + ox, y, z0 + k, tiles[(x + k) % 3 == 0])
        return z0 + h

    def round_tower(self, cx, cy, r, z0, z1, paint):
        for z in range(z0, z1):
            for x in range(int(cx - r) - 1, int(cx + r) + 2):
                for y in range(int(cy - r) - 1, int(cy + r) + 2):
                    d = ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2) ** 0.5
                    if r - 1.6 < d <= r:
                        self.set(x, y, z, paint(x, z))

    def crooked_chimney(self, x, y, z0, h, paint=None, size=4, ember=False):
        """A chimney that wobbles left and right on its way up."""
        paint = paint or self.brick
        wobble = (0, 1, 1, 0, -1, 0, 1)
        z = z0
        seg = 0
        while z < z0 + h:
            ox = wobble[seg % len(wobble)]
            for zz in range(z, min(z + 4, z0 + h)):
                for i in range(size):
                    for j in range(size):
                        self.set(x + ox + i, y + j, zz, paint(x + i, zz))
            z += 4
            seg += 1
        ox = wobble[(seg - 1) % len(wobble)]
        self.fill(x + ox - 1, y - 1, z0 + h, x + ox + size + 1, y + size + 1, z0 + h + 1, 36)
        self.carve(x + ox + 1, y + 1, z0 + h - 1, x + ox + size - 1, y + size - 1, z0 + h + 1)
        if ember:
            self.fill(x + ox + 1, y + 1, z0 + h - 1, x + ox + size - 1, y + size - 1, z0 + h, 27)

    def flag(self, x, y, z, color, h=9, length=6):
        self.fill(x, y, z, x + 1, y + 1, z + h, 50)
        self.set(x, y, z + h, 203)
        for k in range(4):
            self.fill(x + 1, y, z + h - 1 - k, x + 1 + length - k * 2 + (k == 0), y + 1, z + h - k, color)

    def bunting(self, x0, x1, y, z, colors=(204, 203, 200, 205), sag=3):
        import math
        for x in range(x0, x1):
            t = (x - x0) / max(1, x1 - x0 - 1)
            zz = z - round(sag * math.sin(math.pi * t))
            self.set(x, y, zz, 50)
            if (x - x0) % 4 == 1:
                c = colors[((x - x0) // 4) % len(colors)]
                self.fill(x, y, zz - 2, x + 2, y + 1, zz, c)
                self.set(x, y, zz - 3, c)

    def mug_sign(self, x, z):
        """A big frothy tankard on an iron arm. Hangs off the front at height z."""
        f = self.F + 2
        self.fill(x - 4, f, z + 8, x + 7, f + 1, z + 9, 50)
        self.fill(x, f, z + 6, x + 1, f + 1, z + 8, 50)
        self.fill(x - 2, f - 1, z, x + 4, f + 2, z + 6, 203)
        for i in range(x - 2, x + 4, 2):
            self.fill(i, f + 1, z, i + 1, f + 2, z + 6, 211)
        self.fill(x - 3, f - 1, z + 5, x + 5, f + 2, z + 7, 210)
        self.fill(x + 4, f, z + 1, x + 6, f + 1, z + 2, 211)
        self.fill(x + 5, f, z + 1, x + 6, f + 1, z + 5, 211)
        self.fill(x + 4, f, z + 4, x + 6, f + 1, z + 5, 211)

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
    g.fill(W // 2 - 4, F + 2, top - 9, W // 2 + 4, F + 3, top - 1, 205)
    g.fill(W // 2 - 3, F + 2, top - 11, W // 2 + 3, F + 3, top - 9, 205)
    g.fill(W // 2 - 2, F + 2, top - 12, W // 2 + 2, F + 3, top - 11, 205)
    g.fill(W // 2 - 1, F + 3, top - 7, W // 2 + 1, F + 4, top - 3, 203)
    g.fill(W // 2 - 2, F + 3, top - 6, W // 2 + 2, F + 4, top - 5, 203)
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
        tip = g.witch_hat(tx + 4, F - 10, ridge + 10, 6, 14, tiles=(32, 205), bend=1)
        g.flag(tx + 5, F - 10, tip - 1, 204)
    if level >= 3:
        g.crooked_chimney(W - 9, y0 + 2, top, ridge - top + 8, Town.stone)
        g.dormer(W - 16, F - 6, top + 2, 7)
        # A fat round turret on the front corner, with its own floppy hat and pennant.
        g.round_tower(5, F - 3, 4.5, 4, top + 6, Town.stone)
        g.window(3, top - 8, 4, 5, arch=True, shutters=False, flowers=False)
        hat = g.witch_hat(5, F - 3, top + 6, 6, 12, tiles=(204, 211), bend=-1)
        g.flag(3, F - 3, hat - 1, 205, h=7, length=5)
        g.bunting(8, W - 2, F + 2, top - 2)
        for x in range(2, W - 2, 3):
            g.set(x, F + 1, 4, 45)
        g.ivy(3, 1, 18)
    g.save(f"guild-{level}")


def tavern(level: int) -> None:
    g = Town("tavern")
    W, F = g.W, g.F
    y0 = 4
    floors = 1 + (level >= 2)
    g.plinth(4, W - 4, y0, 10)
    g.door(W // 2 - 3, 6, 10, 9)
    g.window(5, 3, 6, 5, glow=12, shutters=False, flowers=False)
    g.window(W - 11, 3, 6, 5, glow=12, shutters=False, flowers=False)
    top = 10
    # Each storey juts out further than the one below, so the inn is top-heavy.
    insets = (2, 0, 0)
    paints = (Town.plaster(3), Town.plaster(203), Town.plaster(200))
    x0 = 2
    for f_ in range(floors):
        z0 = top
        x0 = insets[f_]
        g.shell(x0, W - x0, y0, z0, z0 + 13, paints[f_])
        g.fill(x0, F + 1, z0, W - x0, F + 2, z0 + 1, 6)
        g.beams(x0, W - x0, z0, z0 + 13)
        for x in (6, W // 2 - 2, W - 10):
            g.window(x, z0 + 4, 4, 5)
        top = z0 + 13
    ridge = g.gable_roof(x0, W - x0, y0, top)
    g.crooked_chimney(W - 10, y0 + 3, top - 2, ridge - top + 10)
    g.mug_sign(W - 8, 14)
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
        g.lantern(4, 11)
        # A crooked attic turret poking out of the roof.
        g.round_tower(12, F - 8, 4, top - 2, ridge + 2, Town.plaster(200))
        g.window(10, ridge - 4, 4, 4, shutters=False, flowers=False)
        g.witch_hat(12, F - 8, ridge + 2, 5.5, 12, tiles=(29, 204), bend=1)
        g.bunting(2, W - 2, F + 3, top - 1)
    g.save(f"tavern-{level}")


def alchemist(level: int) -> None:
    g = Town("alchemist")
    W, F = g.W, g.F
    y0 = 5
    g.gable_paint = Town.plaster(201)
    g.plinth(1, W - 1, y0, 4)
    top = 4 + 14 * (1 + (level >= 2))
    g.shell(1, W - 1, y0, 4, top, Town.plaster(201))
    g.door(5, 6, 11, 200)
    g.window(W - 13, 6, 8, 6, glow=206, shutters=False)
    # Bottles on the sill.
    for i, c in enumerate((206, 207, 203, 206)):
        g.fill(W - 12 + i * 2, F + 1, 12, W - 11 + i * 2, F + 2, 14 + i % 2, c)
    # Bubbling cauldron out front.
    g.fill(W // 2 - 3, F + 2, 0, W // 2 + 3, F + 7, 4, 50)
    g.fill(W // 2 - 2, F + 3, 4, W // 2 + 2, F + 6, 5, 206)
    g.set(W // 2 - 1, F + 4, 5, 206)
    g.set(W // 2 + 1, F + 4, 6, 210)
    g.lamps.append([W / 2, F + 4.5, 6])
    if level >= 2:
        g.floor_slab(1, W - 1, y0, 18)
        g.window(6, 22, 4, 5, glow=207)
        g.window(W - 11, 22, 4, 5, glow=206)
    ridge = g.gable_roof(1, W - 1, y0, top, tiles=(200, 208, 203))
    g.lantern(W // 2, 12)
    if level >= 3:
        # Copper-domed turret.
        # A wonky wizard's tower with a sagging hat and a star on the tip.
        tx, ty = W - 8, F - 6
        g.round_tower(tx, ty, 5, top - 6, ridge + 10, Town.plaster(202))
        g.window(tx - 2, ridge + 2, 4, 5, glow=207, shutters=False, flowers=False)
        tip = g.witch_hat(tx, ty, ridge + 10, 7, 18, tiles=(209, 201), bend=2)
        sx = tx + 8
        g.fill(sx, ty, tip, sx + 1, ty + 1, tip + 3, 203)
        g.fill(sx - 1, ty, tip + 1, sx + 2, ty + 1, tip + 2, 203)
    g.crooked_chimney(4, y0 + 2, top, ridge - top + 7, Town.plaster(208))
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
            g.fill(3, F + 1 + i, 15 - i, W - 11, F + 2 + i, 16 - i, 204 if (i % 2) else 203)
    ridge = g.gable_roof(1, W - 1, y0, top, tiles=(208, 200, 50))
    g.crooked_chimney(W - 11, y0 + 4, 4, ridge + 12 - 4, size=6, ember=True)
    # Anvil sign on an iron arm.
    g.fill(W - 10, F + 2, top - 3, W - 1, F + 3, top - 2, 50)
    g.fill(W - 9, F + 3, top - 11, W - 2, F + 4, top - 4, 204)
    g.fill(W - 8, F + 4, top - 8, W - 3, F + 5, top - 7, 50)
    g.fill(W - 7, F + 4, top - 10, W - 4, F + 5, top - 8, 50)
    g.fill(W - 9, F + 4, top - 7, W - 2, F + 5, top - 6, 50)
    if level >= 3:
        g.crooked_chimney(3, y0 + 2, top, ridge - top + 8)
        g.flag(W // 2, (y0 + F) // 2, ridge + 1, 203, h=8)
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
                stripe = (204, 200, 203)[s % 3]
                c = stripe if (x // 3 + s) % 2 == 0 else 210
                g.set(x, F + 1 - i * 3, 13 + i, c)
                g.set(x, F - i * 3, 13 + i, c)
                g.set(x, F - 1 - i * 3, 13 + i, c)
        g.fill(x0 - 1, F + 1, 12, x1 + 1, F + 2, 13, (204, 200, 203)[s % 3])
        g.lamps.append([(x0 + x1) / 2, F - 2, 11])
    # Crates and sacks out front.
    for x in range(3, W - 4, 9):
        g.fill(x, F + 2, 0, x + 4, F + 6, 3, 49)
        g.fill(x, F + 2, 3, x + 4, F + 6, 4, 57 if x % 2 else 56)
    if level >= 2:
        g.flag(1, F + 1, 13, 205, h=10)
        g.flag(W - 2, F + 1, 13, 204, h=10)
        g.bunting(1, W - 1, F + 1, 23, sag=4)
    if level >= 3:
        g.fill(1, y0 - 2, 18, W - 1, F - 6, 22, 36)
        g.gable_roof(1, W - 1, y0 - 2, 22, tiles=(203, 211, 204), overhang=1)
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
    # Paper lanterns strung under the eaves.
    g.bunting(1, W - 1, F + 4, top - 1, colors=(204,), sag=2)
    for x in (4, W // 2, W - 5):
        g.fill(x - 1, F + 4, top - 7, x + 2, F + 5, top - 4, 204)
        g.set(x, F + 5, top - 5, 13)
    if level >= 2:
        for i in range(8):
            r = 8 - i
            for x in range(W // 2 - r, W // 2 + r):
                for y in range((y0 + F) // 2 - r, (y0 + F) // 2 + r):
                    g.set(x, y, top + 2 + i, 203 if i == 7 else (200 if (x + y + i) % 5 else 208))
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
    for x, c in ((3, 204), (W - 7, 205)):
        g.fill(x, F + 1, 8, x + 4, F + 2, 21, c)
        g.fill(x + 1, F + 2, 13, x + 3, F + 3, 16, 203)
        g.set(x, F + 1, 7, c)
        g.set(x + 3, F + 1, 7, c)
    g.flag(2, (y0 + F) // 2, 25, 204, h=8)
    g.flag(W - 3, (y0 + F) // 2, 25, 205, h=8)
    for x in (W // 2 - 11, W // 2 + 10):
        g.fill(x, F + 2, 8, x + 1, F + 3, 13, 50)
        g.fill(x - 1, F + 2, 13, x + 2, F + 4, 16, 27)
        g.lamps.append([x + 0.5, F + 3, 15])
    g.save(f"gate-{level}")


def mill(level: int) -> None:
    """A watermill: stone ground floor, jettied timber floor, a tall crooked roof. The wheel is a separate file."""
    g = Town("mill", 96)
    W, F = g.W, g.F
    y0 = 4
    g.gable_paint = Town.plaster(3)
    g.plinth(1, W - 1, y0, 3)
    g.shell(1, W - 1, y0, 3, 16, Town.stone)
    g.door(W // 2 + 2, 6, 11, 49)
    g.window(5, 6, 4, 5, flowers=False)
    # Axle housing on the canal side (x = 0), where the wheel turns.
    g.fill(0, y0 + 8, 8, 2, y0 + 12, 12, 50)
    g.shell(0, W, y0, 16, 30, Town.plaster(3))
    g.fill(0, F + 1, 16, W, F + 2, 17, 6)
    g.beams(0, W, 16, 30, every=8)
    for x in (4, W - 9):
        g.window(x, 20, 4, 5, flowers=False)
    ridge = g.gable_roof(0, W, y0, 30, tiles=(32, 33, 32), rise=1)
    g.crooked_chimney(W - 8, y0 + 3, 28, ridge - 28 + 6, Town.stone)
    # Sacks of flour by the door.
    for x in (W // 2 - 5, W // 2 - 2):
        g.fill(x, F + 2, 0, x + 3, F + 5, 4, 210)
        g.fill(x + 1, F + 3, 4, x + 2, F + 4, 5, 211)
    g.lantern(W // 2 + 10, 12)
    g.save(f"mill-{level}")


def mill_wheel() -> None:
    """A paddle wheel in the y-z plane, turning about x. Origin at the axle."""
    size = 24
    g = bv.Grid(4, size, size)
    c = (size - 1) / 2
    for y in range(size):
        for z in range(size):
            r = ((y - c) ** 2 + (z - c) ** 2) ** 0.5
            if 9.6 <= r <= 11.4:
                g.fill(0, y, z, 4, y + 1, z + 1, 49 if int(r * 3) % 2 else 6)
            elif r < 2:
                g.fill(0, y, z, 4, y + 1, z + 1, 50)
    import math
    for k in range(8):
        a = k * math.pi / 4
        for t in range(2, 10):
            y = round(c + math.cos(a) * t)
            z = round(c + math.sin(a) * t)
            g.fill(1, y, z, 3, y + 1, z + 1, 6)
        # Paddles past the rim.
        for t in range(10, 13):
            y = round(c + math.cos(a) * t)
            z = round(c + math.sin(a) * t)
            g.fill(0, y, z, 4, y + 1, z + 1, 49)
    bv.write_vox(OUT / "mill-wheel.vox", 4, size, size, g.cells, {"origin": [2, c, c]})


if __name__ == "__main__":
    mill(1)
    mill_wheel()
    for bid, top in LEVELS.items():
        for level in range(1, top + 1):
            globals()[bid](level)

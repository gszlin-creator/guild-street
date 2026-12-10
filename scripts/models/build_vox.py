#!/usr/bin/env python3
"""Write the vertical-slice MagicaVoxel models.

Run from the repo root: python3 scripts/models/build_vox.py
The .vox files land in public/models/. Edit this script and run it again.
"""

import json
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "public" / "models"

# Palette index 0 is empty. Indices 12 and 13 glow.
PALETTE = {
    1: (138, 132, 122, 255),  # stone
    2: (98, 92, 84, 255),
    3: (242, 228, 204, 255),  # cream plaster
    4: (214, 196, 166, 255),
    5: (92, 52, 28, 255),  # timber
    6: (58, 32, 16, 255),
    7: (158, 52, 44, 255),  # roof
    8: (112, 36, 32, 255),
    9: (74, 42, 24, 255),  # door
    10: (58, 122, 56, 255),  # ivy
    11: (40, 90, 42, 255),
    12: (255, 214, 140, 255),  # window
    13: (255, 168, 64, 255),  # lantern
    14: (232, 214, 180, 255),  # sign face
    15: (90, 58, 32, 255),
    16: (106, 168, 64, 255),  # goblin
    17: (82, 140, 48, 255),
    18: (90, 58, 36, 255),  # tunic / hood
    19: (58, 36, 22, 255),
    20: (28, 18, 12, 255),  # eyes
    21: (244, 232, 200, 255),  # eye light
    22: (214, 220, 228, 255),  # blade
    23: (154, 160, 168, 255),  # helmet
    24: (196, 164, 96, 255),  # shield boss
    25: (122, 78, 42, 255),  # shield wood
}


def write_vox(path: Path, sx: int, sy: int, sz: int, grid: dict, meta: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    voxels = [(x, y, z, c) for (x, y, z), c in grid.items() if c]
    palette = bytearray(256 * 4)
    for index, color in PALETTE.items():
        palette[index * 4 : index * 4 + 4] = bytes(color)
    for i in range(256):
        if palette[i * 4 + 3] == 0:
            palette[i * 4 + 3] = 255

    def chunk(tag: bytes, content: bytes, children: bytes = b"") -> bytes:
        return tag + struct.pack("<ii", len(content), len(children)) + content + children

    size = struct.pack("<iii", sx, sy, sz)
    xyzi = struct.pack("<i", len(voxels)) + b"".join(struct.pack("<BBBB", *v) for v in voxels)
    rgba = bytearray(256 * 4)
    for i in range(255):
        rgba[i * 4 : (i + 1) * 4] = palette[(i + 1) * 4 : (i + 2) * 4]
    rgba[255 * 4 : 256 * 4] = palette[0:4]
    main = chunk(b"SIZE", size) + chunk(b"XYZI", xyzi) + chunk(b"RGBA", bytes(rgba))
    data = b"VOX " + struct.pack("<i", 150) + chunk(b"MAIN", b"", main)
    path.write_bytes(data)
    path.with_suffix(".json").write_text(json.dumps(meta, indent=2) + "\n")
    print(f"{path.relative_to(ROOT.parent.parent)}  {len(voxels)} voxels")


class Grid:
    def __init__(self, sx: int, sy: int, sz: int):
        self.sx, self.sy, self.sz = sx, sy, sz
        self.cells: dict[tuple[int, int, int], int] = {}

    def set(self, x: int, y: int, z: int, color: int) -> None:
        if 0 <= x < self.sx and 0 <= y < self.sy and 0 <= z < self.sz and color:
            self.cells[(x, y, z)] = color

    def fill(self, x0, y0, z0, x1, y1, z1, color: int) -> None:
        for z in range(z0, z1):
            for y in range(y0, y1):
                for x in range(x0, x1):
                    self.set(x, y, z, color)

    def carve(self, x0, y0, z0, x1, y1, z1) -> None:
        for z in range(z0, z1):
            for y in range(y0, y1):
                for x in range(x0, x1):
                    self.cells.pop((x, y, z), None)


def inn() -> None:
    sx, sy, sz = 40, 28, 36
    g = Grid(sx, sy, sz)
    front = sy - 2
    # Stone base, two voxels thick at the front so the door can recess.
    for z in range(0, 10):
        for y in range(2, front + 1):
            for x in range(1, sx - 1):
                edge = x < 3 or x > sx - 4 or y < 4
                brick = 2 if (x + z) % 3 == 0 or edge else 1
                if y >= front - 1 or y <= 3 or x <= 2 or x >= sx - 3:
                    g.set(x, y, z, brick)
    # Cream upper floor.
    for z in range(10, 22):
        for y in range(3, front + 1):
            for x in range(2, sx - 2):
                if y >= front - 1 or y <= 4 or x <= 3 or x >= sx - 4:
                    shade = 4 if (x + z) % 5 == 0 else 3
                    g.set(x, y, z, shade)
    # Half-timber on the street face.
    for x in (2, 8, 16, 24, 32, 37):
        g.fill(x, front, 10, x + 1, front + 1, 22, 5)
    for z in (10, 16, 21):
        g.fill(2, front, z, sx - 2, front + 1, z + 1, 6)
    # Arched door.
    g.carve(15, front - 1, 0, 25, front + 1, 12)
    for i, width in enumerate((10, 8, 6, 4)):
        x0 = 20 - width // 2
        g.fill(x0, front, 11 + i, x0 + width, front + 1, 12 + i, 2)
    g.fill(15, front - 1, 0, 16, front, 11, 6)
    g.fill(24, front - 1, 0, 25, front, 11, 6)
    g.fill(16, front - 1, 0, 24, front, 10, 9)
    # Windows with a timber frame and a glowing pane.
    for x0, z0 in ((6, 12), (28, 12), (6, 17), (28, 17)):
        g.fill(x0 - 1, front, z0 - 1, x0 + 5, front + 1, z0 + 5, 5)
        g.fill(x0, front, z0, x0 + 4, front + 1, z0 + 4, 12)
    # Stepped roof with a one-voxel overhang.
    for step in range(8):
        color = 8 if step % 2 else 7
        g.fill(1 - 0 + step, 1 + step, 22 + step, sx - step, sy - 1 - step, 23 + step, color)
    # Chimney.
    g.fill(30, 6, 22, 35, 11, 33, 2)
    g.fill(29, 5, 32, 36, 12, 34, 1)
    # Hanging sign and lantern, proud of the facade.
    g.fill(5, front + 1, 15, 6, sy, 16, 6)
    g.fill(5, sy - 1, 13, 16, sy, 21, 15)
    g.fill(6, sy - 1, 14, 15, sy, 20, 14)
    g.fill(9, sy - 1, 11, 12, sy, 14, 13)
    # Ivy on the left jamb.
    for z in range(2, 16):
        if z % 2 == 0:
            g.set(1, front, z, 10)
            g.set(2, front, z, 11 if z % 4 == 0 else 10)
    meta = {"emissive": [12, 13]}
    write_vox(ROOT / "buildings" / "tavern-1.vox", sx, sy, sz, g.cells, meta)


def round_box(g: Grid, x0, y0, z0, x1, y1, z1, color: int, cut: int = 1) -> None:
    """A box with its vertical edges chamfered by `cut` voxels."""
    for z in range(z0, z1):
        for y in range(y0, y1):
            for x in range(x0, x1):
                dx = min(x - x0, x1 - 1 - x)
                dy = min(y - y0, y1 - 1 - y)
                if dx + dy >= cut:
                    g.set(x, y, z, color)


def goblin() -> None:
    """Chibi goblin at double density: the head is over half the figure."""
    sx, sy, sz = 32, 18, 34
    g = Grid(sx, sy, sz)
    face = 15
    # Boots with a sole and a turned cuff, toes a little forward.
    for x0 in (8, 18):
        round_box(g, x0, 5, 0, x0 + 6, 14, 4, 19, 1)
        g.fill(x0, 5, 0, x0 + 6, 14, 1, 20)
        g.fill(x0, 6, 3, x0 + 6, 13, 5, 15)
        g.fill(x0 + 1, 7, 5, x0 + 5, 12, 7, 17)
    # Barrel tunic, belt, buckle, and a front flap.
    round_box(g, 7, 4, 6, 25, 16, 15, 18, 3)
    round_box(g, 7, 4, 9, 25, 16, 11, 19, 3)
    g.fill(14, 15, 9, 18, 16, 11, 24)
    g.set(15, 15, 10, 19)
    g.fill(12, 15, 5, 20, 16, 9, 18)
    g.fill(12, 15, 5, 20, 16, 6, 19)
    # Arms: sleeve, then green forearm and a fist.
    for x0 in (3, 25):
        g.fill(x0, 7, 11, x0 + 4, 13, 15, 18)
        g.fill(x0, 7, 8, x0 + 4, 13, 11, 16)
        g.fill(x0, 7, 6, x0 + 4, 13, 8, 17)
    # Big rounded head, darker jaw.
    round_box(g, 6, 2, 14, 26, 16, 29, 16, 3)
    round_box(g, 7, 3, 14, 25, 16, 17, 17, 3)
    round_box(g, 8, 3, 29, 24, 15, 30, 16, 3)
    # Long ears that taper and tilt up.
    for z, (a, b) in enumerate(((7, 4), (6, 3), (5, 2), (3, 1), (2, 1))):
        g.fill(6 - a, 8, 20 + z, 6, 12, 21 + z, 16 if z < 4 else 17)
        g.fill(26, 8, 20 + z, 26 + a, 12, 21 + z, 16 if z < 4 else 17)
        g.fill(6 - a + b, 9, 20 + z, 6, 11, 21 + z, 17)
        g.fill(26, 9, 20 + z, 26 + a - b, 11, 21 + z, 17)
    # Hood: a cap over the crown, sides down the back, a darker brim.
    round_box(g, 6, 2, 27, 26, 16, 32, 18, 3)
    round_box(g, 8, 3, 32, 24, 14, 34, 18, 3)
    g.fill(7, 2, 18, 25, 6, 27, 18)
    g.fill(7, face, 27, 25, face + 1, 28, 19)
    # Eyes with a light, brows angled in, a long nose, a grin with two fangs.
    for x0 in (10, 19):
        g.fill(x0, face, 20, x0 + 3, face + 1, 24, 20)
        g.set(x0 + (0 if x0 < 16 else 2), face, 23, 21)
    for i in range(5):
        g.set(9 + i, face, 25 + (1 if i < 2 else 0), 19)
        g.set(22 - i, face, 25 + (1 if i < 2 else 0), 19)
    g.fill(15, face + 1, 18, 17, face + 2, 21, 17)
    g.fill(15, face + 2, 18, 17, face + 3, 19, 17)
    g.fill(11, face, 16, 21, face + 1, 18, 20)
    g.set(12, face, 17, 21)
    g.set(19, face, 17, 21)
    meta = {
        "emissive": [],
        "sockets": {
            "handR": [5, 10, 7],
            "handL": [27, 10, 7],
            "head": [16, 9, 33],
        },
    }
    write_vox(ROOT / "heroes" / "goblin.vox", sx, sy, sz, g.cells, meta)


def knife() -> None:
    g = Grid(6, 6, 20)
    g.fill(2, 2, 13, 4, 4, 18, 19)  # grip
    g.fill(2, 2, 14, 4, 4, 15, 15)
    g.fill(2, 2, 16, 4, 4, 17, 15)
    g.fill(1, 1, 18, 5, 5, 20, 24)  # pommel
    g.fill(0, 1, 11, 6, 5, 13, 23)  # guard
    g.fill(2, 2, 2, 4, 4, 11, 22)  # blade
    g.fill(2, 3, 2, 3, 4, 11, 23)  # edge shade
    g.fill(2, 2, 0, 3, 4, 2, 22)  # tip
    write_vox(ROOT / "gear" / "knife.vox", 6, 6, 20, g.cells, {"origin": [3, 3, 15], "rotation": [0.9, 0.2, 0.4]})


def shield() -> None:
    g = Grid(19, 5, 21)
    for z in range(21):
        for x in range(19):
            dx, dz = x - 9, z - 10
            r2 = dx * dx + dz * dz
            if r2 <= 90:
                rim = r2 > 66
                plank = 25 if (x // 4) % 2 == 0 else 15
                g.set(x, 2, z, 23 if rim else plank)
                g.set(x, 3, z, 23 if rim else plank)
                if rim:
                    g.set(x, 4, z, 23)
    round_box(g, 7, 4, 8, 12, 5, 13, 24, 1)
    g.set(9, 4, 10, 23)
    g.fill(8, 0, 9, 11, 2, 12, 19)  # strap
    write_vox(ROOT / "gear" / "shield.vox", 19, 5, 21, g.cells, {"origin": [9, -4, 10]})


def helmet() -> None:
    g = Grid(24, 18, 8)
    round_box(g, 0, 0, 0, 24, 18, 2, 2, 4)  # brim
    for z, inset in zip(range(2, 8), (2, 2, 3, 3, 4, 6)):
        round_box(g, inset, inset - 1, z, 24 - inset, 19 - inset, z + 1, 23, 4)
    g.fill(2, 16, 2, 22, 17, 3, 2)  # band
    for x in range(4, 21, 4):
        g.set(x, 17, 2, 24)  # rivets on the band
    write_vox(ROOT / "gear" / "helmet.vox", 24, 18, 8, g.cells, {"origin": [12, 9, 0]})


if __name__ == "__main__":
    inn()
    goblin()
    knife()
    shield()
    helmet()

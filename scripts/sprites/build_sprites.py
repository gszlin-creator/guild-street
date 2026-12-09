#!/usr/bin/env python3
"""Turn the generated street paintings into a shared pixel-art sprite set.

Reads JPEG sources from scripts/sprites/source/, keys out the magenta
backdrop, removes the pink fringe, crops, and downscales with area sampling
onto one texel size. Buildings share that density with the city and the
ground. Goblin frames are sliced and brought down to about 32px. Colours
are snapped to one palette. Writes public/sprites/.

Requires Pillow and numpy. From the repo root:

    python3 scripts/sprites/build_sprites.py
"""

from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = Path(__file__).resolve().parent / "source"
OUT = ROOT / "public" / "sprites"

# Source pixels per output pixel. Chosen so the tallest building (the
# cellar gate) lands at 128px and the others stay near 96–128.
TEXEL = 929 / 128
GOBLIN_HEIGHT = 32
PALETTE_SIZE = 40
HARD = 46
SOFT = 100

BUILDINGS = {
    "guild": "guild-hall.jpg",
    "tavern": "inn.jpg",
    "forge": "forge.jpg",
    "market": "market.jpg",
    "gate": "cellar-gate.jpg",
}
FILES = {
    "guild": "guild.png",
    "tavern": "inn.png",
    "forge": "forge.png",
    "market": "market.png",
    "gate": "cellar-gate.png",
}


def key_colour(rgb: np.ndarray) -> np.ndarray:
    samples = np.concatenate(
        [
            rgb[:28, :28].reshape(-1, 3),
            rgb[:28, -28:].reshape(-1, 3),
            rgb[-28:, :28].reshape(-1, 3),
            rgb[-28:, -28:].reshape(-1, 3),
        ]
    )
    return np.median(samples, axis=0)


def keyed(path: Path) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(np.int16)
    key = key_colour(rgb)
    dist = np.abs(rgb - key).sum(axis=2)
    alpha = np.zeros(dist.shape, dtype=np.float32)
    opaque = dist >= SOFT
    fringe = (dist >= HARD) & ~opaque
    alpha[opaque] = 255
    alpha[fringe] = (dist[fringe] - HARD) / (SOFT - HARD) * 255
    filled = borrow(rgb, opaque)
    out = np.zeros((*rgb.shape[:2], 4), dtype=np.uint8)
    out[:, :, :3] = np.where(fringe[:, :, None], filled, rgb).astype(np.uint8)
    out[:, :, 3] = alpha.astype(np.uint8)
    out = harden_edges(out, key)
    return Image.fromarray(out, "RGBA")


def borrow(rgb: np.ndarray, known: np.ndarray) -> np.ndarray:
    """Spread opaque colours into the fringe so the edge is not pink."""
    filled = rgb.copy()
    mask = known.copy()
    for _ in range(8):
        for shift, axis in ((1, 0), (-1, 0), (1, 1), (-1, 1)):
            moved = np.roll(filled, shift, axis=axis)
            seen = np.roll(mask, shift, axis=axis)
            if axis == 0:
                if shift > 0:
                    seen[:shift] = False
                else:
                    seen[shift:] = False
            else:
                if shift > 0:
                    seen[:, :shift] = False
                else:
                    seen[:, shift:] = False
            take = ~mask & seen
            filled[take] = moved[take]
            mask[take] = True
    return filled


def harden_edges(rgba: np.ndarray, key: np.ndarray) -> np.ndarray:
    """Drop pink pixels that only survive because they touch the backdrop."""
    out = rgba.copy()
    for _ in range(2):
        alpha = out[:, :, 3]
        trans = alpha < 128
        neigh = np.zeros(trans.shape, dtype=np.uint8)
        neigh[1:] += trans[:-1]
        neigh[:-1] += trans[1:]
        neigh[:, 1:] += trans[:, :-1]
        neigh[:, :-1] += trans[:, 1:]
        dist = np.abs(out[:, :, :3].astype(np.int16) - key).sum(axis=2)
        kill = (alpha >= 128) & (neigh >= 2) & (dist < 120)
        out[kill, 3] = 0
        out[kill, :3] = 0
    return out


def crop(im: Image.Image, pad: int = 0) -> Image.Image:
    arr = np.asarray(im)
    ys, xs = np.where(arr[:, :, 3] > 16)
    if len(xs) == 0:
        return im
    x0 = max(0, int(xs.min()) - pad)
    y0 = max(0, int(ys.min()) - pad)
    x1 = min(im.width, int(xs.max()) + 1 + pad)
    y1 = min(im.height, int(ys.max()) + 1 + pad)
    return im.crop((x0, y0, x1, y1))


def area_down(im: Image.Image, width: int, height: int) -> Image.Image:
    """Area sample in premultiplied alpha, then a hard pixel edge."""
    arr = np.asarray(im).astype(np.float32)
    prem = arr.copy()
    prem[:, :, :3] *= arr[:, :, 3:4] / 255
    small = Image.fromarray(prem.astype(np.uint8), "RGBA").resize((width, height), Image.Resampling.BOX)
    out = np.asarray(small).astype(np.float32)
    alpha = out[:, :, 3]
    rgb = np.zeros_like(out[:, :, :3])
    solid = alpha > 1
    rgb[solid] = out[:, :, :3][solid] / (alpha[solid, None] / 255)
    result = np.zeros_like(out, dtype=np.uint8)
    result[:, :, :3] = np.clip(rgb, 0, 255).astype(np.uint8)
    result[:, :, 3] = np.where(alpha >= 128, 255, 0).astype(np.uint8)
    result[result[:, :, 3] == 0, :3] = 0
    return Image.fromarray(result, "RGBA")


def fit_height(im: Image.Image, height: int) -> Image.Image:
    width = max(1, round(im.width * height / im.height))
    return area_down(im, width, height)


def plain_down(path: Path) -> Image.Image:
    im = Image.open(path).convert("RGBA")
    width = max(1, round(im.width / TEXEL))
    height = max(1, round(im.height / TEXEL))
    arr = np.asarray(im).astype(np.uint8)
    # No backdrop to key. Keep every pixel opaque so the tile has no holes.
    arr[:, :, 3] = 255
    return area_down(Image.fromarray(arr, "RGBA"), width, height)


def goblin_frames(path: Path) -> list[Image.Image]:
    sheet = keyed(path)
    arr = np.asarray(sheet)
    cols = (arr[:, :, 3] > 16).sum(axis=0)
    spans: list[tuple[int, int]] = []
    start = None
    for i, count in enumerate(cols):
        if count > 6 and start is None:
            start = i
        elif count <= 6 and start is not None:
            spans.append((start, i))
            start = None
    if start is not None:
        spans.append((start, len(cols)))
    frames: list[Image.Image] = []
    for x0, x1 in spans:
        frame = crop(sheet.crop((x0, 0, x1, sheet.height)))
        frames.append(fit_height(frame, GOBLIN_HEIGHT))
    if len(frames) != 4:
        raise SystemExit(f"expected 4 goblin frames, found {len(frames)}")
    height = GOBLIN_HEIGHT
    width = max(frame.width for frame in frames)
    padded: list[Image.Image] = []
    for frame in frames:
        cell = Image.new("RGBA", (width, height), (0, 0, 0, 0))
        cell.paste(frame, ((width - frame.width) // 2, height - frame.height))
        padded.append(cell)
    return padded


def accent_colours(images: list[Image.Image]) -> np.ndarray:
    """Keep the window, fire, and cellar-green pixels from being averaged away."""
    found: list[np.ndarray] = []
    for im in images:
        arr = np.asarray(im)
        rgb = arr[:, :, :3]
        solid = arr[:, :, 3] == 255
        masks = [
            # Yellow-greens (goblin skin) as well as the cellar's deeper green.
            solid & (rgb[:, :, 1] > rgb[:, :, 0] + 4) & (rgb[:, :, 1] > 55) & (rgb[:, :, 2] + 8 < rgb[:, :, 1]),
            solid & (rgb[:, :, 0] > 190) & (rgb[:, :, 1] > 50) & (rgb[:, :, 2] < 90),
            solid & (rgb[:, :, 0] > 200) & (rgb[:, :, 1] > 140) & (rgb[:, :, 2] > 70),
        ]
        for mask in masks:
            if int(mask.sum()) < 8:
                continue
            colours = rgb[mask]
            found.append(np.percentile(colours, 30, axis=0))
            found.append(np.percentile(colours, 70, axis=0))
    if not found:
        return np.zeros((0, 3), dtype=np.int16)
    accents = np.array(found, dtype=np.int16)
    # Collapse near-duplicates so the reserved set stays small.
    def unique(colours: list[np.ndarray], limit: int) -> list[np.ndarray]:
        kept: list[np.ndarray] = []
        for colour in colours:
            if any(int(np.abs(colour - prev).sum()) < 28 for prev in kept):
                continue
            kept.append(colour)
            if len(kept) == limit:
                break
        return kept

    green_src = [c for c in accents if int(c[1]) > int(c[0]) + 4 and int(c[2]) + 8 < int(c[1])]
    green_src.sort(key=lambda colour: int(colour[1]) - int(colour[0]), reverse=True)
    greens = unique(green_src, 4)
    fires = unique([c for c in accents if int(c[0]) > 180 and int(c[2]) < 100 and int(c[0]) > int(c[1])], 2)
    warms = unique([c for c in accents if int(c[0]) > 190 and int(c[1]) > 130 and int(c[2]) > 60], 2)
    chosen = greens + fires + warms
    if not chosen:
        return np.zeros((0, 3), dtype=np.int16)
    return np.stack(chosen)


def palette_from(images: list[Image.Image], count: int) -> np.ndarray:
    accents = accent_colours(images)
    samples: list[np.ndarray] = []
    for im in images:
        arr = np.asarray(im)
        colours = arr[:, :, :3][arr[:, :, 3] == 255]
        if len(colours) == 0:
            continue
        step = max(1, len(colours) // 2500)
        samples.append(colours[::step])
    blob = np.concatenate(samples)
    side = int(np.ceil(np.sqrt(len(blob))))
    canvas = np.zeros((side * side, 3), dtype=np.uint8)
    canvas[: len(blob)] = blob
    image = Image.fromarray(canvas.reshape(side, side, 3), "RGB")
    reduced = image.quantize(colors=max(8, count - len(accents)), method=Image.Quantize.MEDIANCUT)
    pal = reduced.getpalette()
    if pal is None:
        raise SystemExit("Pillow did not return a palette")
    base = np.array(pal[: (count - len(accents)) * 3], dtype=np.int16).reshape(-1, 3)
    if len(accents) == 0:
        return base
    return np.concatenate([base, accents])


def snap(im: Image.Image, palette: np.ndarray) -> Image.Image:
    arr = np.asarray(im).copy()
    flat = arr[:, :, :3].reshape(-1, 3).astype(np.int16)
    chosen = np.zeros_like(flat)
    for start in range(0, len(flat), 8000):
        chunk = flat[start : start + 8000]
        dist = np.abs(chunk[:, None, :] - palette[None, :, :]).sum(axis=2)
        chosen[start : start + 8000] = palette[dist.argmin(axis=1)]
    arr[:, :, :3] = chosen.reshape(arr.shape[0], arr.shape[1], 3).astype(np.uint8)
    arr[arr[:, :, 3] == 0, :3] = 0
    return Image.fromarray(arr, "RGBA")


def glow_points(im: Image.Image) -> list[dict[str, float | str | int]]:
    arr = np.asarray(im)
    height, width = arr.shape[:2]
    buckets: dict[tuple[str, int, int], list[tuple[int, int]]] = {}
    for y in range(height):
        for x in range(width):
            if arr[y, x, 3] < 250:
                continue
            kind = light_kind(arr[y, x, :3])
            if kind is None:
                continue
            buckets.setdefault((kind, x // 6, y // 6), []).append((x, y))
    points: list[dict[str, float | str | int]] = []
    for (kind, _bx, _by), cells in buckets.items():
        if len(cells) < 2:
            continue
        xs = [cell[0] for cell in cells]
        ys = [cell[1] for cell in cells]
        points.append(
            {
                "u": round(float(sum(xs)) / len(xs) / width, 3),
                "v": round(float(sum(ys)) / len(ys) / height, 3),
                "kind": kind,
                "r": int(max(7, round(len(cells) ** 0.5 * 2.2))),
            }
        )
    points.sort(key=lambda point: (-int(point["r"]), str(point["kind"])))
    merged: list[dict[str, float | str | int]] = []
    for point in points:
        close = False
        for kept in merged:
            if point["kind"] != kept["kind"]:
                continue
            if abs(float(point["u"]) - float(kept["u"])) < 0.08 and abs(float(point["v"]) - float(kept["v"])) < 0.08:
                close = True
                break
        if not close:
            merged.append(point)
    return merged[:6]


def light_kind(rgb: np.ndarray) -> str | None:
    r, g, b = (int(rgb[0]), int(rgb[1]), int(rgb[2]))
    if r > 185 and 50 < g < 175 and b < 90 and r > g + 30:
        return "fire"
    if g > 80 and g > r + 12 and g > b + 8:
        return "green"
    if r > 200 and g > 140 and b > 70 and r > b + 24 and g > b:
        return "warm"
    return None


def normal_map(im: Image.Image) -> Image.Image:
    """Height from luminance, plus a rim so the sides catch a point light."""
    arr = np.asarray(im).astype(np.float32)
    alpha = arr[:, :, 3] / 255.0
    lum = (0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]) / 255.0
    solid = alpha > 0.5
    padded = np.pad(solid, 1, constant_values=False)
    cover = np.zeros(solid.shape, dtype=np.float32)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            cover += padded[1 + dy : 1 + dy + solid.shape[0], 1 + dx : 1 + dx + solid.shape[1]]
    height = (lum * 0.7 + (cover / 9.0) * 0.55) * solid
    gy, gx = np.gradient(height)
    nx = -gx * 5.5
    ny = gy * 5.5
    nz = np.full_like(nx, 0.55)
    length = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-5
    out = np.zeros_like(arr)
    out[:, :, 0] = (nx / length * 0.5 + 0.5) * 255
    out[:, :, 1] = (ny / length * 0.5 + 0.5) * 255
    out[:, :, 2] = (nz / length * 0.5 + 0.5) * 255
    out[:, :, 3] = arr[:, :, 3]
    return Image.fromarray(out.astype(np.uint8), "RGBA")


def save_normal(im: Image.Image, path: Path) -> None:
    normal_map(im).save(path)


def slice_parts(path: Path) -> dict[str, Image.Image]:
    """Cut the squat goblin sheet. Legs and the torso come off one pot-bellied body."""
    rgba = np.asarray(keyed(path))
    alpha = rgba[:, :, 3] > 24
    bands = row_bands(alpha)
    if len(bands) != 4:
        raise SystemExit(f"expected 4 part rows, found {len(bands)}")
    height = rgba.shape[0]
    rows = [cells(rgba, alpha, max(0, y0 - 8), min(height, y1 + 4)) for y0, y1 in bands]
    head = fit_height(rows[0][0], 20)
    grin = fit_height(rows[0][1], 20)
    torso, leg_far, leg_near = cut_body(rows[1][0])
    arm_near = fit_height(rows[2][0], 18)
    arm_far = fit_height(rows[2][-1], 18)
    return {
        "head": head,
        "headGrin": grin,
        "torso": torso,
        "legFar": leg_far,
        "legNear": leg_near,
        "armNear": arm_near,
        "armFar": arm_far,
    }


def row_bands(alpha: np.ndarray) -> list[tuple[int, int]]:
    bands: list[tuple[int, int]] = []
    start = None
    for i, count in enumerate(alpha.sum(1)):
        if count > 8 and start is None:
            start = i
        elif count <= 8 and start is not None:
            bands.append((start, i))
            start = None
    if start is not None:
        bands.append((start, alpha.shape[0]))
    return bands


def cells(rgba: np.ndarray, alpha: np.ndarray, y0: int, y1: int) -> list[Image.Image]:
    found: list[tuple[int, int]] = []
    begin = None
    for i, count in enumerate(alpha[y0:y1].sum(0)):
        if count > 4 and begin is None:
            begin = i
        elif count <= 4 and begin is not None:
            found.append((begin, i))
            begin = None
    if begin is not None:
        found.append((begin, alpha.shape[1]))
    return [crop(Image.fromarray(rgba[y0:y1, x0:x1], "RGBA")) for x0, x1 in found]


def cut_body(body: Image.Image) -> tuple[Image.Image, Image.Image, Image.Image]:
    """Shoulders through the loincloth, then each leg from the gap between the feet."""
    arr = np.asarray(body).copy()
    height, width = arr.shape[:2]
    solid = arr[:, :, 3] > 20
    hip = int(height * 0.74)
    torso = arr.copy()
    torso[hip:] = 0
    # The hanging arm is the skin column on the back, under the sack. The vest stays.
    rgb = torso[:, :, :3].astype(np.int16)
    skin = (rgb[:, :, 1] + 4 >= rgb[:, :, 0]) & (rgb[:, :, 1] > 70) & (torso[:, :, 3] > 0)
    arm_box = (
        (np.arange(height)[:, None] > int(height * 0.45))
        & (np.arange(width)[None, :] < int(width * 0.48))
        & (np.arange(width)[None, :] > int(width * 0.18))
    )
    torso[skin & arm_box] = 0
    legs = arr.copy()
    legs[: int(height * 0.72)] = 0
    split = int(width * 0.58)
    for y in range(int(height * 0.75), height):
        cols = np.where(solid[y])[0]
        prev = int(cols[0]) if len(cols) else 0
        for x in cols[1:]:
            if int(x) > prev + 3:
                split = (prev + int(x)) // 2
                break
            prev = int(x)
        else:
            continue
        break
    far = legs.copy()
    near = legs.copy()
    far[:, split:] = 0
    near[:, :split] = 0
    return (
        fit_height(crop(Image.fromarray(torso, "RGBA")), 22),
        fit_height(trim_fringe(Image.fromarray(far, "RGBA")), 16),
        fit_height(trim_fringe(Image.fromarray(near, "RGBA")), 16),
    )


def trim_fringe(im: Image.Image) -> Image.Image:
    """Drop the wide loincloth row so a leg is the shin and the foot."""
    arr = np.asarray(im).copy()
    solid = arr[:, :, 3] > 20
    widths = solid.sum(1)
    if widths.max() == 0:
        return im
    cap = max(8, int(np.median(widths[widths > 0]) * 1.35))
    for y in range(arr.shape[0]):
        if widths[y] > cap:
            arr[y] = 0
        elif widths[y] > 0:
            break
    return crop(Image.fromarray(arr, "RGBA"))


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    buildings: dict[str, Image.Image] = {}
    for plot, source in BUILDINGS.items():
        cut = crop(keyed(SOURCE / source))
        buildings[plot] = fit_height(cut, max(96, min(128, round(cut.height / TEXEL))))

    frames = goblin_frames(SOURCE / "goblin-sheet.jpg")
    parts = slice_parts(SOURCE / "goblin-parts-ugly.jpg")
    city = plain_down(SOURCE / "bg-city.jpg")
    ground = plain_down(SOURCE / "street-ground.jpg")

    palette = palette_from([*buildings.values(), *frames, *parts.values(), city, ground], PALETTE_SIZE)
    buildings = {plot: snap(im, palette) for plot, im in buildings.items()}
    frames = [snap(frame, palette) for frame in frames]
    parts = {name: snap(im, palette) for name, im in parts.items()}
    city = snap(city, palette)
    ground = snap(ground, palette)

    manifest_buildings: dict[str, dict[str, object]] = {}
    for plot, im in buildings.items():
        name = FILES[plot]
        im.save(OUT / name)
        save_normal(im, OUT / name.replace(".png", ".n.png"))
        lights = glow_points(im)
        if plot == "market":
            lights = [light for light in lights if not (light["kind"] == "warm" and float(light["v"]) > 0.42)]
        if plot == "gate":
            lights = [light for light in lights if not (light["kind"] == "green" and float(light["v"]) < 0.25)]
            if not any(light["kind"] == "green" and float(light["v"]) > 0.35 for light in lights):
                lights.append({"u": 0.58, "v": 0.56, "kind": "green", "r": 16})
        if plot == "market" and not any(light["kind"] == "warm" and float(light["v"]) < 0.4 for light in lights):
            lights.append({"u": 0.5, "v": 0.3, "kind": "warm", "r": 8})
        manifest_buildings[plot] = {
            "file": name,
            "w": im.width,
            "h": im.height,
            "glows": lights,
        }
    frame_names: list[str] = []
    for index, frame in enumerate(frames):
        name = f"goblin-{index}.png"
        frame.save(OUT / name)
        frame_names.append(name)
    city.save(OUT / "bg-city.png")
    ground.save(OUT / "street-ground.png")
    part_dir = OUT / "parts"
    part_dir.mkdir(parents=True, exist_ok=True)
    pivots = {
        "head": [0.55, 1.0],
        "headGrin": [0.55, 1.0],
        "torso": [0.5, 1.0],
        "legFar": [0.55, 0.0],
        "legNear": [0.45, 0.0],
        "armNear": [0.45, 0.06],
        "armFar": [0.5, 0.06],
    }
    part_manifest: dict[str, dict[str, object]] = {}
    for name, im in parts.items():
        file_name = f"parts/{name}.png"
        im.save(OUT / file_name)
        save_normal(im, OUT / f"parts/{name}.n.png")
        part_manifest[name] = {"file": file_name, "w": im.width, "h": im.height, "pivot": pivots[name]}

    manifest = {
        "texel": round(TEXEL, 4),
        "palette": PALETTE_SIZE,
        "buildings": manifest_buildings,
        "goblin": {"h": frames[0].height, "w": frames[0].width, "frames": frame_names},
        "parts": part_manifest,
        "city": {"file": "bg-city.png", "w": city.width, "h": city.height},
        "ground": {"file": "street-ground.png", "w": ground.width, "h": ground.height},
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()

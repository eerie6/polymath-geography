"""Check the shipped teaching catalogs and geometry without network access."""
import json
import math
from pathlib import Path
from struct import unpack_from, iter_unpack

from continent_membership import annotate

ROOT = Path(__file__).resolve().parent


def read(filename):
    return json.loads((ROOT / filename).read_text(encoding="utf-8-sig"))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def geography():
    countries = annotate(read("Geography Study Kit/countries.json"))
    ids = {r["iso"] for r in countries}
    require(len(countries) == len(ids) == 197, "Country identifier mismatch")
    shapes = read("quiz-shapes.json")
    require(set(shapes) == ids and all(shapes.values()), "Shape coverage mismatch")
    for row in countries:
        for field in ("flag", "map", "locator"):
            name = Path(row[field]).name
            require((ROOT / "Geography Study Kit/media" / name).stat().st_size, name)
    maps = read("challenge-data.json")
    require(set(maps) == {"World"} | {c for r in countries for c in r["continents"]},
            "Missing or unexpected map")
    for region, data in maps.items():
        expected = {r["iso"] for r in countries if region == "World" or region in r["continents"]}
        targets = [f for f in data["features"] if f["target"]]
        require(len(targets) == len(expected) and {f["iso"] for f in targets} == expected,
                f"{region} map membership mismatch")
        print(f"{region}: {len(targets)}")
    water = read("water-targets.json")["World"]
    require(len(water) == len({r["name"] for r in water}) == 173, "Water target mismatch")
    print(f"World water targets: {len(water)}")


def geometry(filename, records):
    data = (ROOT / "anatomy" / filename).read_bytes()
    offset = 0
    for row in records:
        label = f"{filename} / {row['id']}"
        n, m = unpack_from("<II", data, offset)
        offset += 8
        end = offset + 6 * (n + m)
        require(0 < n <= 65536 and m and end <= len(data), label)
        vertices = list(iter_unpack("<hhh", data[offset:offset + n*6]))
        axes = list(zip(*vertices))
        bounds = [op(axis) / 16000 for op in (min, max) for axis in axes]
        require(len(row["bounds"]) == 6 and all(
            math.isclose(a, b, abs_tol=0.00004) for a, b in zip(bounds, row["bounds"])),
            label + " bounds")
        require(all(i < n for (i,) in iter_unpack("<H", data[offset+n*6:end])), label + " index")
        offset = end
    require(offset == len(data), filename + " trailing bytes")
    print(f"{filename}: {len(records)} meshes")


def anatomy():
    records = read("anatomy/profiles.json")
    library = [r for r in records if not r.get("parent")]
    catalog = {r["id"]: r for r in library}
    require(len(library) == len(catalog) == 336, "Core profile mismatch")
    female = read("anatomy/adult-female.json")
    require(len(female) == len({r["id"] for r in female}) == 97, "Female profile mismatch")
    for row in library + female:
        profile = {**catalog.get(row["id"], {}), **row}
        require(all(profile.get(k) for k in ("name", "region", "system", "role", "tip")), row["id"])
    geometry("geometry.bin", records)
    geometry("adult-female.bin", female)


if __name__ == "__main__":
    geography()
    anatomy()

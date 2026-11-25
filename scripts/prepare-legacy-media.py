"""Validate a Django export and write a NUL-separated rsync file list."""

from __future__ import print_function

import json
import posixpath
import sys


FILE_FIELDS = {
    "blog": ("image", "image2"),
    "gallery": ("image",),
    "maps": ("map_image",),
    "projects": ("icon", "image"),
    "homepage_slider": ("image",),
    "homepage_products": ("image",),
    "homepage_services": (),
    "homepage_who_we_are": (),
    "homepage_who_we_are_image": ("image",),
    "remote_sensing": ("image",),
    "remote_sensing_intro": (),
    "gis_and_gps": ("image",),
    "team": ("image",),
}


def safe_path(path):
    if not isinstance(path, str) or not path or "\\" in path or "\x00" in path:
        raise ValueError("Invalid media path")
    path = path.removeprefix("media/")
    normalized = posixpath.normpath(path)
    if path.startswith("/") or normalized in (".", "..") or normalized.startswith("../"):
        raise ValueError("Media path escapes the media directory")
    if any(part in (".", "..") for part in path.split("/")):
        raise ValueError("Media path contains traversal")
    return normalized


def main(source, destination):
    with open(source, encoding="utf-8") as stream:
        content = json.load(stream)
    if content.get("format") != "cersgis-portal-published-v2":
        raise ValueError("Unexpected export format")
    data = content["data"]
    if set(data) != set(FILE_FIELDS):
        raise ValueError("Unexpected content collections")

    names = set()
    for collection, fields in FILE_FIELDS.items():
        for row in data[collection]:
            for field in fields:
                name = row["fields"].get(field)
                if name:
                    names.add(safe_path(name))

    with open(destination, "wb") as stream:
        for name in sorted(names):
            stream.write(name.encode("utf-8") + b"\x00")
    print("Exported rows: " + ", ".join("%s=%d" % (k, len(data[k])) for k in FILE_FIELDS))
    print("Referenced media files: %d" % len(names))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

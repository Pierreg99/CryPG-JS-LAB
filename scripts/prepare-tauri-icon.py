"""Generate a deterministic RGBA PNG for Tauri's native context (no downloads)."""
import struct
import zlib
from pathlib import Path

def chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))

size = 32
pixels = bytearray()
for y in range(size):
    pixels.append(0)
    for x in range(size):
        border = x in (2, 29) or y in (2, 29)
        mark = (8 <= x <= 23 and 9 <= y <= 12) or (15 <= x <= 18 and 12 <= y <= 23)
        pixels.extend((247, 223, 30, 255) if border or mark else (17, 21, 29, 255))
path = Path("labs/desktop/tauri/src-tauri/icons/icon.png")
path.parent.mkdir(parents=True, exist_ok=True)
path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(bytes(pixels))) + chunk(b"IEND", b""))
print("Generated deterministic Tauri icon:", path)

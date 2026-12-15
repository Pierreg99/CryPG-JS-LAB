"""Inspect a built APK as an archive; does not claim emulator/device execution."""
import hashlib
import pathlib
import sys
import zipfile

path = pathlib.Path(sys.argv[1])
target = sys.argv[2]
assert target in {"capacitor", "react-native"}
assert path.is_file() and path.stat().st_size > 0, "Missing APK"
with zipfile.ZipFile(path) as apk:
    names = set(apk.namelist())
    assert "AndroidManifest.xml" in names, "Missing manifest"
    assert "classes.dex" in names, "Missing compiled DEX"
    if target == "capacitor":
        assert "assets/public/index.html" in names, "Missing studio assets"
    else:
        assert any(n.startswith("lib/") and n.endswith(".so") for n in names), "Missing native libraries"
    assert apk.testzip() is None, "APK ZIP integrity failed"
with path.open("rb") as stream:
    digest = hashlib.file_digest(stream, "sha256").hexdigest()
print(f"{target} Android debug APK built: {path.stat().st_size} bytes; SHA256={digest}; manifest/DEX/archive verified")

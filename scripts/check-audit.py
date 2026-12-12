"""Check README structure before a release audit."""
from pathlib import Path
import re
import sys

text = Path("README.md").read_text(encoding="utf-8")
images = re.findall(r"assets/[a-z0-9-]+\.png", text)
checks = {
    "banner once": images.count("assets/banner.png") == 1,
    "logo once": images.count("assets/logo.png") == 1,
    "flow once": images.count("assets/flow.png") == 1,
    "copyright last": text.rstrip().endswith("All rights reserved."),
    "no secrets": not re.search(r"sk-[A-Za-z0-9]", text),
}
for name, passed in checks.items():
    print(name, "PASS" if passed else "FAIL")
sys.exit(0 if all(checks.values()) else 1)

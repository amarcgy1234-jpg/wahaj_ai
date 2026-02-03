import json
from pathlib import Path
from typing import Dict, Any


BASE_DIR = Path(__file__).resolve().parents[2]
RULES_DIR = BASE_DIR / "rules"


def load_rules(version: str = "rules_v2026_01.json") -> Dict[str, Any]:
    path = RULES_DIR / version
    data = json.loads(path.read_text(encoding="utf-8"))
    return data

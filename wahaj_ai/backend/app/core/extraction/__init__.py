from typing import Dict, Any
from app.core import storage


def extract_explicit_data(project_id: str) -> Dict[str, Any]:
    # TODO: Replace with OCR/CAD/annotation parsers.
    # This demo implementation only reads explicit_data.json.
    return storage.read_inputs(project_id)

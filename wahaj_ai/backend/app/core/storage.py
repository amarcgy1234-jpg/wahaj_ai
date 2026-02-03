import json
from pathlib import Path
from typing import Dict, Any


BASE_DIR = Path(__file__).resolve().parents[2]
OUTPUTS_DIR = BASE_DIR / "outputs"
DEMO_ASSETS_DIR = BASE_DIR / "demo_assets"


def _project_dir(project_id: str) -> Path:
    return OUTPUTS_DIR / project_id


def create_project(name: str) -> Dict[str, Any]:
    from uuid import uuid4
    from datetime import datetime

    project_id = str(uuid4())
    project_path = _project_dir(project_id)
    project_path.mkdir(parents=True, exist_ok=True)
    (project_path / "inputs").mkdir(exist_ok=True)

    metadata = {
        "project_id": project_id,
        "name": name,
        "status": "CREATED",
        "created_at": datetime.utcnow().isoformat() + "Z",
    }
    _write_json(project_path / "metadata.json", metadata)
    return metadata


def list_projects() -> Dict[str, Any]:
    OUTPUTS_DIR.mkdir(exist_ok=True)
    projects = []
    for item in OUTPUTS_DIR.iterdir():
        if not item.is_dir():
            continue
        meta = item / "metadata.json"
        if meta.exists():
            projects.append(_read_json(meta))
    projects.sort(key=lambda x: x.get("created_at", ""))
    return {"projects": projects}


def get_project(project_id: str) -> Dict[str, Any]:
    meta = _project_dir(project_id) / "metadata.json"
    if not meta.exists():
        return {}
    return _read_json(meta)


def update_project_status(project_id: str, status: str) -> None:
    meta_path = _project_dir(project_id) / "metadata.json"
    if not meta_path.exists():
        return
    meta = _read_json(meta_path)
    meta["status"] = status
    _write_json(meta_path, meta)


def read_inputs(project_id: str) -> Dict[str, Any]:
    inputs_path = _project_dir(project_id) / "inputs" / "explicit_data.json"
    if inputs_path.exists():
        return _read_json(inputs_path)
    demo_path = DEMO_ASSETS_DIR / "explicit_data.json"
    if demo_path.exists():
        return _read_json(demo_path)
    return {}


def write_compliance(project_id: str, compliance: Any) -> None:
    _write_json(_project_dir(project_id) / "compliance.json", compliance)


def write_issues(project_id: str, issues: Any) -> None:
    _write_json(_project_dir(project_id) / "issues.json", issues)


def write_issues_3d(project_id: str, issues_3d: Any) -> None:
    _write_json(_project_dir(project_id) / "issues_3d.json", issues_3d)


def write_report(project_id: str, report: Any) -> None:
    _write_json(_project_dir(project_id) / "report.json", report)


def write_report_pdf(project_id: str, pdf_bytes: bytes) -> None:
    pdf_path = _project_dir(project_id) / "report.pdf"
    pdf_path.write_bytes(pdf_bytes)


def read_compliance(project_id: str) -> Any:
    path = _project_dir(project_id) / "compliance.json"
    return _read_json(path) if path.exists() else []


def read_issues(project_id: str) -> Any:
    path = _project_dir(project_id) / "issues.json"
    return _read_json(path) if path.exists() else []


def read_issues_3d(project_id: str) -> Any:
    path = _project_dir(project_id) / "issues_3d.json"
    return _read_json(path) if path.exists() else []


def read_report(project_id: str) -> Any:
    path = _project_dir(project_id) / "report.json"
    return _read_json(path) if path.exists() else {}


def read_report_pdf(project_id: str) -> Path:
    return _project_dir(project_id) / "report.pdf"


def _read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def _write_json(path: Path, data: Any) -> None:
    path.write_text(json.dumps(data, indent=2, sort_keys=True), encoding="utf-8")

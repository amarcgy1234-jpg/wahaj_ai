from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.core import storage

router = APIRouter()


@router.get("/projects")
def list_projects():
    return storage.list_projects()


@router.post("/projects")
def create_project(payload: dict):
    name = payload.get("name")
    if not name:
        raise HTTPException(status_code=400, detail="name is required")
    return storage.create_project(name)


@router.get("/projects/{project_id}")
def get_project(project_id: str):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")
    return project


@router.get("/projects/{project_id}/report.json")
def get_report_json(project_id: str):
    report = storage.read_report(project_id)
    if not report:
        raise HTTPException(status_code=404, detail="report not found")
    return report


@router.get("/projects/{project_id}/report.pdf")
def get_report_pdf(project_id: str):
    pdf_path = storage.read_report_pdf(project_id)
    if not pdf_path.exists():
        raise HTTPException(status_code=404, detail="report pdf not found")
    return FileResponse(str(pdf_path), media_type="application/pdf", filename="report.pdf")

from fastapi import APIRouter, HTTPException
from app.core import storage

router = APIRouter()


@router.get("/projects/{project_id}/compliance")
def get_compliance(project_id: str):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")
    return storage.read_compliance(project_id)

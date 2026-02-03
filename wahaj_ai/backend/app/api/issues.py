from fastapi import APIRouter, HTTPException
from app.core import storage

router = APIRouter()


@router.get("/projects/{project_id}/issues")
def get_issues(project_id: str):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")
    return storage.read_issues(project_id)


@router.get("/projects/{project_id}/issues/3d")
def get_issues_3d(project_id: str):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")
    return storage.read_issues_3d(project_id)

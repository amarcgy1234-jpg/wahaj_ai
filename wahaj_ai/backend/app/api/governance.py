from fastapi import APIRouter, HTTPException
from app.core import storage

router = APIRouter()


@router.post("/projects/{project_id}/governance")
def govern_issue(project_id: str, payload: dict):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")

    issue_id = payload.get("issue_id")
    action = payload.get("action")
    if action not in ("OVERRIDE", "CLOSE"):
        raise HTTPException(status_code=400, detail="action must be OVERRIDE or CLOSE")

    issues = storage.read_issues(project_id)
    updated = False
    for issue in issues:
        if issue.get("issue_id") == issue_id:
            issue["status"] = "OVERRIDDEN" if action == "OVERRIDE" else "CLOSED"
            updated = True
            break

    if not updated:
        raise HTTPException(status_code=404, detail="issue not found")

    storage.write_issues(project_id, issues)
    return {"issue_id": issue_id, "status": issue["status"]}

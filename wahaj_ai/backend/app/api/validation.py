from fastapi import APIRouter, HTTPException
from app.core import storage

router = APIRouter()


@router.post("/projects/{project_id}/validation")
def validate_issue(project_id: str, payload: dict):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")

    issue_id = payload.get("issue_id")
    action = payload.get("action")
    if action not in ("CONFIRM", "REJECT"):
        raise HTTPException(status_code=400, detail="action must be CONFIRM or REJECT")

    issues = storage.read_issues(project_id)
    updated = False
    for issue in issues:
        if issue.get("issue_id") == issue_id:
            issue["status"] = "CONFIRMED" if action == "CONFIRM" else "REJECTED"
            updated = True
            break

    if not updated:
        raise HTTPException(status_code=404, detail="issue not found")

    storage.write_issues(project_id, issues)
    return {"issue_id": issue_id, "status": issue["status"]}

from fastapi import APIRouter, HTTPException
from app.core import storage
from app.core.rules_loader import load_rules
from app.core.extraction import extract_explicit_data
from app.core.compliance_engine import evaluate_rules, generate_issues
from app.core.mapping3d import map_issues_to_3d
from app.core.audit import build_audit, build_report, build_report_pdf

router = APIRouter()


@router.post("/projects/{project_id}/analyze")
def analyze_project(project_id: str, payload: dict = None):
    project = storage.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="project not found")

    rules = load_rules()
    extracted = extract_explicit_data(project_id)

    compliance = evaluate_rules(rules, extracted)
    issues = generate_issues(compliance, rules)
    issues_3d = map_issues_to_3d(issues)

    audit = build_audit(compliance, issues, rules.get("version", "rules_v2026_01"), extracted)
    report = build_report(project_id, rules.get("version", "rules_v2026_01"), compliance, issues, audit)
    report_pdf = build_report_pdf(report)

    storage.write_compliance(project_id, compliance)
    storage.write_issues(project_id, issues)
    storage.write_issues_3d(project_id, issues_3d)
    storage.write_report(project_id, report)
    storage.write_report_pdf(project_id, report_pdf)
    storage.update_project_status(project_id, "ANALYZED")

    return {
        "project_id": project_id,
        "status": "ANALYZED",
        "compliance_count": len(compliance),
        "issues_count": len(issues),
    }

from typing import Dict, Any, List
from app.schemas.models import Evidence

NOT_PROVIDED_EVIDENCE = Evidence(
    source_file="NOT PROVIDED",
    source_location="NOT PROVIDED",
    evidence_text="NOT PROVIDED",
).dict()


def evaluate_rules(rules: Dict[str, Any], extracted: Dict[str, Any]) -> List[Dict[str, Any]]:
    results = []
    for rule in rules.get("rules", []):
        rule_id = rule["rule_id"]
        check = rule.get("check", {"type": "exists", "field": rule.get("required_fields", [None])[0]})
        status = "NOT VERIFIED"

        evidence = _get_evidence(check.get("field"), extracted)
        field_value = _get_value(check.get("field"), extracted)

        if check["type"] == "exists":
            if field_value is not None:
                status = "PASS"
            else:
                status = "NOT VERIFIED"
        elif check["type"] == "equals":
            if field_value is None:
                status = "NOT VERIFIED"
            elif field_value == check.get("value"):
                status = "PASS"
            else:
                status = "FAIL"
        elif check["type"] == "min_value":
            if field_value is None:
                status = "NOT VERIFIED"
            elif field_value >= check.get("value"):
                status = "PASS"
            else:
                status = "FAIL"
        else:
            status = "NOT VERIFIED"

        results.append(
            {
                "rule_id": rule_id,
                "status": status,
                "severity": rule.get("severity", "MINOR"),
                "standard_ref": rule.get("standard_ref", ""),
                "clause_reference": rule.get("clause_reference", ""),
                "evidence": evidence,
            }
        )
    return results


def generate_issues(results: List[Dict[str, Any]], rules: Dict[str, Any]) -> List[Dict[str, Any]]:
    issues = []
    rule_lookup = {r["rule_id"]: r for r in rules.get("rules", [])}
    issue_index = 1
    for result in results:
        if result["status"] in ("FAIL", "NOT VERIFIED"):
            rule = rule_lookup.get(result["rule_id"], {})
            issues.append(
                {
                    "issue_id": f"ISS-{issue_index:03d}",
                    "rule_id": result["rule_id"],
                    "severity": result["severity"],
                    "component_ref": rule.get("component_ref", "UNSPECIFIED"),
                    "status": "OPEN",
                }
            )
            issue_index += 1
    return issues


def _get_value(field: str, extracted: Dict[str, Any]) -> Any:
    if not field:
        return None
    entry = extracted.get(field)
    if not entry:
        return None
    return entry.get("value")


def _get_evidence(field: str, extracted: Dict[str, Any]) -> Dict[str, Any]:
    if not field:
        return NOT_PROVIDED_EVIDENCE
    entry = extracted.get(field)
    if not entry:
        return NOT_PROVIDED_EVIDENCE
    return entry.get("evidence", NOT_PROVIDED_EVIDENCE)

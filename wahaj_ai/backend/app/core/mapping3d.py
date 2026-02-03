from typing import List, Dict, Any


def map_issues_to_3d(issues: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    mapped = []
    for idx, issue in enumerate(issues, start=1):
        mapped.append(
            {
                "issue_id": issue["issue_id"],
                "rule_id": issue["rule_id"],
                "component_ref": issue["component_ref"],
                "coordinates": {
                    "x": float(idx),
                    "y": float(idx) * 0.5,
                    "z": float(idx) * 0.25,
                },
            }
        )
    return mapped

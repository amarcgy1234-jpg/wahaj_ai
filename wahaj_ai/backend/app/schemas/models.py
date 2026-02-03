from enum import Enum
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field


class RuleStatus(str, Enum):
    PASS = "PASS"
    FAIL = "FAIL"
    NOT_VERIFIED = "NOT VERIFIED"


class IssueStatus(str, Enum):
    OPEN = "OPEN"
    CONFIRMED = "CONFIRMED"
    REJECTED = "REJECTED"
    OVERRIDDEN = "OVERRIDDEN"
    CLOSED = "CLOSED"


class Evidence(BaseModel):
    source_file: str
    source_location: str
    evidence_text: str


class ComplianceResult(BaseModel):
    rule_id: str
    status: RuleStatus
    severity: str
    standard_ref: str
    clause_reference: str
    evidence: Evidence


class Issue(BaseModel):
    issue_id: str
    rule_id: str
    severity: str
    component_ref: str
    status: IssueStatus


class Issue3D(BaseModel):
    issue_id: str
    rule_id: str
    component_ref: str
    coordinates: Dict[str, float]


class ProjectSummary(BaseModel):
    project_id: str
    name: str
    status: str


class ProjectDetail(BaseModel):
    project_id: str
    name: str
    status: str
    created_at: str


class AnalysisRequest(BaseModel):
    force: bool = False


class AnalysisResponse(BaseModel):
    project_id: str
    status: str
    compliance_count: int
    issues_count: int


class ValidationRequest(BaseModel):
    issue_id: str
    action: str = Field(..., description="CONFIRM or REJECT")
    engineer_note: Optional[str] = None


class ValidationResponse(BaseModel):
    issue_id: str
    status: IssueStatus


class GovernanceRequest(BaseModel):
    issue_id: str
    action: str = Field(..., description="OVERRIDE or CLOSE")
    admin_note: Optional[str] = None


class GovernanceResponse(BaseModel):
    issue_id: str
    status: IssueStatus


class Report(BaseModel):
    project_id: str
    rules_version: str
    generated_at: str
    compliance: List[ComplianceResult]
    issues: List[Issue]
    audit: Dict[str, Any]

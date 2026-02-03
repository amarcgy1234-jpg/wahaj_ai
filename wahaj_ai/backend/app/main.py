from fastapi import FastAPI
from app.api.projects import router as projects_router
from app.api.analysis import router as analysis_router
from app.api.compliance import router as compliance_router
from app.api.issues import router as issues_router
from app.api.validation import router as validation_router
from app.api.governance import router as governance_router

app = FastAPI(title="WAHAJ AI Backend", version="0.1.0")

app.include_router(projects_router, prefix="/api/v1")
app.include_router(analysis_router, prefix="/api/v1")
app.include_router(compliance_router, prefix="/api/v1")
app.include_router(issues_router, prefix="/api/v1")
app.include_router(validation_router, prefix="/api/v1")
app.include_router(governance_router, prefix="/api/v1")

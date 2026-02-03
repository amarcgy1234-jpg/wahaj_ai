from datetime import datetime
from typing import List, Dict, Any


def build_audit(compliance: List[Dict[str, Any]], issues: List[Dict[str, Any]], rules_version: str, extracted: Dict[str, Any]) -> Dict[str, Any]:
    sources = []
    for entry in extracted.values():
        evidence = entry.get("evidence", {})
        source_file = evidence.get("source_file")
        if source_file and source_file not in sources:
            sources.append(source_file)
    sources.sort()
    return {
        "rules_version": rules_version,
        "input_source_files": sources,
        "compliance_total": len(compliance),
        "issues_total": len(issues),
        "generated_at": datetime.utcnow().isoformat() + "Z",
    }


def build_report(project_id: str, rules_version: str, compliance: List[Dict[str, Any]], issues: List[Dict[str, Any]], audit: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "project_id": project_id,
        "rules_version": rules_version,
        "generated_at": audit.get("generated_at"),
        "compliance": compliance,
        "issues": issues,
        "audit": audit,
    }


def build_report_pdf(report: Dict[str, Any]) -> bytes:
    lines = [
        f"WAHAJ AI Compliance Report",
        f"Project: {report.get('project_id')}",
        f"Rules: {report.get('rules_version')}",
        f"Generated: {report.get('generated_at')}",
        f"Compliance: {len(report.get('compliance', []))}",
        f"Issues: {len(report.get('issues', []))}",
    ]
    text = "\\n".join(lines)
    return _simple_pdf(text)


def _simple_pdf(text: str) -> bytes:
    # Minimal PDF generator with one page and built-in Helvetica font.
    content = f"BT /F1 12 Tf 50 750 Td ({_escape_pdf(text)}) Tj ET"
    objects = []

    objects.append(b"1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj")
    objects.append(b"2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj")
    objects.append(
        b"3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
        b"/Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj"
    )
    objects.append(b"4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj")
    stream = content.encode("latin1")
    objects.append(
        b"5 0 obj << /Length " + str(len(stream)).encode("ascii") + b" >> stream\n" + stream + b"\nendstream endobj"
    )

    xref = []
    pdf = b"%PDF-1.4\n"
    for obj in objects:
        xref.append(len(pdf))
        pdf += obj + b"\n"

    xref_offset = len(pdf)
    pdf += b"xref\n0 " + str(len(objects) + 1).encode("ascii") + b"\n"
    pdf += b"0000000000 65535 f \n"
    for offset in xref:
        pdf += f"{offset:010d} 00000 n \n".encode("ascii")
    pdf += b"trailer << /Size " + str(len(objects) + 1).encode("ascii") + b" /Root 1 0 R >>\n"
    pdf += b"startxref\n" + str(xref_offset).encode("ascii") + b"\n%%EOF"
    return pdf


def _escape_pdf(text: str) -> str:
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")

"""Export generated test cases to file formats."""

from __future__ import annotations

from pathlib import Path

from models.test_case import TestCase


class TestCaseExporter:
    """Write test artifacts to ``output/`` (CSV, Excel, Markdown).

    Future responsibility:
    - pandas/openpyxl for spreadsheet export
    - Consistent column schema matching assessment deliverables
    - Filename timestamps and run metadata
    """

    def __init__(self, output_dir: Path) -> None:
        self.output_dir = output_dir

    def export_csv(self, test_cases: list[TestCase], filename: str = "test_cases.csv") -> Path:
        """Export to CSV (stub writes nothing meaningful)."""
        path = self.output_dir / filename
        path.parent.mkdir(parents=True, exist_ok=True)
        if not test_cases:
            path.write_text("id,requirement_id,title\n", encoding="utf-8")
        return path

    def export_excel(
        self, test_cases: list[TestCase], filename: str = "test_cases.xlsx"
    ) -> Path:
        """Export to Excel (stub; full implementation uses openpyxl/pandas)."""
        _ = test_cases
        path = self.output_dir / filename
        path.parent.mkdir(parents=True, exist_ok=True)
        return path
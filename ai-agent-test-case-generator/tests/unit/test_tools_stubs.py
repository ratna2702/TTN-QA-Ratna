"""Placeholder unit tests for tool stubs."""

from __future__ import annotations

from pathlib import Path

from tools.coverage_analyzer import CoverageAnalyzer
from tools.exporter import TestCaseExporter
from tools.requirement_analyzer import RequirementAnalyzer
from tools.validator import TestCaseValidator


def test_requirement_analyzer_returns_empty_batch(tmp_path: Path) -> None:
    path = tmp_path / "story.md"
    path.write_text("# Story\n", encoding="utf-8")
    batch = RequirementAnalyzer().analyze(path)
    assert batch.source_path == str(path)
    assert batch.requirements == []


def test_coverage_analyzer_stub_summary() -> None:
    summary = CoverageAnalyzer().analyze([], [])
    assert summary["requirement_count"] == 0


def test_exporter_creates_csv_header(output_dir: Path) -> None:
    path = TestCaseExporter(output_dir).export_csv([])
    assert path.exists()
    assert "id" in path.read_text(encoding="utf-8")


def test_validator_empty_list_is_valid() -> None:
    result = TestCaseValidator().validate([])
    assert result.is_valid is True
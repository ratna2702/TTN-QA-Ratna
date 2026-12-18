"""Requirement ingestion and normalization tool."""

from __future__ import annotations

from pathlib import Path

from models.requirement import RequirementBatch


class RequirementAnalyzer:
    """Parse user stories from markdown/text and extract structured requirements.

    Future responsibility:
    - Load files from ``sample_requirements/`` or UI uploads
    - Use LLM-assisted extraction of acceptance criteria and tags
    - Emit ``RequirementBatch`` for downstream nodes
    """

    def analyze(self, path: Path) -> RequirementBatch:
        """Parse requirements from ``path`` (stub returns empty batch)."""
        return RequirementBatch(source_path=str(path), requirements=[])

    def analyze_text(self, content: str, source_label: str = "inline") -> RequirementBatch:
        """Parse requirements from raw text (stub)."""
        _ = content
        return RequirementBatch(source_path=source_label, requirements=[])
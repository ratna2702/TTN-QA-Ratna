"""LangGraph-compatible agent state model (stub)."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field

from models.requirement import RequirementBatch
from models.test_case import TestCase


class AgentState(BaseModel):
    """Shared state passed between workflow nodes.

    In a full implementation this may be converted to a ``TypedDict`` for LangGraph;
    the fields below define the intended contract.
    """

    requirements: RequirementBatch | None = None
    test_cases: list[TestCase] = Field(default_factory=list)
    validation_notes: list[str] = Field(default_factory=list)
    coverage_summary: dict[str, Any] = Field(default_factory=dict)
    export_paths: list[str] = Field(default_factory=list)
    messages: list[str] = Field(default_factory=list)
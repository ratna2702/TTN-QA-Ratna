"""Generated test case models."""

from __future__ import annotations

from enum import Enum

from pydantic import BaseModel, Field


class TestCaseType(str, Enum):
    """High-level test classification."""

    FUNCTIONAL = "functional"
    API = "api"
    UI = "ui"
    NEGATIVE = "negative"
    BOUNDARY = "boundary"


class TestCasePriority(str, Enum):
    """Relative execution priority."""

    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"


class TestCase(BaseModel):
    """Structured test case produced by the scenario generator."""

    id: str = Field(..., description="Test case ID, e.g. TC-LOGIN-001")
    requirement_id: str = Field(..., description="Traceability link to requirement")
    title: str
    steps: list[str] = Field(default_factory=list)
    expected_result: str = ""
    test_type: TestCaseType = TestCaseType.FUNCTIONAL
    priority: TestCasePriority = TestCasePriority.MEDIUM
    tags: list[str] = Field(default_factory=list)
"""Placeholder unit tests for Pydantic models."""

from __future__ import annotations

from models.requirement import Requirement
from models.test_case import TestCase, TestCasePriority, TestCaseType


def test_requirement_model_accepts_minimal_fields() -> None:
    req = Requirement(id="US-001", title="Sample story")
    assert req.id == "US-001"
    assert req.acceptance_criteria == []


def test_test_case_model_defaults() -> None:
    tc = TestCase(
        id="TC-001",
        requirement_id="US-001",
        title="Login with valid credentials",
    )
    assert tc.test_type == TestCaseType.FUNCTIONAL
    assert tc.priority == TestCasePriority.MEDIUM
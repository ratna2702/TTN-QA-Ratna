"""Placeholder integration test for orchestrator scaffold."""

from __future__ import annotations

from agent.orchestrator import TestCaseGeneratorOrchestrator


def test_orchestrator_run_returns_state(sample_requirements_dir) -> None:
    path = sample_requirements_dir / "US-LOGIN-001-user-login.md"
    state = TestCaseGeneratorOrchestrator().run(path)
    assert state.requirements is None
    assert any("Scaffold" in msg for msg in state.messages)
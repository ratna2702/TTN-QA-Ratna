"""High-level orchestration API for the test case generator agent."""

from __future__ import annotations

from pathlib import Path

from agent.state import initial_state
from models.agent_state import AgentState


class TestCaseGeneratorOrchestrator:
    """Coordinates ingestion, generation, validation, and export.

    Scaffold only: methods describe the intended pipeline without LLM calls.
    """

    def __init__(self, output_dir: Path | None = None) -> None:
        self._output_dir = output_dir

    def run(self, requirements_path: Path) -> AgentState:
        """Execute the full pipeline for requirements at ``requirements_path``."""
        state = initial_state()
        state.messages.append(
            f"Scaffold: pipeline not implemented. Would process: {requirements_path}"
        )
        return state
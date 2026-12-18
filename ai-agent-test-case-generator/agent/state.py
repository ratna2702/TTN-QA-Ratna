"""Workflow state helpers for LangGraph integration.

Future responsibility:
- Define ``TypedDict`` or reducer-friendly state for LangGraph
- Map between ``models.agent_state.AgentState`` and graph checkpoints
"""

from __future__ import annotations

from models.agent_state import AgentState


def initial_state() -> AgentState:
    """Return empty agent state for a new generation run."""
    return AgentState()
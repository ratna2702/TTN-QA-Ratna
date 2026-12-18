"""LangGraph workflow definition (stub).

Future responsibility:
- Build a ``StateGraph`` with nodes for analyze, generate, validate, coverage, export
- Wire conditional edges based on validation outcomes
- Compile graph with optional checkpointing
"""

from __future__ import annotations

from typing import Any


def build_workflow_graph() -> Any:
    """Return compiled LangGraph workflow (not implemented in scaffold)."""
    raise NotImplementedError(
        "LangGraph workflow will be implemented in a later phase. "
        "See agent/orchestrator.py for the planned entry point."
    )
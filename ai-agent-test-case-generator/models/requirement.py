"""Requirement and user-story representation models."""

from __future__ import annotations

from pydantic import BaseModel, Field


class Requirement(BaseModel):
    """A single parsed requirement or user story."""

    id: str = Field(..., description="Stable identifier, e.g. US-LOGIN-001")
    title: str = Field(..., description="Short summary")
    description: str = Field(default="", description="Full narrative or acceptance context")
    acceptance_criteria: list[str] = Field(default_factory=list)
    tags: list[str] = Field(default_factory=list)


class RequirementBatch(BaseModel):
    """Collection of requirements ingested in one run."""

    source_path: str | None = None
    requirements: list[Requirement] = Field(default_factory=list)
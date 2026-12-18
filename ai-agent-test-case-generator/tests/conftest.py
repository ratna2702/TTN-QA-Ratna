"""Shared pytest fixtures for the AI Agent Test Case Generator."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

PROJECT_ROOT = Path(__file__).resolve().parent.parent

if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))


@pytest.fixture
def project_root() -> Path:
    """Return the project root directory."""
    return PROJECT_ROOT


@pytest.fixture
def sample_requirements_dir(project_root: Path) -> Path:
    """Path to bundled sample requirement files."""
    return project_root / "sample_requirements"


@pytest.fixture
def output_dir(project_root: Path, tmp_path: Path) -> Path:
    """Isolated output directory for tests."""
    return tmp_path / "output"
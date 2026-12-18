"""Placeholder tests for settings loading."""

from __future__ import annotations

from config.settings import Settings


def test_settings_declares_expected_fields() -> None:
    assert "openai_model" in Settings.model_fields
    assert Settings.model_fields["openai_model"].default == "gpt-4o-mini"
    assert Settings.model_fields["log_level"].default == "INFO"
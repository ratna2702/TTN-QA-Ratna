"""Streamlit UI for the AI Agent Test Case Generator (stub).

Run with: ``streamlit run ui/app.py`` from the project root
(ensure PYTHONPATH includes the project root or install as editable package).
"""

from __future__ import annotations

import streamlit as st

st.set_page_config(
    page_title="AI Agent Test Case Generator",
    page_icon="🧪",
    layout="wide",
)

st.title("AI Agent Test Case Generator")
st.caption("C2 Assessment — scaffold UI; agent workflow not yet connected.")

st.info(
    "Upload requirements or select sample files, then generate test cases. "
    "Implementation will wire ``TestCaseGeneratorOrchestrator`` and tools."
)

st.sidebar.header("Settings")
st.sidebar.text_input("OpenAI Model", value="gpt-4o-mini", disabled=True)

if st.button("Generate test cases (placeholder)"):
    st.warning("Orchestration not implemented in this scaffold.")
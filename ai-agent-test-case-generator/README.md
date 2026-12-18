# AI Agent Test Case Generator

C2 assessment project: an AI agent that ingests requirements (user stories), generates structured test cases, validates quality, analyzes coverage, and exports deliverables. This repository snapshot is a **scaffold only**—module boundaries and types are in place; LangGraph workflows and LLM calls are planned for later phases.

**Application under test (reference):** [Practice Software Testing — Toolshop v5.0](https://practicesoftwaretesting.com)

## Tech stack

| Layer | Technology |
|-------|------------|
| Agent orchestration | LangGraph (planned) |
| LLM | LangChain OpenAI / OpenAI API |
| Data models | Pydantic v2, pydantic-settings |
| UI | Streamlit |
| Export | pandas, openpyxl |
| Tests | pytest |
| Config | python-dotenv, `.env` |

## Eight components (module map)

| # | Component | Location | Responsibility |
|---|-----------|----------|----------------|
| 1 | **Requirement Analyzer** | `tools/requirement_analyzer.py` | Parse `.md`/`.txt` user stories; extract IDs, acceptance criteria, tags |
| 2 | **Scenario Generator** | `tools/scenario_generator.py` | LLM-driven test cases (functional, UI, API, negative, boundary) with traceability |
| 3 | **Test Case Validator** | `tools/validator.py` | Structural and quality checks; optional LLM review |
| 4 | **Coverage Analyzer** | `tools/coverage_analyzer.py` | Map tests to requirements; report gaps |
| 5 | **Exporter** | `tools/exporter.py` | Write CSV/Excel/Markdown under `output/` |
| 6 | **Agent workflow** | `agent/graph.py`, `agent/state.py`, `agent/orchestrator.py` | LangGraph nodes, shared state, end-to-end `run()` API |
| 7 | **Domain models** | `models/` | `Requirement`, `TestCase`, `AgentState` Pydantic contracts |
| 8 | **Streamlit UI** | `ui/app.py` | Upload requirements, configure model, trigger generation, download exports |

Supporting packages:

- `config/settings.py` — environment-based configuration (`OPENAI_API_KEY`, paths, logging).
- `sample_requirements/` — example user stories for local dry runs.
- `main.py` — CLI placeholder; interactive use via Streamlit.

## Project layout

```
ai-agent-test-case-generator/
├── agent/                 # Orchestration & LangGraph (stubs)
├── tools/                 # Analyzer, generator, validator, coverage, export
├── models/                # Pydantic models
├── ui/                    # Streamlit app
├── config/                # Settings
├── tests/unit/            # Unit tests
├── tests/integration/     # Integration tests
├── sample_requirements/   # Sample input files
├── output/                # Generated artifacts (.gitignored except .gitkeep)
├── requirements.txt
├── main.py
└── README.md
```

## Setup

1. **Create a virtual environment** (from this directory):

   ```bash
   cd ai-agent-test-case-generator
   python3 -m venv .venv
   source .venv/bin/activate   # Windows: .venv\Scripts\activate
   ```

2. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment:**

   ```bash
   cp .env.example .env
   # Edit .env and set OPENAI_API_KEY when implementing LLM features
   ```

4. **Run tests:**

   ```bash
   pytest
   ```

5. **Start the UI (scaffold):**

   ```bash
   streamlit run ui/app.py
   ```

   Or print the CLI hint:

   ```bash
   python main.py
   ```

## Next implementation phases

1. **Requirement Analyzer** — Markdown/text parsing + LLM extraction to `RequirementBatch`.
2. **LangGraph workflow** — Nodes: analyze → generate → validate → (retry?) → coverage → export; compile in `agent/graph.py`.
3. **Scenario Generator** — Prompt templates aligned with Toolshop features; populate `TestCase` lists.
4. **Validator & Coverage** — Enforce traceability; drive regeneration for uncovered requirements.
5. **Exporter** — Excel/CSV columns consistent with assessment functional/API test case sheets.
6. **Streamlit** — File upload, progress, preview table, download links from `output/`.
7. **Integration tests** — Mock LLM responses; golden-file checks on sample requirements.

## License / assessment

Part of the TTN QA Ratna C2 assessment repository. Do not commit secrets or generated files under `output/` (except `.gitkeep`).
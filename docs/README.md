# RECONX Documentation

This directory documents the local RECONX distribution and its supported
operating workflow.

## Application screenshots

The images below were captured from the running Docker deployment on
2026-12-09 using demo/local records already stored in PostgreSQL. Mock mode was
not enabled, and dynamic values were redacted before publication. See the
[screenshot manifest](images/runtime/SCREENSHOT_MANIFEST.md) for commit,
viewport, data source, and redaction details.

| Login | Dashboard |
| :---: | :---: |
| ![Login](images/runtime/login.png) | ![Dashboard](images/runtime/dashboard.png) |

| Agent chat | Exploration graph |
| :---: | :---: |
| ![Agent chat](images/runtime/agent-chat.png) | ![Exploration graph](images/runtime/exploration-graph.png) |

| Findings | LLM profiles |
| :---: | :---: |
| ![Findings](images/runtime/findings.png) | ![LLM profiles](images/runtime/llm-profiles.png) |

See the full [interface gallery](../README.md#interface), including task
execution, findings, system configuration, dark mode, and mobile views.

## Guides

- [Architecture](ARCHITECTURE.md): components, data flow, persistence, and LLM
  routing.
- [Operations](OPERATIONS.md): build, start, health checks, backups, logs, and
  troubleshooting.
- [Security](SECURITY.md): trust boundaries, secret handling, supply-chain
  controls, and residual risk.
- [Development](DEVELOPMENT.md): repository layout, build/test loop, and
  compatibility identifiers.
- [Security and build report](../SECURITY_BUILD_REPORT.md): current audit,
  image, runtime, and verification evidence.

Documentation conventions:

- Examples target PowerShell on Windows unless a section says otherwise.
- `D:\RECONX` is the project root used by the local deployment.
- Do not place real credentials in documentation, examples, screenshots, or
  committed configuration.
- Keep compatibility notes explicit when an internal name retains a legacy
  identifier.

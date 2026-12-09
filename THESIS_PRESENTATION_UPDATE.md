# RECONX Thesis Presentation Update

## Capture and runtime

- Capture date: `2026-12-09`
- Application URL: `http://127.0.0.1:18787` (loopback only)
- Repository commit checked at capture: `03c32e7c62f92c0959c100b24ec2d671c25f6f90`
- Runtime health version: `52537d8-dirty`
- Docker Compose project: `reconx`
- Health check: HTTP `200`
- Screenshot source: running Docker application and its PostgreSQL data
- Frontend mode: live backend data; `NEXT_PUBLIC_MOCK` was not enabled
- Browser automation errors: `0`

The checked-out repository and the running image do not report the same
version string. The runtime image was already deployed and healthy, so it was
not rebuilt solely to align the version label.

## Screenshot updates

All 37 public images are in `docs/images/runtime`. Dynamic values were replaced
with opaque blocks, blurred, or hidden by a privacy curtain. Raw sensitive
screenshots remain outside the repository. The complete filename, screen,
date, viewport, source commit, data type, and redaction record is in
`docs/images/runtime/SCREENSHOT_MANIFEST.md`.

- Authentication and dashboard: `login`, `mobile-login`, `dashboard`,
  `dashboard-1440`, `dashboard-dark`, `mobile-dashboard`.
- Tasks and agents: `tasks`, `task-overview`, `task-sessions`, `agent-chat`,
  `agent-workspace`, `planner-worker-activity`, `exploration-graph`.
- Assets and execution records: `assets`, `asset-sync`, `workspace`,
  `traffic`, `tool-runs`, `llm-records`.
- Findings and reports: `findings`, `finding-detail`, `evidence`, `reports`,
  `mobile-findings`.
- Integrations: `agents`, `mcp`, `skills`, `tools`, `llm-profiles`,
  `mobile-llm-profiles`.
- Safety and operations: `intercept-rules`, `asset-interception`,
  `human-approval`, `approval-records`, `notifications`, `logs`, `settings`.

The README gallery and documentation index now reference this runtime set
instead of the old mock or legacy screenshots.

## Thesis deck

- Source deck preserved: original university myH27 PowerPoint remains
  unchanged outside the repository.
- Final editable deck: `RECONX_BaoCao_BaoVe_KhoaLuan_FINAL.pptx`.
- Final rendered deck: `RECONX_BaoCao_BaoVe_KhoaLuan_FINAL.pdf`.
- Total slides: 23, comprising 19 main presentation slides and 4 backup slides.
- Template: VHU/myH27 background, university logo, program logo, footer, 16:9
  size, presenter details, and the original thank-you slide were retained.
- Font: the deck continues to use the template's `HungHau` font.

### Slides changed

1. Cover: retained template; corrected the official class code from the PDF to
   `INT58702`.
2. Problem statement: replaced the SmartArt list with a problem, limitation,
   and RECONX response sequence.
3. Objectives and scope: separated implemented scope from unverified benchmark
   claims.
4. Technology: Go, Next.js static export/Go embed, PostgreSQL, Docker, MCP,
   tools, and LLM profiles.
5. RECONX overview: replaced the legacy screenshot with the current runtime
   Dashboard.
6. System architecture: rebuilt the architecture diagram from the current
   source and Compose topology.
7. Planner/Worker architecture: clarified that Planner creates new direction,
   Worker executes one claimed intent, and results return to graph/evidence.
8. Workflow: rebuilt the task, planning, interception, execution, recording,
   reporting, and terminal-state flow.
9. Data design: replaced the previous diagram with a verified logical model
   based on `db/schema.sql`; it is not presented as the complete physical
   schema.
10. Safety controls: updated interception and approval screenshots and stated
   the human operator's remaining responsibility.
11. Deployment: documented the local Compose topology, embedded UI, persistent
    volumes, host binds, and loopback publishing.
12. Task management: updated the task workspace screenshot and operational
    fields shown by the current UI.
13. Agent/tool integration: updated Planner/Worker sessions, MCP, and LLM
    profile evidence.
14. Evidence and reports: updated finding/report evidence and disclosed that
    the current database has no finding-bound traffic snapshot.
15. Results: replaced the old QA-oriented PASS/FAIL slide with five operational
    KPIs, a current Dashboard, and three evidence-based observations.
16. Evaluation: presents category, observed result, and source of evidence,
    without claiming Precision, Recall, F1, time reduction, or superiority.
17. Live demo: added the requested transition slide with a stored-data demo
    sequence, current mobile screenshot, and GitHub QR code.
18. Conclusion: covers achieved results, limitations, and future work without
    claiming ownership of the entire upstream source tree.
19. Thank-you slide: preserved unchanged.
20. Backup architecture table.
21. Backup technical verification, with legacy test results identified by
    source and kept off the main results slide.
22. Backup independent benchmark design.
23. Backup sources, license, attribution, and residual limitations.

## Experimental data source

The deck uses a read-only aggregate snapshot from the existing PostgreSQL
database on `2026-12-09`. Selected values are:

| Indicator | Current value |
| --- | ---: |
| Tasks | 3 |
| Completed tasks | 1 |
| Assets | 237 |
| Findings | 39 |
| Agent/conversation sessions | 58 |
| LLM profiles | 4 |
| MCP servers | 2 |
| Graph nodes | 712 |
| Graph edges | 1,033 |
| Tool-usage records | 5,321 |
| LLM-usage records | 23,218 |
| Traffic evidence snapshots | 0 |

These are descriptive counts from demo/local records already stored in
PostgreSQL. They are not an independent vulnerability-detection benchmark.
The technical checks on slide 21 come from `SECURITY_BUILD_REPORT.md`; that
report does not record a separate execution date for each test. Runtime health
and Docker checks were performed on `2026-12-09`.

## Database preservation

The task performed no Docker recreation, database migration, reset, seed,
scanner run, agent run, model change, or MCP change. Verification confirmed:

- The existing PostgreSQL container remained in place.
- Persistent volume names remained `reconx_pgdata` and `reconx_jwtkeys`.
- Bind mounts remained `D:\RECONX\data:/app/data` and
  `D:\RECONX\skills:/app/skills`.
- Existing user, task, asset, finding, conversation, tool, LLM, and MCP data
  were counted through read-only queries.
- Existing environment and JWT material were not overwritten, exposed, or
  rotated.
- Existing backup location:
  `D:\RECONX_BACKUPS\reconx-logo-only-20261205-225648`.

## Differences from the submitted thesis PDF

- The submitted PDF uses class code `INT58702`; the original PowerPoint used
  `261INT58702`. The final deck follows the PDF value.
- The main results slide now emphasizes operational evidence and current
  database indicators instead of Frontend-test and HTTP PASS/FAIL metrics.
- Legacy technical QA results moved to backup slide 21.
- A live-demo transition slide and four backup slides were added.
- The deck labels current measurements as demo/local descriptive data.
- The official thesis PDF was not edited.

## Remaining limitations

- The running application image reports a different version string from the
  checked-out repository commit, so exact source-to-image provenance is not
  established by this document.
- No independent ground-truth benchmark exists for detection accuracy,
  false-positive rate, time savings, or comparison with another scanner.
- The current database contains zero traffic evidence snapshots and zero
  finding-to-traffic bindings.
- Public screenshots intentionally redact dynamic assessment content, so they
  demonstrate interface presence and workflow state rather than raw evidence
  values.
- Backend, agent runtime, authentication flow, REST contracts, database schema,
  LLM routing, and MCP configuration were not changed.

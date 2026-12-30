# OMP–Funes Bridge Specification

Status: maintained-fork/source cutover verified in an isolated synthetic sandbox; current evidence is separate from the historical OMP acceptance below.
Date: 2026-09-10; historical implementation verification: 2026-09-07.

This specification records decisions from the design interview and the subsequently requested implementation. `DESIGN.md` remains unchanged as the original research proposal and evidence baseline; its prior probe results are not renewed verification. Implementation and synthetic verification do not authorize indexing real history, modifying the running OMP installation, remote binding, or uploading data. Live enrollment still requires separate approval.

## Outcome

Normal OMP work becomes durable personal memory without manual export or indexing. A fresh session must retrieve and cite relevant prior decisions without an explicit request to search memory. Indexing and MCP tool discovery alone are insufficient.

Install narrowly scoped, bridge-owned guidance directing OMP to consult Funes when prior decisions are relevant, cite retrieved evidence, and check current code before treating historical statements as current truth. Do not require a lookup on every turn or every session. Verify spontaneous recall in representative scenarios; do not claim guaranteed model tool selection on every turn.

## Scope and enrollment

- Use one local personal memory shared by enrolled sources. Prefer relevant current-project history without preventing useful cross-project recall. Project filters are not access control.
- Eventual setup approval enrolls the default OMP session root and starts bounded backfill of its entire existing history. New projects and sessions under that root are included automatically.
- Custom roots require explicit enrollment. Resolve the actual default root and profile/override behavior through research rather than assuming a hardcoded path. Never silently expand enrollment to additional roots.
- Sharing, Hub binding, publishing, and uploads are outside this specification. No uploads occur in local mode.
- Acceptance targets this machine and recorded, pinned OMP/Funes versions. Repeatable installation and removal are required; public packaging, broad version support, and upstream acceptance are not completion requirements.

## Remembered content and meaning

Index user and assistant message text only. Exclude tool calls/results, private thinking records, and binary payloads. Include persisted child-session messages belonging to enrolled sources, even when children do not load lifecycle extensions. Establish the supported representation of message text and any externalized message content through probes.

Preserve archived branches, including abandoned investigations, rather than restricting memory to an active lineage. Retain source provenance and branch/parent-child context where supported. Required historical context must not be silently discarded. Transcript parsing lives in the maintained `audiodude/funes` fork, not the bridge; the consumer checks out a pinned committed revision without applying patches.

Recall must distinguish historical decisions from current recommendations and disclose when supersession cannot be established. Do not treat speculative, rejected, or superseded statements as current advice merely because they are retrievable.

A citation establishes what a user or assistant reported. It does not independently verify omitted command output, test results, file contents, or tool errors. This limitation also applies to child sessions. Inspect current state when verification matters.

Measure repeated recall/reindex cycles before adding content exclusions for recursion. Do not discard useful message history through speculative deduplication rules.

## Freshness and scheduling

- Target searchable completed messages within three minutes under normal load while OMP is running. The recorded synthetic workloads meet this target; measured conditions and limits are below.
- Prioritize newly completed work over archive backfill so the same target applies during initial import. Backfill must yield between bounded units of work; verified targeting and writer behavior are recorded below.
- Interactive OMP takes priority under contention. Keep lifecycle handlers nonblocking and background concurrency bounded. Slow or pause indexing when it would impair interactive use, exposing the resulting lag.
- Measure cold setup, archive import, and warm updates separately before selecting numerical CPU/RAM limits or finalizing the normal-load benchmark. Do not claim performance acceptance until those conditions are explicit and measured.
- Coalesce refresh requests and retain the obligation to run another pass when changes arrive during indexing. Do not lose the final update.
- Coordinate writes by destination memory across OMP processes. Inspect Funes locking before introducing bridge-side serialization or durable scheduling machinery.
- No work is required after every OMP instance closes. On reopening, automatically catch up from persisted transcript state and expose incomplete coverage until searchable. Shutdown hooks are not the durability mechanism.
- Newly indexed messages must become visible through an already-running native MCP connection without manual restart. Process exit success alone does not establish coverage or reader freshness.

## Status and failure behavior

Use an existing OMP status surface, not a new dashboard. Distinguish never indexed, backfilling/catching up, current, stale, and failed. Report operation, source scope, exit status when applicable, and last successful refresh without exposing transcript content.

Notify once on transition into failure, retain visible failure state, and use bounded automatic retries without repeated alerts. OMP remains usable. Implemented retry timing and status APIs are documented below.

During incomplete backfill, lag, or failure, recall must not imply that missing results prove no prior decision exists. A successful refresh must not conceal unsupported or incomplete source coverage.

Local indexing may continue when TruffleHog is unavailable or scanning fails. Clearly expose the actual unscanned state; never describe it as sanitized. This does not restrict the accepted use of trusted cloud model providers or authorize any publishing.

## Ownership and installation

Preferred architecture: indexing-only OMP extension plus OMP's native MCP client, subject to the research gates below.

- OMP owns transcript persistence and MCP transport/tool registration.
- The bridge owns enrolled source/memory resolution, bounded refresh scheduling, status, and narrowly scoped recall guidance.
- Funes owns parsing, chunk identity, incremental progress, embeddings, storage, and retrieval.

An alternative scheduling mechanism is justified only if probes show the extension cannot satisfy coverage or recovery requirements. Do not add an independent always-running service by default.

Indexing and retrieval must use the same explicit memory location. Preserve original transcripts and existing OMP configuration. Installation must be repeatable and modify only bridge-owned integration entries and guidance. Removal must remove only that wiring, leaving transcripts and derived memory intact. Forgetting indexed data is separate from uninstalling automation. Do not disable or replace existing memory backends as a side effect.

## Research gates

Use isolated configuration and synthetic OMP-owned transcripts for initial probes. Record executable versions, relevant upstream commit IDs, commands, and results. Keep observed behavior separate from proposed behavior.

Before implementation planning is considered ready, establish:

1. Actual recall and source drill-down through OMP native MCP, including omitted optional parameters and live-reader visibility after external index updates.
2. Lifecycle events that observe durably readable completed messages without fixed sleeps, including aborted turns and compaction boundaries.
3. Supported file/directory targeting, unchanged-input idempotence, stable identity, partial trailing writes, and appends during indexing.
4. Concurrent writer/read behavior, contention errors, interrupted writes, and the minimum necessary coordination mechanism.
5. A supported/excluded record matrix enforcing message-only indexing, with archived branch context and persisted child-session provenance. Identify necessary Funes changes rather than silently weakening coverage.
6. Default-root resolution, explicit custom-root enrollment, profile boundaries, and discovery of children that lack hooks.
7. Automatic catch-up after interruption and closure, including a final update arriving during an active refresh.
8. Representative unprompted recall scenarios using bridge-owned guidance, with cited history and no unsupported claim that reported evidence is independently verified.
9. Measured warm-update latency and resource cost on explicit small and representative large workloads, including new work during backfill. Define normal load and quantitative overhead acceptance before declaring the three-minute target met.
10. Recall/reindex recursion behavior, actual scanner state reporting, existing-memory coexistence, and repeatable setup/removal behavior.

Warm-reader and persistence failures block onboarding/packaging work until resolved. Remaining technical facts are not approval to weaken the product contract.

## Acceptance scenarios

1. Approved setup automatically backfills the default-root archive while prioritizing completed new messages. Custom roots remain untouched unless enrolled.
2. Completed user/assistant messages become searchable within three minutes under the defined normal-load benchmark, including during backfill. Interactive work stays usable; contention-related lag is visible.
3. A fresh OMP session spontaneously retrieves and cites a relevant prior decision through native MCP. An already-running reader retrieves newly indexed content without manual restart.
4. Archived branch and persisted child messages retain the supported historical context. Recall does not present known abandoned or superseded decisions as current recommendations; unknown supersession is disclosed. Tool results and thinking are excluded.
5. Interruptions, overlapping OMP sessions, repeated events, and arrivals during indexing converge without index corruption or lost final work. Closing all OMP instances and reopening triggers automatic catch-up.
6. Failure produces a persistent status and one transition notification, with bounded retries and no transcript dump. Incomplete coverage and unscanned memory are not presented as current or sanitized.
7. Repeatable installation preserves unrelated configuration and memory systems. Removal preserves original history and derived memory. Local operation performs no uploads.

## Provenance

The original specification was AI-assisted and prepared from the user's design-interview decisions without new compatibility probes. The subsequent requested implementation and verification are documented below and were also AI-assisted.

## Implementation and operation

The implementation is in `src/`. It uses an indexing-only OMP extension and native
stdio MCP, not a daemon or a second memory engine. The maintained
[`audiodude/funes`](https://github.com/audiodude/funes) fork owns the OMP parser,
provenance support, and independent local source protocol.
`DESIGN.md` remains the original proposal, not an installation guide.

AI disclosure: the maintained-fork consumer integration and operational
documentation were implemented with OpenAI Codex assistance. Historical
verification records below are not evidence for this new cutover.

### Pinned build

- OMP `19.9.0`, upstream commit `b07ddb6ca5` (stable release tag `v19.9.0`),
  installed as the stock upstream release binary; the custom OMP fork is no
  longer installed.
- Funes is pinned by the full committed SHA in `src/config.ts` (`FUNES_REVISION`).
  The maintained source is `https://github.com/audiodude/funes.git`; revision
  `bfe3b496fc56cea2c4385c5a29f2863edfdc9109` is the required build revision.
  Build it using the commands below or `bun run build:funes`.
  Build and installer require machine capabilities reporting that exact SHA,
  protocol 1, `actomasto-v1` identity, all three harness schemas, and all
  local-only/metadata-only/revision/snapshot guarantees. Stock or stale builds fail.
  The installer records the executable SHA-256; replacement of that executable
  stops indexing until an explicit reinstall.
- Build toolchain: Bun `1.4.5` (the system Bun), LLD, Linux x86-64.

The December 30 stable 19.9.0 refresh follows the user's own `omp update` to
the stock v19.9.0 release binary (sha256 matches the release asset digest).
OMP 19.9.0 adds no persisted entry or content block types, but the strict Funes
source reader rejected transcripts carrying three new fields: `redefined` tool
definitions in `requestControls.tools` and `responsesToolControls`, and
`fileSize` in video metadata. Funes `bfe3b496` accepts them as metadata, merges 9
upstream commits (`fbec04b0`) and refreshes its lock. On one 1,517-source
snapshot every outcome is unchanged; no stored session carries the new fields
yet. Bridge dependencies match 19.9.0. Bridge tests (4), 8 root-resolution
cases, backfill/warm/reopen (12 sessions: 4.4 s, 9.9 s, 0.3 s),
existing-index startup, searchable reopen/running (0.9 s, 5.7 s), native MCP
live reader, completed/aborted durable-turn lifecycle, faults, retries and all
9 installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
Funes passed all 498 tests; Actomasto passed 434 with anyio 4.17.0.

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,552 sources). A live bridge run
reached `current`, the new Funes recalled this session, and a fresh 19.9.0 OMP
session started the new Funes MCP server. No Hugging Face release artifacts
were deployed and no memory was published. Evidence:
`verification/stable1990.json`. Assisted by Claude.

The December 24 stable 19.8.14 refresh follows the user's own `omp update` to
the stock v19.8.14 release binary (sha256 matches the release asset digest).
OMP 19.8.14 adds no persisted entry, custom message or content block types, but
the strict Funes source reader rejected transcripts carrying three new fields
(`restoredMarkup`, `errorRequiresCompaction` and sampling `doses`) and two that
19.8.9 already wrote (`noop` tool results and subagent `parentEffortCeiling`;
the 19.8.9 entry below calls the latter merely not indexed). Funes `82692b90`
accepts all five as metadata, with a 12-package lock refresh; upstream has no
newer commits. On one 1,508-source snapshot four rejected transcripts now read
as complete and every other outcome is unchanged. Bridge dependencies match
19.8.14. Bridge tests (4), 8 root-resolution cases, backfill/warm/reopen (12
sessions: 4.5 s, 12.0 s, 0.9 s under concurrent Funes test load),
existing-index startup, searchable reopen/running, native MCP live reader,
completed/aborted durable-turn lifecycle, faults, retries and all 9 installer
safeguards passed against the stock binary with `DO_NOT_TRACK=1`. The running
probe took 136 s while indexing paused for compile load, and 5.6 s on a quiet
host. OMP now asks before enabling text tool calls, so lifecycle probe drivers
must answer that dialog with "Keep off". Funes passed all 494 tests; Actomasto
passed 434 with an unchanged lock.

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,543 sources). A live bridge run
reached `current`, the new Funes recalled this session, and a fresh 19.8.14 OMP
session started the new Funes MCP server. No Hugging Face release artifacts
were deployed and no memory was published. Evidence:
`verification/stable19814.json`. Assisted by Claude.

The December 22 stable 19.8.9 refresh follows the user's own `omp update` to
the stock v19.8.9 release binary (sha256 matches the release asset digest).
Funes `222729b5` is the 19.8.2 build with a lock refresh (11 semver bumps,
including rmcp 3.17.0 and tokio 1.55.0); upstream has no newer commits. OMP
19.8.9 adds no persisted entry, custom message or content block types since
19.8.2; its new thinking `titles`, tool-result `compactedAt` and subagent
`parentEffortCeiling` fields are not indexed. Concurrent sessions now share
stdio MCP server processes by default; the native live-reader probe passed
unchanged. Bridge dependencies match 19.8.9 and the extension API changes only
comments. On one 1,498-source snapshot both Funes builds report identical
outcomes, and a finished 19.8.9 transcript reads as complete. Bridge tests
(4), 8 root-resolution cases, backfill/warm/reopen (12 sessions: backfill
33.9 s, the slow mode of the known bimodal backfill; warm update 9.9 s; reopen
0.3 s, under concurrent Funes test load), existing-index startup, searchable
reopen/running, native MCP live reader, completed/aborted durable-turn
lifecycle, faults, retries and all 9 installer safeguards passed against the
stock binary with `DO_NOT_TRACK=1`. Funes passed all 493 tests; Actomasto
passed 434 tests (lock: pygments 2.21.1).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,535 sources). A live bridge run
reached `current` and indexed this 19.8.9 session with a complete receipt, the
new Funes recalled it, and a fresh 19.8.9 OMP session started the new Funes
MCP server (now under OMP's shared worker daemon). No Hugging Face release
artifacts were deployed and no memory was published. Evidence:
`verification/stable1989.json`. Assisted by Claude.

The December 18 stable 19.8.2 refresh follows the user's own `omp update` to
the stock v19.8.2 release binary (sha256 matches the release asset digest).
Funes `cbedec6b` is the 19.8.1 build with a lock refresh (cc 1.15.0); upstream
has no newer commits. OMP 19.8.2 adds one persisted shape: a `/btw` request
passed to the main agent is now a `custom_message` entry (`btw-inject`,
attributed to the user) rather than a user message. Funes reads it as complete
and, indexing only user and assistant text, skips it like `collab-prompt`.
Bridge dependencies match 19.8.2; the extension API changes only a comment,
and `funes_bridge` stays below the new 12-tool MCP namespacing threshold. On
one 1,478-source snapshot both Funes builds report identical outcomes; on a
copy of the live memory the new build indexed a transcript carrying a
`btw-inject` entry and both builds recalled the same hits. Bridge tests (4), 8
root-resolution cases, backfill/warm/reopen (12 sessions: backfill 33.9 s, the
slow mode of the known bimodal backfill; warm update 9.5 s; reopen 0.7 s under
concurrent compile load, repeated at low load as 33.3 s, 9.8 s and 0.3 s),
existing-index startup, searchable reopen/running, native MCP live reader,
completed/aborted durable-turn lifecycle, faults, retries and all 9 installer
safeguards passed against the stock binary with `DO_NOT_TRACK=1`. Funes passed
all 493 tests; Actomasto passed 434 tests with an unchanged lock.

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,514 sources). A live bridge run
reached `current` and indexed this 19.8.2 session with a complete receipt, the
new Funes recalled it, and a fresh 19.8.2 OMP session started the new Funes
MCP server. No Hugging Face release artifacts were deployed and no memory was
published. Evidence: `verification/stable1982.json`. Assisted by Claude.

The December 17 stable 19.8.1 refresh follows the user's own `omp update` to
the stock v19.8.1 release binary (sha256 matches the release asset digest). An
earlier 19.7.1 update stopped after pushing Funes `update-stable1971` (the
upstream `cuda` backend merge, which the user approved); the user then raised
the live bridge's `OMP_VERSION` to 19.7.1 by hand. This refresh builds on that
Funes branch, refreshes its lock (5 entries) and supersedes the rest. Bridge
dependencies match 19.8.1; the extension API is unchanged and `pi-utils` dirs
only adds `getModelCatalogCachePath`. OMP 19.8.0 and 19.8.1 persist no new
entry or message shapes (their session changes cover the omp pass `stencil`
provider, its service tiers, the delta tunnel and a cached model catalog), so
Funes needs no reader change. On one 1,472-source snapshot both Funes builds
report identical outcomes; on a copy of the live memory the new build indexed
and recalled a real 19.8.1 transcript, and the previous build recalled the same
hits. Bridge tests (4), 8 root-resolution cases, backfill/warm/reopen (12
sessions: backfill 33.2 s, the slow mode of the known bimodal backfill, repeated
at 33.3 s and 3.0 s without the mid-index append; warm update 9.8 s, reopen
0.3 s), existing-index startup, searchable reopen/running, native MCP live
reader, completed/aborted durable-turn lifecycle, faults, retries and all 9
installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
Funes passed all 493 tests; Actomasto passed 434 tests with an unchanged lock.

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,508 sources). The new Funes
answered a live recall; a live bridge run caught up the 8 sources the
hand-pinned 19.7.1 extension had refused under 19.8.1, reached `current` and
indexed this 19.8.1 session with a complete receipt, and a fresh 19.8.1 OMP
session started the new Funes MCP server. No Hugging Face release artifacts
were deployed and no memory was published. Evidence:
`verification/stable1981.json`. Assisted by Claude.

The December 15 stable 19.7.0 refresh follows the user's own `omp update` to
the stock v19.7.0 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.7.0; the extension API changes are additive and
`pi-utils` dirs only changes how `VERSION` is read. OMP 19.7.0 journals the
session's model preset as a `model_preset` entry and records OpenAI Responses
tool declarations as `responsesToolControls` on assistant replies; the
previous Funes build rejected both (local source `unknown_content_schema`,
semantic reader incomplete). Funes now accepts both, shape-checked and never
exposed, also tolerates `sampling_change` in the semantic reader and
`service_tier_change` in the local source, merges three CI-only upstream
commits and refreshes its lock (18 entries). On one 1,456-source snapshot
both Funes builds report identical outcomes; on a copy of the live memory the
new build indexed and recalled a 19.7.0 transcript with both shapes, and the
previous build still read the result. Bridge tests (4), 8 root-resolution
cases, backfill/warm/reopen (12 sessions: backfill 3.6 s, warm update 9.8 s,
reopen 0.4 s), existing-index startup, searchable reopen/running, native MCP
live reader, completed/aborted durable-turn lifecycle, faults, retries and all
9 installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
Funes passed all 489 tests; Actomasto passed 434 tests (PyYAML 6.0.5,
urllib3 2.8.1).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,490 sources). The new Funes
answered a live recall; a live bridge run caught up to `current` and indexed
this 19.7.0 session with a complete receipt, and a fresh 19.7.0 OMP session
made the worker daemon start the new Funes MCP server. No Hugging Face
release artifacts were deployed and no memory was published. Evidence:
`verification/stable1970.json`. Assisted by Claude.

The December 13 stable 19.6.0 refresh follows the user's own `omp update` to
the stock v19.6.0 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.6.0; the extension API only gains a `precise`
session mode and `audio` model input, and `pi-utils` dirs is unchanged.
OMP 19.6.0 lets user content carry `audio` blocks and client-backed `video`
references, and compaction entries gain an `idle` cause; the previous Funes
build rejected a real 19.6.0 transcript with audio and video as
`unknown_content_schema`. Funes now accepts both block types on user content
only, shape-checked and never exposed, and refreshes its lock (7 entries);
upstream had no new commits. On one 1,446-source snapshot both Funes builds
report identical outcomes; on a copy of the live memory the new build
recalled and appended 19.6.0 transcripts, and the previous build still read
the result. Bridge tests (4), 8 root-resolution cases, backfill/warm/reopen
(12 sessions: backfill 3.3 s, warm update 9.8 s, reopen 0.3 s),
existing-index startup, searchable reopen/running, native MCP live reader,
completed/aborted durable-turn lifecycle, faults, retries and all 9 installer
safeguards passed against the stock binary with `DO_NOT_TRACK=1`. Funes
passed all 484 tests; Actomasto passed 434 tests (no lock changes).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,480 sources). The new Funes
answered a live recall; a live bridge run caught up to `current` (1,328
sessions) and indexed this 19.6.0 session with a complete receipt, and a fresh
19.6.0 OMP session made the worker daemon start the new Funes MCP server. No
Hugging Face release artifacts were deployed and no memory was published.
Evidence: `verification/stable1960.json`. Assisted by Claude.

The December 11 stable 19.5.1 refresh follows the user's own `omp update` to
the stock v19.5.1 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.5.1; the extension API only gains an optional
`approval` flag and `pi-utils` dirs drops `getSessionOwnersDir`, neither of
which the bridge uses. OMP 19.5.1 persists a child `session_init` `context`
(the spawning call's shared context), tool-result `collapsedStub` and, with
refusal dumps enabled, assistant `refusalTimeline`; the previous Funes build
rejected a real 19.5.1 subagent transcript as `unknown_content_schema`. Funes
now accepts each field on its own role with its shape checked and exposes
none. Funes also merges 9 upstream commits (lance 15.0.0, pinned text-index
stop words, whose first write rebuilds an existing memory's text index, and
recall across every vector index partition) and refreshes its lock. On one
1,432-source snapshot both Funes builds report identical outcomes; on a copy
of the live memory the new build recalled, appended and compacted, and the
previous build still read the result. Bridge tests (4), 8 root-resolution
cases, backfill/warm/reopen (12 sessions: backfill 4.0 s, warm update 9.8 s,
reopen 0.4 s), existing-index startup, searchable reopen/running, native MCP
live reader, completed/aborted durable-turn lifecycle, faults, retries and all
9 installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
The benchmark's peak Funes RSS (about 1 GB, sampled across all Funes
processes) matches a recall's peak, which is the same under the previous
build; the indexer peak stays near 260 MB. Funes passed all 481 tests; Actomasto
passed 434 tests (`idna` 3.21 → 3.22).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,465 sources). The new Funes
answered a live recall; a fresh 19.5.1 OMP session made the worker daemon
start the new Funes MCP server, and a live bridge run caught up to `current`
(1,317 sessions). No Hugging Face release artifacts were deployed and no
memory was published. Evidence: `verification/stable1951.json`. Assisted by
Claude.

The December 10 stable 19.4.11 refresh follows the user's own `omp update` to
the stock v19.4.11 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.4.11; the 19.4.8→19.4.11 extension and
`pi-utils` dirs changes are additive and do not touch the bridge's imports.
OMP 19.4.11 persists new child `session_init` fields (`mcpServers`,
`cacheRetention`), assistant diagnostics (`errorInternal`, `providerRetries`,
`longestSilenceMs`) and tool-result `collapsedAt`, all of which Funes rejected
as `unknown_content_schema`; Funes now accepts each on its own role with its
shape checked and exposes none. Funes also merges 17 upstream commits (ATIF
export, nullable `model`/`is_error`/`tool_use_id`/`cwd` chunk columns that
evolve an existing dataset on append) and refreshes 30 lock entries. On one
1,422-source snapshot both Funes builds report identical outcomes; on a copy of
the live memory the new build recalled, appended and compacted, and the
previous build still read the result. Bridge tests (4), 8 root-resolution
cases, backfill/warm/reopen (12 sessions: backfill 3.2 s, warm update 9.8 s,
reopen 0.3 s), existing-index startup, searchable reopen/running, native MCP
live reader, completed/aborted durable-turn lifecycle, faults, retries and all
9 installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
Funes passed all 470 tests; Actomasto passed 434 tests (no lock changes).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,459 sources). The new Funes
answered a live recall; a fresh 19.4.11 OMP session made the worker daemon
start the new Funes MCP server, and a live bridge run caught up to `current`
(1,313 sessions). No Hugging Face release artifacts were deployed and no
memory was published. Evidence: `verification/stable19411.json`. Assisted by
Claude.

The December 7 stable 19.4.8 refresh follows the user's own `omp update` to
the stock v19.4.8 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.4.8; the 19.4.4→19.4.8 extension and `pi-utils`
dirs changes are additive and do not touch the bridge's imports. OMP 19.4.8
records three child `session_init` fields Funes rejected as
`unknown_content_schema` (`skills`, `hiddenSkills`, `taskEffortCeiling`);
Funes now accepts each with its shape checked and exposes none, and refreshes
11 lock entries (upstream has no new commits). The new header fields
`forkTrigger`, `forkedAt` and `branchOf` were already tolerated. On one
1,414-source snapshot both Funes builds report identical outcomes; no
transcript in it carries the new child fields yet. Bridge tests (4), 8
root-resolution cases, backfill/warm/reopen (12 sessions: backfill 3.6 s, warm
update 9.8 s, reopen 0.3 s), existing-index startup, searchable reopen/running,
native MCP live reader, completed/aborted durable-turn lifecycle, faults,
retries and all 9 installer safeguards passed against the stock binary with
`DO_NOT_TRACK=1`. Funes passed all 454 tests; Actomasto passed 434 tests (no
lock changes).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,449 sources). The new Funes read
the existing 20,397 chunks across 1,305 sessions and answered a live recall; a
fresh 19.4.8 OMP session started the new Funes MCP server in the worker
daemon, and a live bridge run caught up to `current` (20,399 chunks). No
Hugging Face release artifacts were deployed and no memory was published.
Evidence: `verification/stable1948.json`. Assisted by Claude.

The December 4 stable 19.4.4 refresh follows the user's own `omp update` to
the stock v19.4.4 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.4.4; the 19.4.1→19.4.4 extension and `pi-utils`
dirs changes are additive and do not touch the bridge's imports. OMP 19.4.4
persists four fields Funes rejected as `unknown_content_schema` (`richText` on
user messages, `errorModelScoped` on failed assistant replies,
`sampling_change` entries, `memory` on a child `session_init`); Funes now
accepts each on its own carrier and exposes none, merges 11 upstream commits
and refreshes 14 lock entries. On one 1,370-source snapshot the only 19.4.4
transcript moves from `unknown_content_schema` to complete (33 to 32). Bridge
tests (4), 8 root-resolution cases,
backfill/warm/reopen (12 sessions: backfill 3.8 s, warm update 9.8 s, reopen
0.3 s), existing-index startup, searchable reopen/running, native MCP live
reader, completed/aborted durable-turn lifecycle, faults, retries and all 9
installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
Funes passed all 454 tests; Actomasto passed 434 tests (`idna` 3.20 → 3.21).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,405 sources). The new Funes read
the existing 20,159 chunks across 1,267 sessions and answered a live recall; a
fresh 19.4.4 OMP session started the new Funes MCP server in the worker
daemon, and a live bridge run caught up to `current` (20,161 chunks). No
Hugging Face release artifacts were deployed and no memory was published.
Evidence: `verification/stable1944.json`. Assisted by Claude.

The December 2 stable 19.4.1 refresh follows the user's own `omp update` to
the stock v19.4.1 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.4.1; the 19.4.0→19.4.1 extension, session and
`pi-utils` dirs changes do not touch the bridge's imports. Settled Funes
receipts (incomplete coverage no rerun can complete: truncated final record,
no session header, missing owner) count as current, so the scheduler stops
retrying them every 30 s until the source or a recorded dependency changes;
status still reports their incomplete coverage and `run --once` still exits
nonzero while any remains. Funes builds on that settled-receipt change,
merges 17 upstream commits, refreshes 10 lock entries, and accepts two fields
current OMP transcripts carry (`requestId` on assistant messages,
`parentToolCallId` on a child `session_init`) that it rejected as
`unknown_content_schema`; on one 1,350-source snapshot that count drops from
79 to 31 and complete sources rise from 1,150 to 1,194. Bridge tests (4),
8 root-resolution cases, backfill/warm/reopen (12 sessions: backfill 3.1 s,
warm update 9.9 s, reopen 0.3 s), existing-index startup, searchable
reopen/running, native MCP live reader, completed/aborted durable-turn
lifecycle, faults, retries and all 9 installer safeguards passed against the
stock binary with `DO_NOT_TRACK=1`. Funes passed all 452 tests; Actomasto
passed 434 tests (no lock changes).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,383 sources). The new Funes read
the existing 19,684 chunks across 1,249 sessions and answered a live recall; a
fresh 19.4.1 OMP session started the new Funes MCP server in the worker
daemon, and a live bridge run caught up to `current` (19,706 chunks, 1,252
sessions). No Hugging Face release artifacts were deployed and no memory was
published. Evidence: `verification/stable1941.json`. Assisted by Claude.

The November 30 stable 19.4.0 refresh follows the user's own `omp update` to
the stock v19.4.0 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.4.0. OMP 19.2.0 rejects `--no-tools` combined with
`-e`/`--extension`, so the probe invocations and the documented fixture command
drop `--no-tools`; OMP 19.1.0 moves MCP servers into the omp worker daemon, so
the Funes MCP process is now a child of `omp __omp_worker_daemon` rather than
of the session, while `funes index` runs stay children of the session. Funes
merges 15 upstream commits (native Windows port, idle model release, registry
fixes) while keeping GitHub Releases distribution and index-time redaction,
and refreshes 44 lock entries; on one 1,290-source snapshot both Funes builds
report the same outcomes (31 `unknown_content_schema`). Bridge configuration
tests (3), 8 root-resolution cases, backfill/warm/reopen (12 sessions:
backfill 10.6 s, warm update 10.3 s, reopen 1.8 s), existing-index startup,
searchable reopen/running, native MCP live reader, completed/aborted
durable-turn lifecycle, faults, retries and all 9 installer safeguards passed
against the stock binary with `DO_NOT_TRACK=1`. Funes passed all 446 tests;
Actomasto passed 434 tests (four lock updates).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
chose; one manual source refresh succeeded (1,322 sources). The bridge had
refused 19.4.0 on the version pin; the new Funes read the existing 18,944
chunks across 1,203 sessions, answered a live recall, and a fresh 19.4.0 OMP
session started the new Funes MCP server and resumed indexing. No Hugging Face
release artifacts were deployed and no memory was published. Evidence:
`verification/stable1940.json`. Assisted by Claude.

The November 20 stable 19.0.1 refresh follows the user's own `omp update` to
the stock v19.0.1 release binary (sha256 matches the release asset digest).
Bridge dependencies match 19.0.1; OMP 19 adds optional `model_usage` fields and
`custom_message.excludeFromContext`, and replaces some daemon runtime-dir
getters in `pi-utils` dirs, none of which the bridge uses. Funes is a
dependency refresh (20 lock entries); on one 1,284-source snapshot both Funes
builds report the same outcomes (29 `unknown_content_schema`). Bridge
configuration tests (3), 8 root-resolution cases, backfill/warm/reopen
(12 sessions: backfill 12.7 s, warm update 10.0 s, reopen 2.4 s),
existing-index startup, searchable reopen/running, native MCP live reader,
completed/aborted durable-turn lifecycle, faults, retries and all 9 installer
safeguards passed against the stock binary with `DO_NOT_TRACK=1`, with no probe
changes. Funes passed all 436 tests; Actomasto passed 434 tests (no lock
changes).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds. The Actomasto
units and the source-refresh timer stay stopped and disabled, as the user
paused them before the refresh; one manual source refresh succeeded (1,316
sources). The bridge had stopped indexing on the version mismatch; the new
Funes read the existing 18,896 chunks across 1,196 sessions, answered a live
recall, and a fresh 19.0.1 OMP session spawned the new Funes MCP server and
resumed indexing. No Hugging Face release artifacts were deployed and no
memory was published. Evidence: `verification/stable1901.json`. Assisted by
Claude.

The November 17 stable 18.22.1 refresh switches the local install to the
stock upstream OMP release binary (`gh release download`, digest-checked; not
`omp update`) and drops the custom fork's `tui.fileLinkEditor` setting. Bridge
dependencies match 18.22.1; OMP 18.22.1 removes the optional `seanceSource`
session-header field and adds a `session_clear` extension event, neither of
which the bridge uses. Funes merges 25 upstream commits but keeps index-time
redaction and scanner receipts (upstream moved redaction to push only); on one
1,210-source snapshot both Funes builds report the same outcomes (29
`unknown_content_schema`). Bridge configuration tests (3), root-resolution
cases, backfill/warm/reopen (12 sessions: backfill 11.8 s, warm update 10.1 s,
reopen 2.0 s), existing-index startup, searchable reopen/running, native MCP
live reader, completed/aborted durable-turn lifecycle, faults, retries and all
9 installer safeguards passed against the stock binary with `DO_NOT_TRACK=1`.
Funes passed all 436 tests; Actomasto passed 434 tests (no lock changes).

The local bridge wiring, Funes executable, collector and briefing unit paths
and source-refresh wrapper were switched to the updated builds; the collector
restarted and the source refresh succeeded (1,243 sources). The new Funes read
the existing 18,231 chunks across 1,172 sessions and answered a live recall,
and a fresh 18.22.1 OMP session spawned the new Funes MCP server. No Hugging
Face release artifacts were deployed and no memory was published. Evidence:
`verification/stable18221.json`. Assisted by Claude.

The November 12 stable 18.20.0 refresh preserves the custom OMP file-link
setting and Arch Chrome attachment fixes; the merge was clean apart from a
dropped blank line before a changelog heading. Bridge dependencies match
18.20.0; the coding-agent extension types and `pi-utils` dirs the bridge
imports are unchanged. OMP 18.20.0 adds no persisted session fields (session
rewrites only gain event-loop phase instrumentation), so the Funes reader is
unchanged: upstream Funes has nothing new to merge, and `d58f34e` only
refreshes dependencies. On one 1,100-source snapshot both Funes builds report
the same outcomes (19 `unknown_content_schema`). OMP ran 96 changed/custom
TypeScript test files (3,158 passed; the one failure, `browser-role-ax`, was
a load timeout that passed alone), workspace type checks, `check:rs` and
`test:rs` (6,875/6,882; the 7 failures still fail on a `-j 2` rerun and are
`pi-shell` zsh-emulation PTY tests, and the fork has no Rust changes). Bridge
configuration tests (3), root-resolution cases, installer safeguards,
backfill/warm/reopen (12 sessions: backfill 11.4 s, warm update 9.6 s, reopen
2.6 s), existing-index startup, searchable reopen/running, native MCP
recall/get/live-reader, faults, retries and completed/aborted durable-turn
probes passed with `DO_NOT_TRACK=1`; the first running-mode searchable attempt
timed out behind the load gate and passed on rerun at lower load. Funes passed
all 432 tests; Actomasto passed 434 tests (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,133
sources). The new Funes build read the existing 16,223 chunks across 1,074
sessions and answered a live recall, and a fresh 18.20.0 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18200.json`. Assisted by Claude.

The November 12 stable 18.19.0 refresh preserves the custom OMP file-link
setting and Arch Chrome attachment fixes; the merge was clean apart from a
dropped blank line before a changelog heading. Bridge dependencies match
18.19.0; the coding-agent exports, extension types and `pi-utils` dirs the
bridge imports keep their signatures (`getTestTempDir` and
`getWebKitHostPath` are new; the bridge uses neither). OMP 18.19.0 adds no
persisted session fields, so the Funes reader is unchanged. Funes merges
upstream main `7250df3` (1.12.0+dev, equal per-block-type recall pool shares);
the only conflict was a doc comment, resolved keeping the OMP provenance note.
On one 1,093-source snapshot both Funes builds report the same outcomes (19
`unknown_content_schema`). OMP ran 109 changed/custom TypeScript test files
(2,110 passed; 7 load timeouts passed alone, and the remaining `update-cli`
failure is in a file the fork does not change), workspace type checks,
`check:rs` and `test:rs` (6,785/6,795; the 8 failures left after a `-j 2`
rerun are `pi-shell` zsh-emulation PTY tests, and the fork has no Rust
changes). Bridge configuration tests (3), root-resolution cases, installer
safeguards, backfill/warm/reopen (12 sessions: backfill 12.2 s, warm update
9.7 s, reopen 2.0 s), existing-index startup, searchable reopen/running,
native MCP recall/get/live-reader, faults, retries and completed/aborted
durable-turn probes passed with `DO_NOT_TRACK=1`; scheduler probes waited
about three hours for the load gate while unrelated host work held load above
it. Funes passed all 432 tests; Actomasto passed 434 tests (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,125
sources). The new Funes build read the existing 15,991 chunks across 1,066
sessions and answered a live recall, and a fresh 18.19.0 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18190.json`. Assisted by Claude.

The November 11 stable 18.18.9 refresh preserves the custom OMP file-link
setting and Arch Chrome attachment fixes; the merge was clean apart from a
dropped blank line before a changelog heading. Bridge dependencies match
18.18.9; the coding-agent exports, extension types and `pi-utils` dirs the
bridge imports keep their signatures (`session_before_shutdown` and form
option notes are new, `getConfigAgentDirName` is gone; the bridge uses none
of them). OMP 18.18.7–18.18.9 add no persisted session fields, so the Funes
reader is unchanged: upstream Funes has nothing new to merge, and `ad07a49`
only refreshes dependencies. On one 1,087-source snapshot both Funes builds
report the same outcomes (19 `unknown_content_schema`). OMP ran 137
changed/custom TypeScript test files (3,762 passed; the persistent failures
reproduce with pristine `v18.18.9` sources), workspace type checks,
`check:rs` and `test:rs` (6,650/6,661; the 7 failures left after a `-j 2`
rerun are `pi-shell` zsh-emulation PTY tests, and the fork has no Rust
changes). Bridge configuration tests (3), root-resolution cases, installer
safeguards, backfill/warm/reopen (12 sessions, 48 messages: backfill 11.8 s,
warm update 9.7 s, reopen 2.0 s), existing-index startup, searchable
reopen/running, native MCP recall/get/live-reader, faults, retries and
completed/aborted durable-turn probes passed with `DO_NOT_TRACK=1`; scheduler
probes waited for the load gate while unrelated host work held load above it.
Funes passed all 429 tests; Actomasto passed 434 tests (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,121
sources). The new Funes build read the existing 15,872 chunks across 1,062
sessions and answered a live recall, and a fresh 18.18.9 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18189.json`. Assisted by Claude.

The November 9 stable 18.18.6 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes; the merge was clean apart from a stray
changelog heading. Bridge dependencies match 18.18.6; the coding-agent exports,
extension types and `pi-utils` dirs the bridge imports keep their signatures
(`sendUserMessage` now returns a promise and `formDialog`/`readerModel` are new,
none used by the bridge). OMP marks parent IRC steers delivered to subagents
with `parentIrc: {from, body}`; Funes `e33a24d` allowlists it on
agent-attributed user messages, and on one 1,077-source snapshot both Funes
builds report the same outcomes (18 `unknown_content_schema`). Funes merges
upstream main `3cb43ed` (4 commits), which retires `funes recall --neighbors`,
so `probes/searchable.ts` no longer passes it. OMP ran 323 changed/custom
TypeScript test files (7,353 passed; the five failures reproduce on pristine
`v18.18.6` in files the fork does not touch), workspace type checks, `check:rs`
and `test:rs` (6,634/6,642; the 8 failures are `pi-shell` zsh-emulation PTY
tests, and the fork has no Rust changes). Bridge configuration tests (3),
root-resolution cases, installer safeguards, backfill/warm/reopen (12 sessions,
48 messages: backfill 23.4 s, warm update 11.2 s, reopen 1.9 s), existing-index
startup, native MCP recall/get/live-reader, and completed/aborted durable-turn
probes passed with `DO_NOT_TRACK=1`. Funes passed all 429 tests; Actomasto
passed 434 tests (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,109
sources). The new Funes build read the existing 15,658 chunks across 1,051
sessions and answered a live recall, and a fresh 18.18.6 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18186.json`. Assisted by Claude.

The November 6 stable 18.18.0 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes; the merge conflicted only additively in
`docs/settings.md` (upstream's `cache` status-line paragraph beside the fork's
file-link paragraph; both kept). Bridge dependencies match 18.18.0; the
extension types, `pi-utils` dirs and coding-agent exports the bridge imports
only gain additive APIs (`refreshTranscript`, `getShortcutConflict`,
`registerTranscriptPresenter`, `getUpdateStateDir`). OMP adds an optional
`cacheRefresh` object to `model_usage` entries, which Funes passes through as
metadata, so no normalizer change was needed: `unknown_content_schema`
rejections stayed at 18 of 1,063 sources on both Funes builds. Funes merges
upstream main `31c2a0e` (15 commits, 1.11.0+dev; lance 11 to 13). OMP ran 394
changed/custom TypeScript test files (8,698 passed; the four failures reproduce
on pristine `v18.18.0` in files the fork does not touch), workspace type
checks, `check:rs` and `test:rs` (6,486/6,518; the 32 failures are `pi-shell`
zsh-emulation PTY suites added after 18.16.0, and the fork has no Rust
changes). Bridge configuration tests (3), root-resolution cases, installer
safeguards, backfill/warm/reopen (12 sessions, 48 messages: backfill 23.3 s,
warm update 11.3 s, reopen 1.9 s; the 18.16.0 stack measures the same on this
host now), existing-index startup, native MCP recall/get/live-reader, and
completed/aborted durable-turn probes passed with `DO_NOT_TRACK=1`. Funes
passed all 422 tests; Actomasto passed 434 tests (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,095
sources). The new Funes build read the existing 15,208 chunks across 1,037
sessions and answered a live recall, and a fresh 18.18.0 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18180.json`. Assisted by Claude.

The November 2 stable 18.16.0 refresh merged cleanly; the fork's diff against
the release (custom OMP file-link setting and Arch Chrome attachment fixes) is
identical to its 18.14.0 diff. Bridge dependencies match 18.16.0; the extension
types, `pi-utils` dirs and coding-agent exports the bridge imports are
unchanged. OMP adds optional `session_init` fields (`mountedTools`,
`perCallModel`, `perCallModelIdentity`, `perCallThinkingLevel`). Funes merges
upstream main `97f54e6` (14 commits) and fixes its OMP local-source normalizer,
which had rejected the per-entry `runtime` object and current `session_init`
fields: live OMP sources rejected as `unknown_content_schema` fell from 313 to
17 of 1,039 (the rest carry assistant `serviceTier`, `custom`-role or
`synthetic` fields). OMP ran 283 changed/custom TypeScript test files (6,577
passed; three load timeouts pass alone, and `bash-executor`'s zsh PTY test fails
identically on pristine `v18.16.0`), workspace type checks, `check:rs` and
`test:rs` (4,536/4,537; the known `pi-shell` TERM-trap failure). Bridge
configuration tests (3), root-resolution cases, installer safeguards,
backfill/warm/reopen (12 sessions, 48 messages: warm update 9.7 s, reopen
0.3 s; backfill is bimodal at 3.5 s or 33.5 s on both 18.14.0 and 18.16.0
because of a 30 s retry after a `provenance-changed` child receipt),
existing-index startup, native MCP recall/get/live-reader, and
completed/aborted durable-turn probes passed with `DO_NOT_TRACK=1`. Funes
passed all 423 tests; Actomasto passed 434 tests (anyio 4.16.0).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,071
sources). The new Funes build read the existing 14,524 chunks across 1,013
sessions and answered a live recall, and a fresh 18.16.0 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18160.json`. Assisted by Claude.

The October 29 stable 18.14.0 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes; the merge conflicted only on the TUI
hyperlink test imports (upstream's new `PI_LINK_SCHEME` remote file links sit
beside the fork's override and take precedence) and the re-padded settings
table. Bridge dependencies match 18.14.0. The extension types the bridge
imports only gain additive APIs (`registerLinkScheme`, `link_activate`,
assistant text renderers, optional `startLive`); session entry shapes are
unchanged, and malformed-record recovery now parses a bounded window. Funes
merges upstream main `065d894` (8 commits): recall reranks any candidate pool
larger than `-k`, so default recalls now load the cross-encoder. Chunk rows and
the bridge's `index --harness omp`, `mcp` and `source` calls are unchanged, so
no reindex. OMP ran 233 changed/custom TypeScript test files (5,609 passed; 2
failures, `sdk-model-selection` and `approval-cached-mode`, identical on
pristine `v18.14.0`), workspace type checks, `check:rs` and `test:rs`
(4,525/4,526; the known `pi-shell` TERM-trap failure). Bridge configuration
tests (3), root-resolution cases, installer preservation/stale-build
safeguards, backfill/warm/reopen (12 sessions, 48 messages: backfill 3.2 s,
warm update 9.7 s, reopen 0.3 s), existing-index startup, native MCP
recall/get/live-reader, and completed/aborted durable-turn probes passed with
`DO_NOT_TRACK=1`. No same-conditions comparison benchmark was run. Funes
passed all 417 tests; Actomasto passed 434 tests against the installed
executable (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,014
sources). The new Funes build read the existing 13,362 chunks across 977
sessions and answered a live recall, and a fresh 18.14.0 OMP session spawned
the new Funes MCP server. No Hugging Face release artifacts were deployed, no
memory was published, and `omp update` was not used. Evidence:
`verification/stable18140.json`. Assisted by Claude.

The October 28 stable 18.13.3 refresh merged cleanly; the fork's diff against
the release (custom OMP file-link setting and Arch Chrome attachment fixes) is
identical to its 18.13.0 diff. Bridge dependencies match 18.13.3. OMP adds an
optional `continuationOf` session header field, a `prewalk` model-change role,
and extension `sessionModes`/`mode_changed`; the session entry shapes Funes
reads are unchanged. Funes merges upstream main `6fe09a3`: indexing counts and
stamps the languages a memory's sessions are written in (`funes status`, push
and recall miss lines report them); chunk rows and the bridge's `index
--harness omp`, `mcp` and `source` calls are unchanged, so no reindex. The fork
counts languages in its shared `append` helper so embedded and unembedded
writes both count. OMP ran 327 changed/custom TypeScript test files (6,715
passed; 4 failures in `kitty-keyboard-da1-ordering` and the `bash-executor`
zsh PTY prompt, identical on pristine `v18.13.3`), workspace type checks,
`check:rs` and `test:rs` (3,832/3,833; the known `pi-shell` TERM-trap
failure). Bridge configuration tests (3), root-resolution cases, installer
preservation/stale-build safeguards, backfill/warm/reopen (12 sessions:
backfill 22.5 s, warm update 11.2 s, reopen 1.8 s), existing-index startup,
native MCP recall/get/live-reader, and completed/aborted durable-turn probes
passed with `DO_NOT_TRACK=1`. No same-conditions comparison benchmark was run
this time. Funes passed all 417 tests; Actomasto passed 434 tests against the
installed executable (no lock changes).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (1,002
sources). The new Funes build read the existing 12,727 chunks across 965
sessions and answered a live recall, and a live interactive 18.13.3 session
spawned the new Funes MCP server. No Hugging Face release artifacts were
deployed, no memory was published, and `omp update` was not used. Evidence:
`verification/stable18133.json`. Assisted by Claude.

The October 26 stable 18.13.0 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes; the merge conflicted only in the TUI hyperlink
module, where the file-link override now applies in `fileHyperlink`. Bridge
dependencies match 18.13.0. `before_agent_start` gains a `reason`
(`prompt`/`revive`; revive results are discarded), so the bridge's coverage
prompt addition is unchanged for prompts. Funes merges upstream main `37fd7b4`:
recall reranks with `Alibaba-NLP/gte-reranker-modernbert-base` by default,
downloaded into the Hugging Face cache on first recall; memory format and the
bridge's `index --harness omp`, `mcp` and `source` calls are unchanged. OMP ran
347 changed/custom TypeScript test files (8,596 passed, 1 environment-bound
`update-cli` failure), workspace type checks, `check:rs` and `test:rs`
(3,727/3,728; the known `pi-shell` TERM-trap failure). Bridge configuration
tests (3), root-resolution cases, installer preservation/stale-build
safeguards, backfill/warm/reopen, existing-index startup, native MCP
recall/get/live-reader, and completed/aborted durable-turn probes passed with
`DO_NOT_TRACK=1`. A same-conditions benchmark against the 18.12.6 stack showed
backfill within 4% (39.4 s vs 38.0 s for 18 sessions). Funes passed all 406
tests; Actomasto passed 434 tests against the installed executable (`certifi`
updated).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (967 sources).
The new Funes build read the existing 12,162 chunks across 935 sessions, and a
live interactive 18.13.0 session spawned the new Funes MCP server. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable18130.json`. Assisted
by Claude.

The October 20 stable 18.12.3 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.12.3; the
extension types the bridge imports only gained approval-grant fields, and the
OMP session entry format is unchanged. Funes merges upstream main `2c289f1`,
which removes parquet/Hub trace indexing (`funes index <org>/<repo>`, `hf://`
and `.parquet` targets) and adds an optional recall `--repo` filter (MCP
`recall` gains an optional `repo` argument); the bridge's `index --harness omp`,
`mcp` and `source` calls are unchanged. `cargo update` moved 10 crates. OMP ran
125 changed/custom TypeScript test files (3,178 passed; 3 upstream
environment-bound failures in files the fork does not touch), workspace type
checks, `check:rs`, 3,628 of 3,629 Rust tests and the doctest; the `pi-shell`
cancellation test fails without fork Rust changes. Bridge configuration tests
(3), eight root-resolution cases, installer preservation/stale-build
safeguards, backfill/warm/reopen, existing-index startup, native MCP
recall/get/live-reader, and completed/aborted durable-turn probes passed with
`DO_NOT_TRACK=1`. A same-conditions benchmark showed no indexing regression
against the 18.12.2 stack. Funes passed all 403 tests; Actomasto passed 434
tests against the installed executable (certifi 2026.10.19).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (880 sources).
The new Funes build read the existing 10,403 chunks across 848 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable18123.json`. Assisted
by Claude.

The October 18 stable 18.12.2 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.12.2; the
extension API surface the bridge imports is unchanged and the OMP session entry
format is unchanged (transcripts staged into `--session-dir` may now be symlinks
that rewrites follow). Funes stays on upstream main `90c43de` plus the fork's
CI runner move; `cargo update` moved 5 crates. OMP passed all 194
changed/custom TypeScript test files (4,707 tests), workspace type checks,
`check:rs`, 3,599 of 3,600 Rust tests and the doctest; the one intermittent
`pi-shell` cancellation test fails without fork Rust changes. Bridge
configuration tests (3), eight root-resolution cases, installer
preservation/stale-build safeguards, backfill/warm/reopen, existing-index
startup, native MCP recall/get/live-reader, and completed/aborted durable-turn
probes passed with `DO_NOT_TRACK=1`. A same-conditions benchmark showed no
indexing regression against the 18.11.3 stack. Funes passed all 411 tests;
Actomasto passed 434 tests against the installed executable (certifi
2026.10.18).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (862 sources).
The new Funes build read the existing 10,014 chunks across 830 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable18122.json`. Assisted
by Claude.

The October 16 stable 18.11.3 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.11.3; the
extension API change (`ui.approve()` now answers `once`/`session`/`deny`) does
not touch the bridge, which never calls it. OMP sessions gain an optional
`seanceSource` header and seance forks wrap inherited `session_init` entries as
`custom`/`source_session_init`; both Funes OMP readers tolerate them (new
regression tests). Funes merges upstream main `90c43de` (1.9.0+dev: CLI dispatch
moved into `commands/*`, Lance calls consolidated in `memory/dataset`, dead-code
and test pruning, recall miss suggestions, `funes update` refreshes
integrations); the fork's OMP indexing moved into `commands::index`, OMP
coverage/provenance paths into `home.rs`, and provenance reads onto
`dataset` helpers, with unchanged on-disk paths and no reindex. `cargo update`
moved 9 crates. OMP passed 256 of 258 changed/custom TypeScript test files
(6,332 tests); the two failures reproduce with the custom files reverted to
upstream 18.11.3. Workspace type checks, `check:rs`, and 3,542 Rust tests plus
one doctest passed. Bridge configuration tests (3), eight root-resolution
cases, installer preservation/stale-build safeguards, backfill/warm/reopen,
existing-index startup, native MCP recall/get/live-reader, and
completed/aborted durable-turn probes passed with `DO_NOT_TRACK=1`. A
same-conditions benchmark showed no indexing regression against the 18.11.0
stack. Funes passed all 411 tests (credential-gated Hub tests return early);
Actomasto passed 434 tests against the installed executable (pluggy 1.7.0).

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (819 sources).
The new Funes build read the existing 9,349 chunks across 787 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable18113.json`. Assisted
by Claude.

The October 14 stable 18.11.0 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.11.0; the new
extension API surface is additive (plan review events). Funes merges upstream
main `ea8945c` (`funes bind` host-bound memory reads, anonymous Hub install id
and User-Agent tagging); `src/main.rs`, `README.md` and `scripts/install.sh`
conflicts kept the fork's local source dispatch and GitHub installer, and
`cargo update` moved 12 crates. The bridge passes an explicit memory and
`FUNES_HOME` with no `bound` file, so binding does not change what it reads.
Upstream Funes now mints `~/.funes/install-id` under the real `HOME` on
`mcp`/`index` startup unless `DO_NOT_TRACK` or `FUNES_NO_TELEMETRY` is set; the
id is only sent in Hub request User-Agents (`funes source` is exempt), and all
probes here ran with `DO_NOT_TRACK=1`. OMP passed all 210 changed/custom
TypeScript test files (4,870 tests), workspace type checks, `check:rs`, and
3,482 Rust tests plus one doctest. Bridge configuration tests (3), eight
root-resolution cases, installer preservation/stale-build safeguards,
backfill/warm/reopen, existing-index startup, native MCP recall/get/live-reader,
and completed/aborted durable-turn probes passed. A same-conditions benchmark
showed no indexing regression against the 18.10.1 stack. Funes passed all 427
tests (credential-gated Hub tests return early); Actomasto passed 434 tests
against the installed executable with no lock changes.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (793 sources).
The new Funes build read the existing 8,890 chunks across 761 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable18110.json`. Assisted
by Claude.

The October 12 stable 18.10.1 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.10.1. Funes
merges upstream main `93e6999` (Metal GPU embedding on macOS; `Cargo.lock`
re-resolved) and `cargo update` moved `cc`, `litrs`, `serde_json`, `syn` and
`unicode-ident`. OMP passed all 78 changed/custom TypeScript test files (1,434
tests), workspace type checks, `check:rs`, and 3,316 Rust tests plus one
doctest. Bridge configuration tests (3), eight root-resolution cases, installer
preservation/stale-build safeguards, backfill/warm/reopen, existing-index
startup, native MCP recall/get/live-reader, and completed/aborted durable-turn
probes passed. Run the install probe only after earlier native probes' OMP
processes have exited: overlapping runs timed out on both the old and new
stacks. A same-conditions benchmark showed no indexing regression against the
18.9.1 stack. Funes passed all 405 tests (credential-gated Hub tests return
early); Actomasto passed 430 tests against the installed executable with no
lock changes.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (770 sources).
The new Funes build read the existing 8,476 chunks across 738 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable18101.json`. Assisted
by Claude.

The October 11 stable 18.9.1 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.9.1. Funes
upstream main remains `727d2f1`, already merged, so no merge was needed;
`cargo update` moved `cc`, `serde_json`, `smallvec`, `syn`, `uuid` and
`zstd-sys`. OMP passed all 259 changed/custom TypeScript test files (5,919
tests), workspace type checks, `check:rs`, and 3,300 Rust tests plus one
doctest. Bridge configuration tests (3), eight root-resolution cases, installer
preservation/stale-build safeguards, backfill/warm/reopen, existing-index
startup, native MCP recall/get/live-reader, and completed/aborted durable-turn
probes passed. Funes passed all 405 tests (credential-gated Hub tests return
early); Actomasto passed 430 tests against the installed executable with no
lock changes.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (753 sources).
The new Funes build read the existing 8,202 chunks across 721 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable1891.json`. Assisted
by Claude.

The October 9 stable 18.8.7 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.8.7. Funes merges
upstream main `727d2f1` (the `1.8.0+dev` bump after `v1.8.0`) without conflicts;
only `indoc` and `tokio-util` moved in the lock. OMP passed 138 of 139
changed/custom TypeScript test files (the remaining browser-options file failed
only under concurrent type-check load and passed on idle reruns), workspace type
checks, `check:rs`, and 3,277 Rust tests plus one doctest. Bridge configuration
tests (3), eight root-resolution cases, installer preservation/stale-build
safeguards, backfill/warm/reopen, existing-index startup, native MCP
recall/get/live-reader, and completed/aborted durable-turn probes passed. Funes
passed all 405 tests (credential-gated Hub tests return early); Actomasto passed
430 tests against the installed executable with no lock changes.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (723 sources).
The new Funes build read the existing 7,616 chunks across 692 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable1887.json`. Assisted
by Claude.

The October 8 stable 18.8.4 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.8.4. Funes merges
upstream main past `v1.7.0` (multilingual memories, standalone compaction,
per-memory locks); conflicts were resolved keeping stable `hf-hub` 1.0.0, the
explicit OMP indexing path and GitHub-only updates, and only `zerocopy` moved in
the lock. OMP passed all 186 changed/custom TypeScript test files, workspace type
checks, `check:rs`, and 3,253 Rust tests plus one doctest. Bridge configuration
tests (3), eight root-resolution cases, installer preservation/stale-build
safeguards, backfill/warm/reopen, existing-index startup, native MCP
recall/get/live-reader, and completed/aborted durable-turn probes passed. Funes
passed all 405 tests (credential-gated Hub tests return early); Actomasto passed
430 tests against the installed executable with no lock changes.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded (719 sources).
The new Funes build read the existing 7,569 chunks across 687 sessions. No
Hugging Face release artifacts were deployed, no memory was published, and
`omp update` was not used. Evidence: `verification/stable1884.json`. Assisted
by Claude.

The October 6 stable 18.7.0 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.7.0. Funes merges
upstream main (recall `--role`, index compaction, push/reindex fixes) and
refreshes 28 compatible locked crates while retaining the maintained fork's
source protocol; Actomasto's lock updates only iniconfig. OMP passed 214 of 215
changed/custom TypeScript test files (the one failure reproduces on pristine
upstream `v18.7.0`), 16 workspace type checks, `check:rs`, and 3,250 Rust tests
plus one doctest. Bridge configuration tests (3), eight root-resolution cases,
installer preservation/stale-build safeguards, backfill/warm/reopen,
existing-index startup, native MCP recall/get/live-reader, and completed/aborted
durable-turn probes passed. Funes passed all 376 tests (credential-gated Hub
tests return early); Actomasto passed 430 tests against the release executable.
OMP 18.7.0 rejects `--session` for a nonexistent file, so the lifecycle probe
now uses `--session-dir`.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths and source-refresh wrapper were switched to the updated
builds; the collector restarted and the source refresh succeeded. Installed
native MCP read the existing 7,550 chunks across 684 sessions. No Hugging Face
release artifacts were deployed, no memory was published, and `omp update` was
not used. Evidence: `verification/stable1870.json`. Assisted by Claude.

The October 3 stable 18.6.0 refresh preserves the custom OMP file-link setting
and Arch Chrome attachment fixes. Bridge dependencies match 18.6.0; Funes
updates async-recursion, cc, mio and tokio while retaining the maintained fork's
source protocol. Actomasto's compatible Python lock remained unchanged after
refresh. OMP's 167 changed/custom TypeScript files, 16 workspace type checks,
3,092 Rust tests and one runnable doctest passed. Bridge configuration,
eight root-resolution cases, installer preservation/stale-build safeguards,
backfill/warm/reopen, existing-index startup, native MCP recall/get/live-reader,
and completed/aborted durable-turn probes passed. Funes reported 364 test passes
(credential-gated Hub tests return early); Actomasto passed 430 tests against
the updated release executable. These are local checks, not live Hub validation.

The local custom OMP binary, bridge wiring, Funes executable, collector and
briefing unit paths were switched to the updated builds. Apply the collector's
executable change to its authoritative store with `actomasto config apply --yes`;
editing `config.toml` alone does not change the daemon's stored configuration.
The collector and source-refresh service were restarted, and the three existing
timers resumed without manually sending a briefing. Existing enrollment, memory,
unrelated MCP entries, collector enabled state and policy were preserved.
Installed native MCP read the existing 7,503 chunks across 680 sessions; startup
still reported three pending sources and mixed coverage. The collector's cached
source-health snapshot still showed an earlier build at the final observation,
so a fresh collector-wide sweep is not claimed. No Hugging Face release artifacts
were deployed, no memory was published, and `omp update` was not used.
Evidence and limitations: `verification/stable1860.json`. Assisted by OpenAI Codex.

The September 30 refresh targets custom OMP 18.4.4, preserving VS Code file
hyperlinks and editor settings. Bridge dependencies now match that release;
the compatible Node type dependency also advanced. Funes incorporates current
upstream changes while preserving the fork's OMP provenance and source protocol.
Configuration tests (3), installer preservation/stale-build safeguards, eight
root-resolution cases, native MCP recall/get and live-reader updates, and
backfill/warm/reopen/existing-index startup checks passed. Native completed and
aborted OMP turns passed durable-persistence probes. These are isolated synthetic
checks, not certification of every historical transcript. Verification:
`verification/update-all-20260930.json`. No Hugging Face release artifacts were
published and `omp update` was not used. Update assisted by OpenAI Codex.

Local activation preserved enrollment, memory, unrelated MCP servers, collector
controls, spending, history, cursors and pending state. The updated collector and
source-refresh service were restarted; briefing executable paths and timers were
updated without sending an unscheduled briefing. A fresh installed OMP process
read the existing memory through native MCP. All three collector harnesses report
the new Funes revision, but the pre-existing OMP `unknown_content_schema` condition
still leaves that adapter unavailable; Claude and Codex adapters are healthy.

The September 29 refresh targets custom OMP 18.4.3 with VS Code file hyperlinks
preserved. Funes incorporates upstream external spools, rows-first indexing and
pooled MCP readers while retaining the fork's explicit native OMP indexing,
strict source protocol, graph provenance and atomic coverage receipts.
Bridge configuration tests (3), isolated installer safeguards, native MCP
recall/get and live-reader updates, and backfill/warm/reopen checks passed.
Native OMP completed and aborted turns both passed durable-persistence probes;
Actomasto consumed the completed turn without replay and left the aborted turn
pending. Actomasto passed 379 tests; its compatible Python dependencies were
already current. Funes reported 347 passing tests, with five live-Hub cases
returning early behind their credential gate; no live-Hub result is claimed.
No Hugging Face release artifacts were published. Verification assisted by OpenAI Codex.

Local activation retained enrollment, memory, unrelated MCP configuration and
collector history, spending, controls and pending evidence. The collector and
source-refresh service use the new Funes revision; briefing units use the new
Actomasto environment and their timers were restarted without sending a briefing.
The pre-existing OMP source `unknown_content_schema` condition remains; successful
synthetic probes do not establish complete historical compatibility. Details:
`verification/update-all-20260929.json`. Already-running OMP sessions retain their
loaded executable, extension and MCP process until restarted.

The September 25 refresh targets custom OMP 18.3.1 and preserves Funes' newer
current-source parser fixes while updating twelve compatible Cargo dependencies.
Bridge configuration tests (3), isolated installer ownership/stale-build checks,
native MCP recall/get and live-reader updates, and reopen-to-searchability checks
passed against the installed custom binary. Completed and aborted native OMP
turns both passed durable-persistence probes. Actomasto's merged briefing and
collector runtime passed 379 tests against the pinned Funes binary; Funes passed
319 tests across six suites. Local wiring retains existing enrollment and memory.
No Hugging Face release artifacts were published. Verification assisted by OpenAI Codex.

The final pin also repairs an existing OMP assistant `requestControls` metadata
allowlist gap discovered during live activation. Strict shape validation keeps
this replay bookkeeping out of evidence and rejects malformed or unknown fields.
The repaired build passed 316 library/binary/source-normalizer tests (including
two new regressions), and the previously failing live stream returned complete.
Bridge configuration tests, native MCP live-reader retrieval, and all 379
Actomasto tests were repeated successfully against this final pin.

The stable 18.2.11 refresh passed three bridge configuration tests, isolated
installation/removal/ownership checks, native MCP recall/get with live-reader
updates, and scheduler backfill/warm/reopen checks on newly OMP-authored synthetic
sessions. Actomasto passed 221 tests against the pinned Funes binary, plus native
completed/aborted-turn consumption, exact text/provenance, restart deduplication,
and terminal interval exclusion. The lifecycle probe now checks the actual
delivered prefix on cancellation rather than waiting for text never emitted.
Funes and Actomasto dependency refreshes found no newer compatible packages;
their existing source revisions were retained. No Hugging Face publication was
performed. Verification assisted by OpenAI Codex.

The stable 18.2.10 refresh passed all three bridge configuration tests and the
isolated installation/removal/ownership probe, including rejection of a stale
Funes build before writes. Native OMP-authored synthetic sessions passed scheduler
backfill, arrival during backfill, warm updates, and reopen catch-up. Native MCP
`recall`/`get` preserved parent/child provenance and exclusions, and a warm reader
observed a newly persisted message. The rebuilt Funes revision passed 314 focused
tests; Actomasto passed 221 tests plus completed/aborted native-turn consumption,
exact text/provenance, restart deduplication, and interval exclusion. These checks
used synthetic originals, not private transcript contents. No hosted-generation
smoke or Hugging Face publication was performed. Verification assisted by OpenAI Codex.

The fork retains Funes' Apache-2.0 license; a copy is retained in `FUNES-LICENSE`.
This is a third-party notice, not a license designation for the entire bridge.
The former consumer patch is committed in the fork and is no longer distributed
or applied by this repository.

From this repository, using the supplied Funes worktree:

```sh
bun install --frozen-lockfile
FUNES_SOURCE=/absolute/funes-worktree
git -C "$FUNES_SOURCE" rev-parse HEAD # must match FUNES_REVISION in src/config.ts
CARGO_BUILD_JOBS=2 CARGO_PROFILE_DEV_DEBUG=0 CARGO_PROFILE_DEV_OPT_LEVEL=1 \
  CARGO_PROFILE_DEV_INCREMENTAL=false RUSTFLAGS="-C link-arg=-fuse-ld=lld" \
  cargo build --locked --manifest-path "$FUNES_SOURCE/Cargo.toml"
bun run bridge paths
```

Building requires Git, Cargo/Rust, a C/C++ toolchain, `pkg-config`, OpenSSL
development headers, `protoc`, and Clang/LLD. For the published pin,
`bun run build:funes` fetches from the maintained fork. The script checks out the exact
fork revision, rejects a wrong origin/HEAD, tracked changes, and all extra files
(including ignored files), then builds with Cargo's locked dependency graph.
Use a fresh `FUNES_BUILD_DIR` for a new pin; stale or locally modified checkouts
are not reset or overwritten. The resulting binary must pass the same machine
capability check as installation before it is copied to `bin/funes`.
It uses two Cargo jobs by default, optimization level 1, no debug information or
incremental compilation, and the LLD linker. This is the historical measured
profile, not a stock release executable or renewed performance evidence.
`FUNES_BUILD_DIR` changes the default `.build/funes` directory.
`CARGO_TARGET_DIR` defaults to `.build/funes/target` and must remain outside the
source checkout; it can reuse a compatible Cargo target cache.
`CARGO_BUILD_JOBS` overrides build concurrency, not runtime policy.
No system Python packages are needed. Compatibility probing uses a disposable
private empty enrollment and a nonexistent corpus, never installed roots or
environment defaults. It requires no source reads, inventory creation, semantic
index, model download, or provider request, and rejects creation of corpus state.

### Explicit enrollment

**Installing is approval to enroll the selected history. The implementation
verification did not install into the live OMP configuration or index real history.**

```sh
bun run bridge install --funes-bin "$FUNES_SOURCE/target/debug/funes"
```

Installation itself writes wiring; the next OMP startup starts automatic backfill.
The default memory home is `~/.omp-funes-bridge`, with the actual Funes dataset
under its `memory/` directory. This is deliberately separate from an existing
unowned `~/.funes` memory. Indexing and native MCP receive the same explicit home
and dataset paths.

`paths` uses the pinned OMP directory resolver, including XDG migration state.
On the target host it resolved `~/.omp/agent` and `~/.omp/agent/sessions`.
An unmigrated XDG directory does not silently redirect enrollment. Named profiles,
`PI_CODING_AGENT_DIR`, and `--agent-dir` require explicit `--source` arguments:

```sh
bun run bridge install \
  --agent-dir /absolute/custom/agent \
  --source /absolute/custom/sessions \
  --source /absolute/another/enrolled/archive \
  --memory /absolute/personal-funes-home \
  --funes-bin /absolute/fork/funes \
  --omp-bin /absolute/omp
```

Repeat `--source` for multiple **OMP** roots. Source lists are explicit per installation;
installations sharing a personal memory should enroll the OMP sources they must keep
fresh. Project facets never act as access-control boundaries. New descendants of
an enrolled root are discovered automatically, including children with no hook.
Canonical roots are pinned; traversal skips symlinks and rechecks the source
boundary immediately before indexing. A missing or replaced root reports failure
rather than silently expanding scope.

The installer owns only `funes-bridge.json`, the `funes_bridge` entry in the
agent's `mcp.json`, and its manifest-tracked files inside
`extensions/omp-funes-bridge/`. Other MCP entries, memory backends, configuration,
and unrelated extension files are preserved. Modified owned files or conflicting
entries are refused rather than overwritten. Re-run installation after changing
the bridge source or rebuilding the Funes executable. Restart the affected OMP
sessions to load updated extension/MCP wiring.

### Scheduling, status, and removal

- Reconcile at startup, after lifecycle hints, and every 10 seconds while OMP is
  running. Events are not persistence barriers; only bytes on disk and committed
  Funes receipts establish coverage. Re-enumerate before reporting completion.
- Select changed/new work ahead of older archive files. Each invocation targets
  one JSONL source, commits at most 128 new chunks, and embeds at most 16 texts per
  batch. The latest messages in a large source are selected first without changing
  chunk identity; later invocations drain older pending chunks.
- Use Funes' destination OS lock. Writer contention exits 75 and retains the
  refresh obligation with a short jittered retry; no bridge lock service or
  durable job database is added. Readers reopen the committed dataset per call.
- Indexers run at nice 19, with Rayon workers set to 1 and Tokio workers to 2.
  These are not a hard total CPU quota: the inference backend has its own workers.
  A load average above 85% of logical CPU count or less than 1 GiB free RAM pauses
  the next unit and reports stale coverage. Shutdown terminates the current child,
  escalating after two seconds; reopening catches up from receipts.
- A failed source retains failed status through five automatic retries, delayed
  5, 15, 30, 60, and 120 seconds after the preceding failure. No further automatic
  attempts occur for unchanged bytes after exhaustion. A source change, restart,
  or `/funes-retry` permits another attempt. Incomplete source formats remain
  visibly incomplete rather than becoming successful merely on exit 0.

The existing OMP footer shows `checking` during initial reconciliation, then
`never-indexed`, `catching-up`, `current`, `stale`, or `failed`, pending sources,
and scanner state. Startup does not claim an existing index is absent.
`/funes-status` shows source scope,
operation, last success, and exit status when available. `/funes-retry` requests
reconciliation without changing enrollment. Notifications occur on transition
into failure, not on each failed retry. Indexer stdout/stderr are not copied into
the OMP transcript or status.

```sh
bun run bridge status
bun run bridge run --once
bun run bridge uninstall
```

All three commands accept `--agent-dir`. `status` displays committed receipts,
explicitly not a fresh source sweep. `run` exercises the same scheduler; without
`--once` it runs until interrupted, and with `--once` it exits nonzero on failure
or unsupported/incomplete coverage. It is diagnostic, not required for routine
indexing. Removal is repeatable and removes only owned wiring. It does not delete
transcripts, derived memory, scanner receipts, or other memory integrations.
Close/restart an already-running OMP session to unload an extension removed from
disk. Forgetting memory is a separate operation, not implemented by uninstall.

### Standalone multi-harness source inventory

This is a separate opt-in lifecycle, usable without OMP running and without
semantic indexing. The bridge's `--source`, footer, receipts, and scheduler
remain OMP-specific; they do not enroll Claude/Codex or refresh this inventory.
MCP continues to expose `recall`, `get`, `scan`, `sessions`, `sketch`, and `status`.
The source protocol is a local stdin/stdout command, not a replacement MCP tool.

Choose a private absolute local corpus directory and an independently maintained
scope file, separate from the bridge's semantic memory. Create the scope's parent
directory with mode 0700 and the file with mode 0600; all ancestors must be local,
not symlink escapes. Scope schema (replace paths with your explicitly approved
roots; empty arrays enroll nothing):

```json
{"version":1,"roots":{"claude":["/absolute/claude/projects"],"codex":["/absolute/codex/sessions"],"omp":["/absolute/omp/sessions"]}}
```

Use the pinned fork binary and explicit paths for every request:

```sh
printf '%s\n' '{"protocol":1,"op":"capabilities","corpus":"/absolute/private/source-corpus","scope":"/absolute/private/source-scope.json"}' | /absolute/fork/funes source
printf '%s\n' '{"protocol":1,"op":"refresh","corpus":"/absolute/private/source-corpus","scope":"/absolute/private/source-scope.json"}' | /absolute/fork/funes source
```

`capabilities` is read-only and does not create the corpus or open originals.
`refresh` is the explicit independent indexer action: it fingerprints enrolled
originals and stores a metadata-only immutable inventory. It does not persist raw
turn text, compute embeddings, call a provider, or require searchable chunks.
Consumers such as Actomasto only enumerate/read this inventory; they never refresh
it or manage enrollment. No refresh yet means unavailable coverage, not no history.

For continued discovery, save the **refresh** command above in a private executable
`/absolute/bin/refresh-funes-source` shell script (`#!/bin/sh`, mode 0700). A
standalone user timer can run it even when no OMP session is open. Example units:

```ini
# ~/.config/systemd/user/funes-source-refresh.service
[Unit]
Description=Refresh explicitly enrolled local Funes source inventory
[Service]
Type=oneshot
ExecStart=/absolute/bin/refresh-funes-source
```

```ini
# ~/.config/systemd/user/funes-source-refresh.timer
[Unit]
Description=Periodic local Funes source inventory refresh
[Timer]
OnStartupSec=30s
OnUnitInactiveSec=60s
[Install]
WantedBy=timers.target
```

After deliberate enrollment, `systemctl --user daemon-reload` then
`systemctl --user enable --now funes-source-refresh.timer` activates this separate
lifecycle. Inspect `journalctl --user -u funes-source-refresh.service` for typed
errors and successful snapshot metadata. A user timer requires a running user
manager; this does not silently enable lingering or system services.
Stop/disable the timer separately from uninstalling the bridge. Scope edits change
the inventory identity; consumers must replay expired cursors with durable unit
deduplication. Periodic refresh observes append/rewrite/rotation/disappearance,
including sources too new, malformed, or unsupported for semantic search.

Semantic indexing remains a separate explicit operation and may download local
models. Actomasto consent, budget, revoke, and purge govern its own use, not this
independent inventory or originals. Nothing in these instructions authorizes a
live install, real-history enrollment, remote binding, upload, or provider use.
The full wire contract is in the pinned fork's `docs/local-source.md`.

### Supported archive representation

The maintained fork reads native OMP session versions 2 and 3, including a version-1
title preamble. It indexes user/assistant string content and typed text parts.
Session/entry IDs remain native identities. It retains the whole persisted graph,
not just the current branch, and keeps graph metadata in Funes-owned provenance
sidecars. Header parents, structural file owners, previous-file references,
compaction/reset/branch controls, synthetic attribution, and retry supersession
metadata remain available for citation where OMP persisted them.
OMP recall passages carry complete, unambiguous UUIDv7 source headings, ready-to-copy
citations, and an explicit historical/not-independently-verified label. Neighbor
passages retain their full text: the stock 160-character preview could clip a
qualifying sentence. Other harnesses' published machine format and parsed `get`
hint lines remain unchanged.

Tool messages, tool calls/results, private or redacted thinking, binary/image
parts, and control/compaction/custom-message text are not searchable content.
Control IDs and edges remain metadata. A dependency outside enrollment can be
inspected for its header/stat provenance; that does not enroll or index its
message text. Structural ownership does not prove which agent issued a task, and
file order does not prove which branch is active.

Partial trailing records, malformed complete records, unknown representations,
missing graph dependencies, and OMP's persistence-truncation marker produce
incomplete receipts while retaining supported complete text. Session version 1
requires an OMP-persisted native migration: the bridge does not invent native
entry IDs or rewrite the original. Unsaved user-only sessions and bytes OMP has
already discarded cannot be recovered. These limitations are visible, not
presented as full coverage.

TruffleHog is optional for local indexing. Receipts distinguish `scanned`,
`unavailable`, `failed`, and `mixed`; a later successful scan cannot retroactively
sanitize previously stored unscanned rows. The bridge never invokes Funes
publishing, binding, or upload commands. First use may download inference models;
local operation is not a promise of network-free dependency/model acquisition.
No claim of guaranteed model tool selection or citation discipline is made.

## Verification record

Initial fork/source evidence is in [`verification/fork-source.json`](verification/fork-source.json). That run used `audiodude/funes@69387f12dca29c2c8e939b0d9890e5768cc2067c`, including upstream main changes rather than reverting them. A fresh checkout built through `bun run build:funes` without patch application; its SHA256 is recorded in the evidence. Three bridge regressions passed, including private metadata permissions under an unrestricted caller umask.

The five-session synthetic workload completed backfill in 5.03 seconds, warm updates in 8.64 seconds, and reopening catch-up in 0.68 seconds. Native MCP retrieved parent/child history and saw a persisted append through the existing reader. These measurements do not renew historical large-load or spontaneous-model-recall claims. Installation/removal remained repeatable, stale builds were rejected before writes, and unrelated configuration and originals were preserved.

Build the current committed Funes worktree as described above, then run `bun test`. For the installation/ownership/scheduler scenario, supply only synthetic inputs and a fresh installation probe root:

```sh
PROBE_ROOT=/absolute/empty/install-probe \
OMP_BIN=/absolute/omp \
FUNES_BIN=/absolute/fork/funes \
PROBE_FIXTURE=/absolute/synthetic/session.jsonl \
bun probes/install.ts
```

This probe also rejects a stale build before installation writes any config or
ownership marker. It runs local semantic indexing; model acquisition may occur.
The current run passed these checks using authored synthetic originals. Retain the historical records below rather than relabeling them as maintained-fork verification.

Historical OMP patch-release compatibility evidence is recorded in
`verification/omp-18.1.15.json`; previous patch-release records remain in
`verification/omp-18.1.14.json` and `verification/omp-18.1.13.json`. The original OMP 18.1.12 measurements and synthetic
citations remain unchanged in `verification/results.json`; reproducible scenario
code is under `probes/`.
Initial probes used the stock release and established native MCP recall and
live-reader behavior before the OMP-specific patch and onboarding implementation.
Subsequent probes used the recorded patched build. Raw thinking/provider payloads
and credentials are not part of the verification record.

### September 2026 dependency refresh

Historical dependency-refresh evidence is in [`verification/dependencies-20260911.json`](verification/dependencies-20260911.json).
That refresh selected `65b91893d2ca7be80a18ed578c392c8260559b8f`, with stable
`hf-hub` 1.0.0 and refreshed compatible Cargo dependencies. OMP and `pi-utils`
remain at the latest published version checked, `18.1.17`; `@types/bun` advances
to `1.4.2`. Actomasto's Python lockfile was already current within its constraints.

The frozen Bun install and three tests passed. Synthetic native probes passed
eight root-resolution cases, completed/aborted persistence, repeatable installation
and removal, stale-build rejection, ownership and source preservation, and native
MCP recall/get with child provenance and live-reader refresh. The five-session
workload reached initial coverage in 14.02 seconds, warm coverage in 11.21 seconds,
and reopening catch-up in 2.32 seconds. Actomasto passed 210 tests against the
rebuilt committed executable and preserved native completed-turn text/provenance,
pending aborted turns, restart deduplication, and interval exclusions.

These checks used synthetic originals and isolated installations, not private
history or the live OMP configuration. No hosted generation, push, publication,
or deployment occurred. Existing unsupported source-format exclusions remain;
large-load, spontaneous-recall, and rendered-TUI claims were not revalidated.

### OMP 18.1.19 compatibility and local rollout

Current evidence is in [`verification/omp-18.1.19.json`](verification/omp-18.1.19.json).
The runtime guard, dependency, and peer pins advance to `18.1.19`. The maintained
Funes pin remains `e1e398cce025da6c56cb95b18de5e1a7289058e5`, which already includes
upstream main `72c108157ffd5721a1cbb68e3394cfa5eeaaac7f`. The OMP fork integrates
the release on `vscode-file-hyperlinks` at
`69775fe62e2fa609837925c92237a266d123b9f2`, preserving the editor-link feature.

OMP's session journal and extension event types did not change in the inspected
release delta. Native MCP name aliases and refresh retention did change; native
recall/get and live-reader refresh were exercised against the compiled fork.
New BTW-history JSON sidecars are separate from the enrolled session journals
and are not newly enrolled by this compatibility update.

Build the OMP executable from the maintained feature branch, not stock upstream,
to retain editor links. This rollout uses integrity-checked published
`@oh-my-pi/pi-natives-linux-x64@18.1.19` baseline/modern addons as compilation
inputs. Reinstallation preserves the existing explicit roots and memory home.
Already-running OMP processes retain loaded code until restarted; do not
terminate unrelated interactive sessions during installation.

Verification passed three bridge regressions, 106 focused OMP regressions,
288 Funes regressions, eight root-resolution cases, completed/aborted session
persistence, installation preservation, existing-index restart, and native MCP
retrieval with live-reader refresh. The rebuilt Funes executable was byte-identical
to the existing verified installation and was reinstalled at the same revisioned
path. When reusing a Cargo target across worktrees, set `FUNES_BUILD_REVISION`
to the verified full Git HEAD to invalidate cached build-script revision metadata;
the capability check still requires the embedded revision to match the bridge pin.

The final ownership check detected another process replacing live wiring with
Funes `a847bd5e0d2c17ade3baa6cb49c5b29340d691fb`, still pinned to OMP `18.1.19`.
The user explicitly chose to keep that concurrent installation. The evidence
above verifies this repository's `e1e398c` combination, not the subsequently
installed combination; the final live state is recorded separately in the JSON.

This verification does not renew large-load, spontaneous-recall, rendered-TUI,
or fully current/sanitized historical-coverage claims.

### OMP 18.1.18 compatibility and local rollout

Historical evidence is in [`verification/omp-18.1.18.json`](verification/omp-18.1.18.json).
The runtime guard, dependency, and peer pins advance to `18.1.18`. Funes advances
to published revision `e1e398cce025da6c56cb95b18de5e1a7289058e5` (`1.4.0+dev`),
including GitHub release/update routing; its OMP parser and source protocol are
unchanged. OMP's inspected session-manager delta adds optional `isolated` metadata
to `session_init`; no bridge API adaptation was needed.

Verification passed three bridge regressions, 288 Funes tests, 39 fork hyperlink
tests, the compiled OMP CLI smoke test, completed/aborted RPC persistence,
repeatable installation/removal and ownership checks, existing-index restart,
and native MCP recall/get with child provenance, excluded-content checks, and
live-reader refresh. Native verification used the newly built fork executable
and revisioned Funes executable in a synthetic isolated enrollment.

The local bridge was reinstalled with its existing roots and memory location;
unrelated MCP servers were preserved. A fresh OMP process loaded the new bridge
and resumed indexing without the prior version-mismatch failure. Existing OMP
processes retain their loaded code until restarted. The unrelated Actomasto
consumer retains its own pinned executable and refresh launcher.

This does not establish fully current or sanitized historical coverage, nor
renew large-load, spontaneous-recall, or rendered-TUI claims.

### OMP 18.1.17 compatibility

Historical OMP compatibility evidence is in
[`verification/omp-18.1.17.json`](verification/omp-18.1.17.json).
The exact runtime guard, `pi-utils` dependency, and optional coding-agent peer
are pinned to `18.1.17`; the frozen lockfile check and all three Bun regressions
passed. That run left the maintained Funes fork pin and previously built executable unchanged.

The upstream release changes transport-error recovery, streaming edit guards,
plan autosave, and MCP startup display formatting. SessionManager, extension API
definitions, and directory resolver sources are unchanged. No bridge API or
archive parser adaptation was required.

Fresh isolated probes passed eight directory-resolution cases, repeatable
installation/removal and ownership checks, existing-index startup, completed and
aborted persistence through RPC, and native MCP recall/get with child provenance,
excluded-content checks, and live-reader refresh. The three-session workload
completed initial coverage in 9.41 seconds, arrival-during-import coverage in
3.65 seconds, warm coverage in 11.28 seconds, and reopening catch-up in 2.39 seconds.
The installed extension in OMP made a fresh persisted message searchable through
ranked recall in 9.23 seconds and reached `current` with zero pending sources.

These synthetic host checks do not renew large-load, fault-injection, spontaneous
model recall, or rendered TUI claims. Print-mode lifecycle runs exited before
the asynchronous persistence probe completed; the completed/aborted acceptance
results come from RPC runs. No live installation or real-history enrollment was
changed. Upgrade an existing installation by rerunning the install command with
its existing agent directory, source roots, memory location, and pinned fork
executable, then restart OMP.

### OMP 18.1.16 compatibility

Historical OMP compatibility evidence is in
[`verification/omp-18.1.16.json`](verification/omp-18.1.16.json).
The exact runtime guard, `pi-utils` dependency, and optional coding-agent peer
were pinned to `18.1.16`; `bun install --frozen-lockfile` and all three Bun
regressions passed. Funes retains the maintained-fork revision above, using
the previously built executable recorded in `verification/fork-source.json`.
No Funes rebuild or Cargo dependency update was required for these probes.

The upstream comparison adds rename-request revision tracking to SessionManager
and `isProjectTrusted()` to extension context. Experimental context notes use
custom entries, with rollover represented by compaction metadata. The native
archive message representation, MCP implementation, and directory resolver
sources are unchanged. No bridge API adaptation was required. Experimental
rollover itself was source-reviewed, not exercised end-to-end.

Fresh isolated Linux x86-64 probes passed eight directory-resolution cases,
completed and aborted persistence, native MCP recall/get with child provenance
and live-reader refresh, repeatable installation/removal with ownership checks,
and existing-index startup. The three-session workload completed initial
coverage in 8.74 seconds, arrival-during-import coverage in 3.43 seconds, warm
coverage in 11.19 seconds, and reopening catch-up in 2.29 seconds. The installed
extension running inside OMP made a new persisted message searchable by ranked
recall in 11.35 seconds.

These are synthetic host measurements, not renewed large-load, fault-injection,
spontaneous model recall, or rendered TUI claims. No live installation or
enrollment was changed. To upgrade an existing installation, rerun the install
command with its existing agent directory, source roots, and memory location,
using the pinned fork executable, then restart OMP. Older patch-based Funes
executables do not satisfy the current maintained-fork capability check.

### OMP 18.1.15 compatibility

The upstream comparison changes synchronous session replacement after rename
denial, advisor delivery/budgets, pooled-worker wake handling, and browser
turn-settle behavior. SessionManager, extension API definitions, native MCP,
and directory resolvers have no source changes in the release comparison.
No bridge API adaptation or Funes rebuild was required.

Fresh Linux x86-64 synthetic probes passed all eight directory-resolution cases,
completed and aborted persistence, native MCP recall/get and live-reader refresh,
repeatable installation/removal with unrelated-state preservation, existing-index
startup, and both Bun regressions. The upgraded extension also ran inside OMP
18.1.15 and made a fresh persisted append searchable through ranked recall in
8.83 seconds.

The three-source workload committed 12 chunks in 10.06 seconds. Coverage for an
arrival during import took 3.80 seconds, warm coverage 11.21 seconds, and reopening
2.44 seconds. Indexer peak RSS was 278,516 KiB; scheduler p99 was 0.54 ms.
These host measurements are not directly comparable with earlier VM runs.

The large benchmark, fault matrix (including forced rename denial), spontaneous
model recall, and rendered TUI were not repeated. Synthetic fixtures retain
child/advisor provenance but do not exercise the new live advisor-budget or pooled
worker behavior. Historical verification records remain unchanged.

The existing live installation was refreshed with identical enrollment, memory,
Funes binary, and MCP configuration. Restart existing OMP sessions to load the
updated version guard; live real-history coverage was not measured.

### OMP 18.1.14 compatibility

The 18.1.13 → 18.1.14 comparison leaves SessionManager, lifecycle APIs, directory
resolution, and native MCP implementation unchanged. AgentSession now defers idle
compaction while async wakes are pending; CLI subprocess workers gained parent
liveness checks. The installed CLI reports `omp/18.1.14`. Funes and its recorded
executable hash are unchanged; no rebuild was needed.

Fresh isolated synthetic probes on the Linux x86-64 host passed eight directory
cases, completed and aborted persistence, native MCP recall/get and live-reader
refresh, repeatable installation/removal with unrelated-state preservation,
existing-index startup, and both Bun regressions.

The three-source workload committed 12 chunks in 12.67 seconds. Coverage for an
arrival during import took 5.68 seconds, warm coverage 11.40 seconds, and reopening
2.55 seconds. Indexer peak RSS was 289,288 KiB; scheduler p99 was 0.67 ms.
These host measurements are not directly comparable with the earlier VM runs.
The large benchmark, fault scenarios, spontaneous recall evaluation, and rendered
TUI were not repeated.

The existing live installation was refreshed without changing its enrolled roots,
memory location, Funes binary, or MCP configuration. No additional history roots
were enrolled. Already-running OMP sessions must restart to load the refreshed
extension; this record does not assert live indexing coverage.

### OMP 18.1.13 compatibility

The upstream comparison from 18.1.12 to 18.1.13 changes child-environment handling
and terminal notification routing, but not session persistence, lifecycle APIs,
directory resolution, or native MCP implementation. The installed Linux x64
executable matched the official release asset's SHA-256. The exact patched Funes
executable and patch are unchanged; no Funes rebuild was needed.

Fresh, isolated 18.1.13 runs verified:

- Eight directory-resolution cases against native OMP.
- Completed and aborted assistant persistence: `message_end` and `turn_end`
  precede the durable file record; filesystem observation sees the final record.
- Native MCP recall/get, graph context, text exclusions, and live-reader refresh.
  Explicit MCP memory configuration also won over a conflicting project `.env`;
  the decoy memory directory was never created.
- Repeatable installation/removal and preservation of unrelated configuration,
  transcripts, and derived memory.
- Partial tails, idempotence, writer contention, killed-writer recovery, final
  arrivals, scanner failure, and three recursion cycles.
- Existing-index startup (`checking` → `current`), rendered TUI footer and
  `/funes-status` under an SSH xterm PTY, and the two Bun regressions. Herdr-specific
  terminal integration was not exercised.

The fresh small workload committed 12 chunks from three sources in 4.00 seconds;
warm coverage took 8.61 seconds and reopening took 0.88 seconds. Background-indexer
peak RSS was 293,444 KiB and scheduler p99 was 2.13 ms. The 131-session benchmark
below was not repeated for this patch release.

An initial fault run overlapped other retrieval readers and suffered a
kernel-confirmed OOM kill in the 8 GiB VM. The same scenarios passed in a fresh
fixture without competing readers. The native retrieval memory cost remains
material; this upgrade does not reduce it.

Two fresh Opus 4.6/high sessions spontaneously recalled, cited full provenance,
and distinguished accepted choices from unverified reports. One answer still
overstated that no test output was preserved: excluded index content cannot prove
absence in original transcripts. Both complete answers are retained, including
that limitation; provenance guidance is not a factual-correctness guarantee.
No real history was enrolled and no live OMP configuration was changed.

### OMP 18.1.12 baseline measurements

The normal-load performance harness uses the local Ubuntu 24.04 VM on this host,
8 vCPUs and approximately 8 GiB RAM, warmed inference-model downloads, no artificial
resource saturation, and synthetic OMP-owned archives. It separately records
first-model setup, empty-memory archive import, new work during import, a warm
append, and catch-up after all schedulers stop. Other isolated native-reader/model
recall probes may overlap; no compiler job overlaps the final archive run.
The representative archive starts with 128 ordinary sessions of 32 messages each
plus a parent/child/advisor graph. Boundary probes separately exercise long
messages, bounded partial passes, and arrivals during a held writer.

Quantitative acceptance is: each measured freshness interval below 180 seconds,
scheduler event-loop p99 below 100 ms, and sampled background-indexer RSS below
1 GiB. The sampler attributes indexers by their scheduler parent PID and separately
records the maximum RSS of any Funes process in the VM.
Scheduler event-loop delay is an overhead measure, not a claim about provider
latency. Actual OMP TUI status/command interaction is checked separately.
An initial sampler conflated native retrieval with background indexing. A separate
default retrieval profile measured a 2,338,044 KiB peak RSS (about 2.23 GiB); this
is a real native Funes reader cost, not an indexer measurement. Account for multiple
MCP readers when opening concurrent OMP sessions. The patch also caps OMP embedding
batches at 16, independently of the 128-chunk commit budget. Cold first-model indexing
was separately measured at 2.09 seconds, 306,940 KiB peak RSS, and 1.21 CPU seconds.
The exact final measurements, source/patch hashes, and command results belong to
the JSON record, not estimates extrapolated to arbitrary archives or system load.

The attributed representative run committed 4,116 message chunks across 131
sessions in 839.18 seconds. Commit-coverage latency was 0.53 seconds for new work
during import, 35.22 seconds for a warm append, and 13.01 seconds after reopening.
Background-indexer peak RSS was 297,428 KiB (about 290 MiB); scheduler p99 was
0.62 ms. Separate ranked-recall probes retrieved unique newly persisted markers
in 14.49 seconds during backfill and 3.57 seconds after reopening, including
native OMP append/startup time. Those probe commands are in `probes/searchable.ts`;
`PROBE_MODE=running` uses an existing scheduler, while `PROBE_MODE=reopen` starts
one after persisting the message. `PROBE_REQUIRE_BACKFILL=1` requires unfinished
archive work at the observed hit. These are CLI recall timing measurements;
the native MCP live-reader contract is exercised separately in `probes/native.ts`.

The small workload committed 18 chunks in 3.45 seconds; warm coverage took 9.43
seconds and reopening took 0.56 seconds. The fixture manifest had three original
sessions; discovery also included one earlier synthetic probe session.

The representative benchmark's recorded executable predates only read-side
evidence labels, full neighbors, and unambiguous UUIDv7 headings. Scheduling and
indexing policy are unchanged; startup status now reports unknown coverage as
`checking` rather than incorrectly claiming no index exists. Benchmark and final
source/executable hashes are retained separately in the JSON record.

### Reproduction

The retained probes require explicit isolated paths. They create/append synthetic
sessions and, for fault scenarios, interrupt writers or truncate synthetic files.
**Never point probes at real history, a real agent directory, or existing memory.**
They use the native OMP `SessionManager`, not hand-exported transcript substitutes.
Typical reproduction, after building:

```sh
export PROBE_ROOT=/absolute/empty/synthetic-probe
export OMP_BIN=/absolute/omp
export FUNES_BIN=/absolute/fork/funes
export PI_CODING_AGENT_DIR="$PROBE_ROOT/fixture-agent"
export HF_HOME=/absolute/isolated/model-cache
export OPENAI_API_KEY=synthetic-not-a-key

PROBE_SESSIONS=128 PROBE_MESSAGES=32 \
  "$OMP_BIN" --model openai/gpt-4o-mini --no-session \
  --no-extensions --no-skills --no-rules --no-title --no-lsp \
  --extension "$PWD/probes/fixtures.ts" -p synthetic
bun probes/benchmark.ts
bun test
```

After benchmark setup, `bun probes/startup.ts` verifies reopening an existing
index without falsely reporting that it is absent. For the native MCP probe,
keep stdin open (a terminal is sufficient); RPC mode sends no model prompt:

```sh
PI_CODING_AGENT_DIR="$PROBE_ROOT/agent" \
  "$OMP_BIN" --model openai/gpt-4o-mini --mode rpc --no-session \
  --no-extensions --no-skills --no-rules --no-title --no-lsp \
  --extension "$PWD/probes/native.ts"
```

The native probe exits after real recall/get calls and a persisted append becomes
visible through the existing reader. It uses the installed memory configuration,
asserts identical reader/writer builds, and runs outside the 30-second lifecycle
hook deadline.

For lifecycle timing, use an explicit session directory and keep RPC stdin open. An
extension-defined model must use the qualified selector below, not a separate
`--provider` option:

```sh
export PROBE_ROOT=/absolute/empty/lifecycle-probe
PI_CODING_AGENT_DIR="$PROBE_ROOT/agent" PROBE_ABORT=0 \
  "$OMP_BIN" --model funes-probe/synthetic --mode rpc \
  --session-dir "$PROBE_ROOT/sessions" \
  --no-extensions --no-skills --no-rules --no-title --no-lsp \
  --extension "$PWD/probes/lifecycle.ts"
```

After `LIFECYCLE_PROBE_READY`, send this line on stdin:
`{"type":"prompt","message":"synthetic","id":"lifecycle"}`.
Wait for `LIFECYCLE_COMPLETE_PASS` and the proof JSON before terminating.
Repeat in another empty root with `PROBE_ABORT=1` for `LIFECYCLE_ABORT_PASS`.
A one-shot JSON invocation can exit before the asynchronous proof is written;
absence of a proof in that mode does not establish a persistence regression.

Fixture generation exits inside its startup hook; the synthetic OpenAI value
selects the configured model without making a provider request. Real spontaneous
recall verification is different: use a trusted configured provider, a fresh
session with `--no-session`, an empty project, and a corpus containing only the
original three decision fixtures. Do not enroll generated evaluation answers in
that corpus. The recorded prompts ask about kiosk storage and checksum evidence,
without requesting a memory lookup. Assess full citations, abandoned decisions,
unknown supersession, and the distinction between reports and verification.
Tool selection alone is not the acceptance test.

The original 18.1.12 verification's final two fresh `anthropic/claude-opus-4-6` sessions, with high reasoning,
spontaneously used native recall, cited complete session and entry IDs,
distinguished rejected/superseded choices, treated reviewer claims as reports
rather than independent verification, and disclosed unknown current applicability.
The full answers and earlier failed iterations are retained in the JSON record.
This is representative observed behavior, not guaranteed tool selection or
factual correctness: models can still add unsupported generalizations beyond the
quoted evidence. The bridge supplies provenance and guidance, not a response
validator.

Funes regression commands, in the pinned maintained-fork source checkout:

```sh
cargo test --locked --lib omp -- --test-threads=1
cargo test --locked --lib commands::index::tests -- --test-threads=1
cargo test --locked --lib ui::render::tests -- --test-threads=1
```

Use the same Cargo profile/linker settings as `scripts/build-funes.ts` to reuse
its artifacts. Small bridge path-boundary regressions run with `bun test`.
The native, lifecycle, roots, fault, installation, and retry scenarios require
their explicit fixture/config environment variables, documented by assertions
at each script's entry point. No probe is part of normal OMP startup.

Implementation and verification were AI-assisted. This operational record extends
the original specification; it does not retroactively turn the original design
document's proposed experiments into observed results.

### OMP 18.2.8 / Funes 0c443bf refresh (2026-09-22)

AI-assisted with OpenAI Codex. The consumer now pins OMP `18.2.8` and Funes
`0c443bf8d22ec0a0a1c731681b8efefdeeb3e189`. The installed Funes executable is
`~/.local/lib/funes-source/0c443bf8d22ec0a0a1c731681b8efefdeeb3e189/funes`.

Observed verification in this refresh:

- `bun install --frozen-lockfile --ignore-scripts` succeeded; `bun test` passed
  all 3 tests (6 assertions).
- The custom OMP standalone executable reported `omp/18.2.8` and passed
  `--smoke-test`. Its native addon was built with pinned Rust
  `nightly-2026-08-12` via the Cargo backend. Bun `1.4.0` bytecode output failed
  before startup with an `import.meta` syntax error; the fork disables bytecode
  compilation, and its rebuilt ordinary-JavaScript executable passed.
- `probes/install.ts` passed against that executable and the pinned Funes build,
  using an isolated synthetic transcript authored by OMP 18.2.8's
  `SessionManager`, including completed and aborted assistant messages.
  It verified stale-build rejection before writes, repeatable installation and
  removal, unrelated MCP/backend preservation, transcript/derived-data
  preservation, symlink enrollment boundaries, and ownership conflicts.
- The live installer succeeded with the existing explicit OMP session root and
  memory home; no enrollment expansion or publishing was performed.
- Actomasto's `FUNES_TEST_BIN=… uv run --locked pytest -q` passed 221 tests
  against the same installed Funes binary.

This refresh does not renew historical performance, spontaneous-recall, or
live-reader benchmark claims. Existing interactive OMP sessions must restart to
load the replaced executable and extension.

### Funes upstream refresh (2026-09-23)

The bridge retains custom OMP `18.2.11` and now pins Funes
`2e60cf8795b17379a3630c22c7f3da69679a84cd`, incorporating upstream
`da8a8307ed48a06137fcb03b5e272d29bc09de81`. This includes length-grouped BLAS
inference batching, representative-length benchmarks, and CI permission scoping.
Compatible Cargo, npm, and Actomasto Python dependency checks found no additional
updates beyond the previously integrated dependency branches.

Fresh verification: 4 BLAS regression tests, 3 bridge tests, and 221 Actomasto
tests passed against the rebuilt binary. Isolated OMP-authored fixtures passed
installation safeguards, scheduler backfill/warm-update/reopen, existing-index
startup, and native MCP recall/get with live-reader updates. The three-session
smoke is not a renewal of historical large-load or spontaneous-recall claims.
No Hugging Face release artifacts were published. AI-assisted with OpenAI Codex.

[Local rollout evidence](verification/update-all-20260923.json) records the
installed binary digest, preserved bridge enrollment/MCP entries, and private
Actomasto backup. Actomasto runs from the new update worktree; its enabled state,
budget, queued IDs, expiry times, and processing state were preserved.
Configuration apply reserialized queued payloads, changing their byte total.
The independent Funes refresh completed successfully with 716 sources and its
timer resumed. Conversation adapters were unhealthy both before and after this
activation; service startup is not proof of live conversation coverage.
Already-running OMP sessions retain their loaded extension/MCP process until
restarted.

### OMP 18.3.0 and dependency refresh (2026-09-24)

The bridge pins custom OMP `18.3.0` and Funes
`c6396271a1beb3f9fb1466d1105c0a87c45db07b`, incorporating upstream
`8c7c5caac5e44fd1a1912e05cc34be2c7cb9fef0`. Funes retains the local source
protocol and OMP normalization customizations; compatible Cargo updates cover
frostem, thiserror/thiserror-impl, and zerocopy/zerocopy-derive.
Actomasto's compatible Python dependencies were already current.

Fresh checks passed: 3 bridge tests, 221 Actomasto tests, installer ownership
and stale-build safeguards, scheduler backfill/warm-update/reopen,
existing-index startup, and native MCP recall/get with live-reader updates.
OMP 18.3.0-authored complete/aborted turns also passed the real Actomasto consumer's
text/provenance, identity, restart deduplication, exclusion, and original-file
preservation checks. These synthetic probes do not establish live historical
coverage or renew large-load benchmarks. No Hugging Face artifacts were deployed.
Verification assisted by OpenAI Codex.

[Local rollout evidence](verification/update-all-20260924.json) records 316 passing
Funes tests, 302 focused OMP tests, workspace TypeScript checks, and compiled and
installed worker smoke checks. The custom OMP binary, bridge integration, Funes
source-refresh service/timer, and Actomasto worktree service were switched.
Configuration validation and binary-path-only apply preserved enrollment,
controls, budgets, intervals, history, cursors, markers, and queued identities,
expiry times and processing state. The Actomasto control socket is ready; its
conversation adapters remain unhealthy as they were before this update.
Existing OMP sessions must restart to load the new executable and bridge.

### OMP 18.4.6 and dependency refresh (2026-10-01)

The bridge now pins custom OMP `18.4.6` and maintained Funes
`c517d868d4d36856f992682045d3610ad0f55762`, incorporating upstream
`4d3b5413230139aa1791bdb707b50ac4225d80d1`. OMP retains the VS Code file-link
editor override; Funes retains source protocol 1, native OMP normalization and
strict provenance. Compatible Cargo dependencies were refreshed within the
existing constraints. Actomasto advances `charset-normalizer` from 3.5.1 to 3.5.2
and consumes that exact Funes build.

Fresh verification passed 107 focused OMP tests, 16 workspace type checks,
style checks, compiled and installed worker smoke, actual settings TUI rendering
and compiled VS Code/system hyperlink output. Funes formatting, strict default
and ONNX Clippy, and its all-targets suite passed; the suite reports 356 passes,
including six credential-gated live-Hub cases that returned early and are not
claimed as verified. All 379 Actomasto tests, package builds, isolated daemon
readiness/shutdown, and native OMP completed/aborted-turn consumer checks passed.

The bridge passed its three tests, eight root-resolution cases, installer
ownership/stale-build safeguards, three-session backfill/warm-update/reopen,
existing-index startup and native MCP recall/get with live-reader updates.
Synthetic probes do not certify every historical transcript, large-load
performance, ONNX runtime behavior or remote publication. Install the pinned
builds using the existing enrollment and corpus; do not use `omp update` or
`funes update`. No Hugging Face release artifacts were published.

[Local rollout evidence](verification/update-all-20261001.json) records the
installed binary digests and user-service cutover. Metadata-only validation
passed for the new Funes revision and 256 discovered repositories. The
binary-path-only configuration apply preserved enrollment, controls, budgets,
intervals, cursors, markers, history and the queued unit's identity, payload,
expiry and processing state; only its policy revision advanced. The collector,
source-refresh timer and daily/weekly briefing timers were restarted. Source
refresh exited successfully, the control socket is ready, and all three
conversation adapters report the new build revision. Claude and Codex adapters
are healthy; OMP retains its pre-existing `unknown_content_schema` diagnostic.
An installed native OMP MCP reader returned the existing local memory's status.
No unscheduled briefing send was invoked. Rollback files are retained under
`~/.local/share/actomasto/deployment-backups/update-all-20261001`, with the previous
OMP executable under `~/.local/lib/omp-custom/`. Existing OMP sessions must restart
to load the new executable and bridge.

Verification assisted by OpenAI Codex.

### OMP 18.4.9 and dependency refresh (2026-10-01)

The current build pins custom OMP `18.4.9` and maintained Funes
`eee23d57b6a5895b23898792728c880b3fdd25f8` (`1.5.0+dev`), incorporating
upstream `21eb3ab4a81fcb670c9d00547f93d446cfe4516a`. OMP retains the VS Code
file-link editor override. Funes preserves source protocol 1, native OMP
normalization and strict provenance; its compatible Cargo refresh updates
`lazy_static` from 1.5.0 to 1.5.1. Actomasto combines its deployed collector
fixes with the current `main` project-suggestion feature; compatible Python
dependencies were already current.

Fresh bridge verification passed three tests, eight root-resolution cases,
installer ownership/stale-build safeguards, three-session backfill,
arrival during indexing, warm updates, reopen catch-up, and native MCP
`recall`/`get` with warm-reader updates. Native OMP completed and aborted
turns passed durability checks. OMP passed 670 focused tests, 16 workspace
typechecks, compiled/installed worker smoke, actual settings TUI and compiled
VS Code hyperlink output. Funes passed formatting, strict default/ONNX
Clippy and its all-targets suite: 350 exercised cases plus six credential-gated
live-Hub cases that returned early, not verified remote behavior.

Local rollout evidence is recorded in
[verification/update-20261001-stable1849.json](verification/update-20261001-stable1849.json).
Existing enrollment, corpus and memory are retained. No `omp update`,
`funes update`, release publishing or Hugging Face artifact deployment is used.
Existing OMP sessions must restart to load the updated executable and bridge.
Synthetic probes do not certify all historical transcripts, large-load
performance, hosted generation, email delivery or ONNX runtime inference.

All 415 Actomasto tests, package builds, isolated daemon lifecycle,
project-suggestion dry run and native completed/aborted OMP consumer checks
passed against the exact Funes pin. Live metadata-only configuration validation
passed for 260 repositories in 202.89 seconds; the initial two-minute operator
timeout was too short for the exhaustive Git-ref preview.

Local activation preserved enrollment, controls, budget, history, intervals,
cursors, markers and both queued units; only the Funes executable field and
configuration/epoch/policy revisions changed. The collector and source-refresh,
daily-briefing and weekly-briefing timers are active and enabled; source refresh
exited successfully. All three conversation adapters report the new Funes
revision. Claude and Codex are healthy; OMP retains its pre-existing
`unknown_content_schema` diagnostic. The installed native MCP reader returned
the existing local memory's status. No unscheduled briefing send was invoked.
Private rollback files remain under
`~/.local/share/actomasto/deployment-backups/update-20261001-stable1849`;
the previous OMP executable remains under `~/.local/lib/omp-custom/`.

Verification assisted by OpenAI Codex.

### OMP 18.4.10 and dependency refresh (2026-10-02)

The bridge pins custom OMP `18.4.10` and maintained Funes
`d03a2fcf3bc29bb81777907018fbc9bdef06d012`, integrating upstream
`767122709efffb98931801f8d664e318abe8d443`. The VS Code file-link/editor
customization remains. Compatible Cargo and Python dependencies were already
current; bridge utilities advanced to 18.4.10 and Node types to 26.6.4.

The installed OMP executable passed worker smoke, completed/aborted persistence,
and the real settings dialog's editor toggle. All 87 surviving changed/custom
TypeScript test files passed separately (2,814 tests), all 16 workspace type
checks passed, and the Rust workflow passed 3,089 tests plus one runnable
doctest (six tests skipped). The initial combined TypeScript run exposed a
settings-overlay GC isolation failure that passed file-local verification;
the combined suite is not claimed as green. An incidental no-server wording
assertion was removed rather than repinned to the user's configured MCP servers.

Bridge verification passed three configuration tests, eight root-resolution
cases, stale-build/ownership/install safeguards, synthetic backfill and arrivals
during indexing, warm updates, reopen/existing-index startup, and native MCP
recall/get with parent-child provenance, exclusions, and live-reader refresh.
The three-session synthetic workload reached initial coverage in 8.10 seconds,
warm coverage in 10.89 seconds, and reopen coverage in 1.96 seconds; these are not
renewed large-load or spontaneous-recall claims.

Funes verification reported 357 test passes, including six credential-gated
early returns that do not verify live Hub behavior. Default and ONNX strict
lint passed; only the default BLAS executable's runtime was exercised. The
final binary passed 13 real source-protocol requests with exact revision,
provenance, Unicode content, exclusions, pending aborted turns, stable replay
identities, strict-field checks, and missing/changed-source guards. No
`omp update`, `funes update`, or Hugging Face publishing was used. Verification
assisted by OpenAI Codex.

Actomasto passed all 415 tests against the final Funes pin and built its wheel
and source distribution. An isolated daemon exercised ready/status/shutdown and
socket removal. Native OMP completed-turn consumption preserved exact text and
provenance with restart deduplication and interval exclusion; the aborted turn
remained pending without emitted units. Python dependencies were already current.
Hosted generation, delivery, actual logind sessions, and every historical source
format are not certified by these synthetic probes.

Local activation installed the source-built OMP executable in `~/.bun/bin/omp`,
the revision-bound Funes executable under `~/.local/lib/funes-source/`, and the
bridge's owned extension/MCP wiring without changing enrolled roots or derived
memory. Actomasto's collector and briefing units now reference the dated
`update-20261002-stable18410` environment; the metadata refresh launcher uses
the new Funes revision. Collector and refresh services were restarted, with
briefing timers preserved and no manual briefing/email run.

Private rollback material is retained under
`~/.local/share/actomasto/deployment-backups/update-20261002-stable18410/`,
including the SQLite backup, original configuration/units/bridge extension, and
state-preservation proofs. Before restarting the enabled collector, all history,
budgets, consent, scope, and two queued payloads were preserved; only the Funes
executable, policy revision, epoch, clock, and adapter reverification changed.
Normal enabled processing resumed afterward.

The fresh installed native MCP reader opened 646 sessions and 7,250 chunks in
the existing memory. Metadata refresh succeeded for 681 sources. The running
collector reported the new Funes revision for Claude, Codex, and OMP; Claude
and Codex were healthy. OMP still reported `unknown_content_schema` for part
of the existing archive, with eight completed streams; OMP was already unhealthy
before activation. Synthetic current completed/aborted transcripts passed, but
this update does not certify or repair every historical OMP content shape.
Existing interactive OMP sessions need reopening to load the updated executable
and extension; unrelated sessions were not terminated.

### OMP 18.4.12 refresh (2026-10-02)

This refresh starts from the newest custom bridge commit `4db6322`, not the
stale root checkout. That source's extension and scheduler hashes match the
installed custom integration. Pulling `origin/main` in the isolated
`update-20261002-stable18412` worktree succeeded with no newer main changes.

Bridge utilities and the optional coding-agent peer now pin `18.4.12`.
The Funes build pin is `65611ba8f0fc486ce4bfd8ad92953b82b86b8037`.
Bun and Bun types remain `1.4.2`; Node types remain `26.6.4`. Dependency
resolution reported no further compatible updates.

The owned extension is staged at
`~/.local/lib/omp-funes-bridge/update-20261002-stable18412/extensions/omp-funes-bridge/`.
The existing enrollment remains `/home/tmoney/.omp/agent/sessions`, with memory
under `/home/tmoney/.omp-funes-bridge`, 10-second polling, and a 128-chunk bound.
No active bridge wiring or services are changed by staging.

Once the exact verified Funes executable is staged at the revision-addressed
path below, the existing ownership-aware installer is the cutover command:

```sh
bun /home/tmoney/code/vibes/omp-funes-bridge/.worktrees/update-20261002-stable18412/src/cli.ts install \
  --agent-dir /home/tmoney/.omp/agent \
  --source /home/tmoney/.omp/agent/sessions \
  --memory /home/tmoney/.omp-funes-bridge \
  --funes-bin /home/tmoney/.local/lib/funes-source/65611ba8f0fc486ce4bfd8ad92953b82b86b8037/funes \
  --omp-bin /home/tmoney/.bun/bin/omp
```

The installer updates only owned extension/configuration/MCP wiring and the
memory ownership revision, preserving unrelated MCP servers and memory data.
The explicit roots and unchanged polling/chunk defaults preserve this installed
configuration. It does not restart services; existing interactive OMP processes
need reopening separately to load the new extension. No memory remote binding
or Hugging Face publishing is part of this procedure.

The three bridge configuration tests and eight native root-resolution cases
passed against the final custom OMP `18.4.12` executable. Native completed and
aborted lifecycle probes both observed durable assistant text; aborted CLI
execution intentionally exits 1 after interruption, with its persistence proof
recorded successfully.

Final bridge runtime verification passed revision-bound Funes compatibility,
stale-build/ownership safeguards, synthetic backfill and arrivals during
indexing, warm updates, reopen/existing-index startup, and native MCP recall/get
with parent-child provenance, abandoned branches, private/control exclusions,
and live-reader refresh. The three-session synthetic workload reached initial
coverage in 9.07 seconds, warm coverage in 10.94 seconds, and reopened coverage
in 2.31 seconds. This is not renewed large-load, spontaneous-recall, or
every-historical-format certification. Evidence:
`verification/update-20261002-stable18412.json`. Update assisted by OpenAI Codex.

The main assistant subsequently reported successful ownership-aware activation,
unchanged enrolled roots/memory, and an installed OMP process connected to
`funes_bridge` with pending sources progressing from seven to six. This report
does not establish that the entire archive has caught up. Cutover and service
restarts were owned by the main assistant, not this bridge slice. Its private
rollback material is under
`~/.local/state/omp-funes-updates/20261002-stable18412/`.


### OMP 18.5.0 refresh

The `update-stable1850` worktree preserves custom bridge commit `8cb9628`.
Bridge utilities and the optional coding-agent peer pin `18.5.0`; the Funes
source pin is `d88337d51a9c58ba8952eeeecce374dc7427b97a`. Bun and Bun types
remain `1.4.2`; dependency resolution found no further compatible updates.
The custom OMP build is `6ac5bc88915df53c8390e08db6c853e49bf96a42`, retaining
VS Code file links and fixing nested Arch Chrome launcher attachment.

Three configuration tests and eight native root-resolution cases passed.
Installer safeguards, a three-session synthetic import, arrivals during
backfill, warm updates, reopen/startup, native MCP recall/get with provenance
and exclusions, and live-reader updates passed. Completed and interrupted
native OMP turns both persisted their delivered assistant text; interrupted
execution intentionally returned 1. Both optimized-development and release
Funes executables at the exact committed revision passed these checks.
Actomasto's 430 tests also passed against the release executable. These isolated
checks do not certify every historical transcript or claim that the existing
personal archive is fully caught up.

After staging the verified release executable at its revision-addressed path,
activate with the ownership-aware installer:

```sh
bun /home/tmoney/code/vibes/omp-funes-bridge/.worktrees/update-stable1850/src/cli.ts install \
  --agent-dir /home/tmoney/.omp/agent \
  --source /home/tmoney/.omp/agent/sessions \
  --memory /home/tmoney/.omp-funes-bridge \
  --funes-bin /home/tmoney/.local/lib/funes-source/d88337d51a9c58ba8952eeeecce374dc7427b97a/funes \
  --omp-bin /home/tmoney/.bun/bin/omp
```

Preserve the existing roots, memory, 10-second polling and 128-chunk bound.
Update the collector/briefing Funes pins and source-refresh wrapper to this
executable; point their service units to the new Actomasto worktree. Reload
units and restart the collector, source refresh and timers. Do not manually
start email-sending daily/weekly briefing jobs during an upgrade. Existing
OMP processes must reopen to load the new binary and extension. Rollback
files are retained under `~/.local/state/omp-funes-updates/stable1850`.
No `omp update`, remote memory binding or Hugging Face publishing is used.
Upgrade assisted by OpenAI Codex.

Local activation completed with the release binary pinned above. Ownership-aware
installation preserved enrollment, memory, scheduler settings and unrelated MCP
entries; collector/briefing configuration changed only executable paths.
The collector is running without restarts, source refresh succeeds with 707
sources, and all three timers are active. The installed CLI connected to native
Funes MCP and read its existing 7,481 chunks across 675 sessions. Its startup
footer still reported three pending sources and mixed scanner coverage; full
archive catch-up is not claimed. An unrelated Stripe MCP entry returns HTTP 401
and was left unchanged. Evidence: `verification/stable1850.json`.

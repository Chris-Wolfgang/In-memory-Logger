# Review flow map — In-memory-Logger

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

The library is four public types (`InMemoryLogger`, `InMemoryLogger<T>`, `InMemoryLoggerProvider`, `InMemoryLoggerBuilderExtensions`), so most of the repo is CI and release tooling. Two areas keep the review small.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | library-docs | `src/`, `tests/`, `benchmarks/`, `examples/`, `docs/`, `docfx_project/`, `changelog/`, root `*.md`, `LICENSE` | 73 | 6,100 |
| 2 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `.semgrepignore`, `BannedSymbols.txt`, `global.json`, `*.slnx`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 69 | 15,200 |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | level-filter | `Log` records an entry only when `IsEnabled(logLevel)` is true for the logger's `MinimumLogLevel`; `LogLevel.None` is never recorded. The filter is the same through `InMemoryLogger<T>` and through loggers the provider creates. |
| I2 | entry-fidelity | Each recorded `LogEntry<object>` carries the exact level, category, `EventId`, state, exception and a formatter that gives the same text as the caller's formatter. The cached `FormatterAdapter<TState>` never hands back an adapter for a different formatter. |
| I3 | thread-safety | Concurrent `Log` calls never lose or corrupt entries (`_lock`); `LogEntries`, `Capacity`, `Scopes`, `Loggers` return consistent snapshots that later writes do not change. Entries from one logger keep their write order. |
| I4 | scope-stack | `BeginScope` scopes flow with the async context (`AsyncLocal`). `Scopes` lists live scopes outermost first. Disposing a handle twice, or out of order, never corrupts the stack or drops a live scope; a disposed scope is never reported. |
| I5 | argument-guards | Null `category`, `categoryName`, `builder` or `provider` throws `ArgumentNullException`; `capacity < 1` throws `ArgumentOutOfRangeException`, as the XML docs say. |
| I6 | provider-identity | `CreateLogger` returns the same `InMemoryLogger` for the same category name (ordinal); the provider's `LogEntries` and `Loggers` cover every logger it created. |
| I7 | low-allocation | The hot `Log` path allocates only the entry (and its first adapter per formatter); `ZeroAllocationTests` and the benchmarks hold the line. |
| I8 | api-stability | Public-surface changes are tracked in `PublicAPI.*.txt`, pass package validation against the baseline, and keep `AssemblyVersion` within policy (ADR 0001). |
| I9 | tfm-parity | Behaviour is the same on every target framework (`net462` through `net11.0`), including the `Lock` vs `object` lock split under `NET9_0_OR_GREATER`. `IsTrimmable` / `IsAotCompatible` are truthful. |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing. Coverage, mutation and benchmark floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Record a log entry | `InMemoryLogger.Log<TState>` → `IsEnabled` → `FormatterAdapter<TState>.For` → `new LogEntry<object>` → `lock (_lock)` → `_logEntries.Add` | I1 I2 I3 I7 I9 |
| F2 | Read entries back | `LogEntries` / `Capacity` → `lock (_lock)` → snapshot array; `Category` / `MinimumLogLevel` | I3 |
| F3 | Scopes | `BeginScope<TState>` → `ScopeStack` pushed on `AsyncLocal` → `ScopeDisposable.Dispose` (`TryMarkDisposed`, pop through disposed ancestors) → `Scopes` walk and reverse | I4 I3 |
| F4 | Typed logger | `InMemoryLogger<T>` constructor (category from `typeof(T).FullName`) → delegates `Log` / `IsEnabled` / `BeginScope` / `LogEntries` / `Scopes` / `Capacity` to the inner `InMemoryLogger` | I1 I2 I4 I5 |
| F5 | Provider and DI | `ILoggingBuilder.AddInMemoryLogger(provider)` → `AddProvider` → `InMemoryLoggerProvider.CreateLogger` → `ConcurrentDictionary.GetOrAdd` → `LogEntries` / `Loggers` snapshots → `Dispose` | I5 I6 I3 I1 |
| F6 | Constructor guards | `InMemoryLogger(category, minLogLevel, capacity)` / `InMemoryLogger<T>(minLogLevel, capacity)` / `InMemoryLoggerProvider(minLogLevel)` → argument checks | I5 |
| F7 | Test suites | `Tests.Unit` (incl. `Globalization/*`, `ZeroAllocationTests`) → `Tests.Integration` (`AsyncScopeTests`, `ConcurrencyTests`, `ConcurrentProducersTests`) → `Tests.Fuzz` → `Tests.DocExamples` → Stryker (`stryker-config.json`) | I1 I2 I3 I4 I7 I10 |
| F8 | AOT and trim | `IsTrimmable` / `IsAotCompatible` in the csproj → `Tests.Aot` → `aot-smoke.yaml` | I9 I10 |
| F9 | Packaging and release | `Directory.Build.*` → pack → `PublicAPI.*.txt` analyzers → package validation baseline → SourceLink / reproducible build / published symbols → `release.yaml` → `docfx.yaml` | I8 I9 I10 |
| F10 | CI gates | `pr.yaml` (secrets scan, Detect .NET Projects, changelog fragment, InspectCode, Stages 1–5 with the coverage gate, DevSkim) → `scripts/build-pr.ps1` → stryker, fuzz, benchmarks, CodeQL, semgrep, scorecard, license audit, cross-platform differential | I10 I9 |
| F11 | Repo tooling | `scripts/` (`changelog.ps1`, `format.ps1`, `pin-actions.ps1`, `restack.ps1`, `security-alerts.ps1`, `tfm-parity.ps1`, `upgrade.ps1`, `Setup-*.ps1`, `Fix-BranchRuleset.ps1`, `Validate-DocsDeploy.ps1`) and `.githooks/pre-commit` | I10 |

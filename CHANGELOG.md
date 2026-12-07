# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-07

### Added

- The `net8.0`, `net10.0` and `net11.0` assets are marked trimmable and Native-AOT compatible (`IsTrimmable` / `IsAotCompatible`), so trimmed and AOT-published apps use the package without trim warnings. (#348)
- The package now ships a `net11.0` build (.NET 11, Standard Term Support to November 2028), and the unit and integration tests run on .NET 11. (#396)

### Fixed

- The `net8.0` asset depends on Microsoft.Extensions.Logging and Microsoft.Extensions.Logging.Abstractions 10.0.15, so `net8.0` and `net9.0` apps no longer get the "doesn't support net8.0" build warning from the 11.0 packages; every other asset depends on 11.0.0. (#427)
- The package no longer declares an unused `Microsoft.Extensions.DependencyInjection` dependency on `net462` (it still arrives transitively through `Microsoft.Extensions.Logging`), no longer asks consumers to accept the MIT licence on install, gains NuGet search tags, and its project URL uses the repository's real name (`In-memory-Logger`). (#342)
- A scope disposed before a scope nested inside it now leaves `Scopes` at once, and both scopes leave the stack once the inner one is disposed, instead of the outer scope staying reported for the rest of the async flow. (#433)

### Documentation

- The XML documentation gains compiled examples for the `InMemoryLogger` and `InMemoryLogger<T>` constructors, `Scopes` and `InMemoryLoggerProvider`, and the existing `AddInMemoryLogger` example now lists the `using` directives it needs. (#351)
- The `InMemoryLoggerProvider.CreateLogger` and constructor XML docs now say that a category name returns the same cached logger on every call and name the `capacity` parameter in the exception text. (#432)

### Internal

- Add docs/adr/ with a template, an index and retroactive ADRs for the pinned AssemblyVersion and the BannedSymbols.txt policy. (#129)
- Remove a redundant namespace qualifier, a redundant null-forgiving operator and an unused using directive from the library source; no behaviour change. (#282)
- Turn off implicit usings in the multi-target library and test projects and state every `using` explicitly, so each target framework compiles from the same directives; no behaviour change. (#285)
- Drop a redundant default-valued constructor argument in a unit test (code-scanning alert 26); no behaviour change. (#254)
- `Log` reuses the formatter adapter it stores in each entry when the same formatter comes back (as it does for every `LogInformation(...)`-style call), instead of allocating one per call; `Scopes` builds its result in a single array. No behaviour change. (#343)
- Add culture-invariance unit tests that run under en-US, tr-TR, de-DE, zh-CN, ar-SA and ja-JP. (#124)
- Add docs/migrations/ with a major-version migration guide template and the convention for using it. (#128)
- `dotnet pack` now runs package validation against the last published version (0.1.3), so a binary-breaking change fails the pack before it can be released. (#347)
- The public API files now record 2 member(s) that had shipped unrecorded; RS0016 is enforced at warning (error in Release) from now on. (#228)
- The shipped public API file now records nullability annotations for every reference-typed member, matching the annotations the library already declares. (#283)
- Add docs/REPRODUCIBLE-BUILD.md and a README "Verify the Build" link describing how a third party rebuilds and compares a release, including the known limits. (#134)
- Extend docs/REPRODUCIBLE-BUILD.md with the per-release reproducible-build-manifest.json (fields, how to compare against it) and a procedure for third parties to publish a signed verification attestation; correct the release build OS to windows-latest. (#134)
- Add a "Release path & compromise scope" appendix to SECURITY.md (OIDC release path, owner, package coordinates). (#130)
- Document in SECURITY.md how consumers verify a release: SLSA build-provenance attestation, CycloneDX SBOM, and the (not yet shipped) package signature. (#117)

## [0.1.3] - 2026-07-12

### Changed

- Dependabot bump: dotnet-dependencies group (4 packages).

## [0.1.2] - 2026-06-06

### Fixed

- `release.yaml`: removed a duplicate `verify-docs-build` job introduced
  during the vNext merge that made the workflow YAML invalid and
  prevented the v0.1.1 publish from firing on NuGet.org. Releasing as
  0.1.2 to avoid republishing under the 0.1.1 tag.

## [0.1.1] - 2026-06-06

Canonical maintenance round: PublicAPI baseline, AssemblyVersion pinning,
benchmarks scaffold, integration test project, CHANGELOG creation,
docfx D8 inline version picker, Stryker config, and the standard
template-sync follow-ups. See PR
[#98](https://github.com/Chris-Wolfgang/In-memory-Logger/pull/98) for
the full set of `Closes #N` references.

Note: v0.1.1 was tagged and a GitHub Release was published, but the
`publish-nuget` job never ran because of the workflow bug fixed in
0.1.2. No `0.1.1` package exists on NuGet.org — install `0.1.2` or
later.

## [0.1.0] - 2026-05-02

Initial release: `InMemoryLogger` (`ILogger` with a category string) and
`InMemoryLogger<T>` (`ILogger<T>`, category from `typeof(T)`), each
writing entries to a thread-safe in-memory collection with a configurable
minimum log level and initial capacity, plus scope capture via
`BeginScope`; `InMemoryLoggerProvider` and the `AddInMemoryLogger`
`ILoggingBuilder` extension for use through `ILoggerFactory` / DI.
Targets net462, netstandard2.0, netstandard2.1, net8.0 and net10.0.

[Unreleased]: https://github.com/Chris-Wolfgang/In-memory-Logger/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/Chris-Wolfgang/In-memory-Logger/compare/v0.1.3...v0.2.0
[0.1.3]: https://github.com/Chris-Wolfgang/In-memory-Logger/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/Chris-Wolfgang/In-memory-Logger/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/Chris-Wolfgang/In-memory-Logger/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/Chris-Wolfgang/In-memory-Logger/releases/tag/v0.1.0

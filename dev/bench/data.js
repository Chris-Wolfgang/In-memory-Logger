window.BENCHMARK_DATA = {
  "lastUpdate": 1796921400215,
  "repoUrl": "https://github.com/Chris-Wolfgang/In-memory-Logger",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "ad3b8eb04cbeb50a71496f81c87d254b41e23cfe",
          "message": "docs(docfx): replace B/W halo with logo's purple glow\n\nThe W's perceived color drifted because the navbar logo has a purple\nglow (feDropShadow flood-color=#7c23bb opacity=0.5 in logo.svg) that\nadds luminance around the glyph, while the favicon was using B/W halos\nthat don't contribute purple to the perceived color.\n\nSwitching to the SAME purple glow logo.svg uses:\n  filter: drop-shadow(0 0 2px rgba(124,35,187,0.5));\n\nEquivalent in CSS to logo.svg's\n  feDropShadow dx='0' dy='0' stdDeviation='2'\n               flood-color='#7c23bb' flood-opacity='0.5'\n\nDrops the prefers-color-scheme media query — same glow on light and\ndark tabs, matching logo.svg's behavior on its dark navbar background.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-08T12:57:21Z",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/ad3b8eb04cbeb50a71496f81c87d254b41e23cfe"
        },
        "date": 1780933397688,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 190.69174655278525,
            "unit": "ns",
            "range": "± 61.21306733136298"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.0005764458328485489,
            "unit": "ns",
            "range": "± 0.000616846100802947"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 58.9481870730718,
            "unit": "ns",
            "range": "± 2.450267150224334"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.196489120523135,
            "unit": "ns",
            "range": "± 0.0052951859891312986"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "9b05722970bbf71a3a5f2ad0d5765afb47765cbe",
          "message": "Bump the dotnet-dependencies group with 4 updates\n\nBumps Meziantou.Analyzer from 3.0.101 to 3.0.104\nBumps Microsoft.Extensions.DependencyInjection from 10.0.8 to 10.0.9\nBumps Microsoft.Extensions.Logging from 10.0.8 to 10.0.9\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.8 to 10.0.9\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.104\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-18T16:17:15-04:00",
          "tree_id": "380b1d6809107605f36557afeb645d5a19035586",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/9b05722970bbf71a3a5f2ad0d5765afb47765cbe"
        },
        "date": 1781814000056,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 198.78063686688742,
            "unit": "ns",
            "range": "± 67.82384643593944"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00012584403157234192,
            "unit": "ns",
            "range": "± 0.00020359778948166187"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 54.27594084541003,
            "unit": "ns",
            "range": "± 0.2728857410616078"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.16002660493056,
            "unit": "ns",
            "range": "± 0.006332970832200923"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "914fb80783e11e095df0451043c121af6cbdb8d7",
          "message": "Bump Meziantou.Analyzer and 2 others\n\nBumps Meziantou.Analyzer from 3.0.101 to 3.0.104\nBumps Microsoft.Extensions.DependencyInjection from 10.0.8 to 10.0.9\nBumps Microsoft.Extensions.Logging from 10.0.8 to 10.0.9\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.104\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 10.0.9\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-06-18T16:17:58-04:00",
          "tree_id": "6cbcdbc230db7b6c7d7f9315f13f7c7a70f456fd",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/914fb80783e11e095df0451043c121af6cbdb8d7"
        },
        "date": 1781814167601,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 207.12099838256836,
            "unit": "ns",
            "range": "± 65.74816565131876"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.0007466400663057963,
            "unit": "ns",
            "range": "± 0.0012932185298082347"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 60.48571294546127,
            "unit": "ns",
            "range": "± 0.14506896314849943"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 8.162947431206703,
            "unit": "ns",
            "range": "± 0.02518004481164418"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88071d9cdbd4e4122a2614fc40644bdb56f1cbd6",
          "message": "Merge pull request #162 from Chris-Wolfgang/dependabot/github_actions/github-actions-39b8605068\n\nbuild(deps): bump the github-actions group across 1 directory with 2 updates",
          "timestamp": "2026-06-28T12:07:16-04:00",
          "tree_id": "f49b35d0d1603026db8725342dfc85276e5a494e",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/88071d9cdbd4e4122a2614fc40644bdb56f1cbd6"
        },
        "date": 1782662995151,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 204.7412760257721,
            "unit": "ns",
            "range": "± 71.07367588795918"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 56.5405735373497,
            "unit": "ns",
            "range": "± 0.2355634703240846"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.170595208803813,
            "unit": "ns",
            "range": "± 0.009452001506797182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0e68f3de1ac6c7b01a959f67fca86a0ba4c38b5",
          "message": "Merge pull request #172 from Chris-Wolfgang/chore/release-v0.1.3\n\nchore: release v0.1.3",
          "timestamp": "2026-07-11T20:55:10-04:00",
          "tree_id": "76f9af3b42d22f7c94160464aba0f5f21f0b8ab4",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/a0e68f3de1ac6c7b01a959f67fca86a0ba4c38b5"
        },
        "date": 1783817881183,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 206.9873147805532,
            "unit": "ns",
            "range": "± 70.51024667188719"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.000711208830277125,
            "unit": "ns",
            "range": "± 0.0012318498288316111"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 59.21414856115977,
            "unit": "ns",
            "range": "± 0.6731660710683712"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 10.466623932123184,
            "unit": "ns",
            "range": "± 0.026182792536803536"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9028d1f0f1b384fdbe3c5a22639e50ea58711dd8",
          "message": "Merge pull request #177 from Chris-Wolfgang/dependabot/github_actions/github-actions-b93e283e24\n\nbuild(deps): bump the github-actions group across 1 directory with 2 updates",
          "timestamp": "2026-07-27T18:22:15-04:00",
          "tree_id": "ff29b13d772d1d3d41a8edc204f3859f2be62b33",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/9028d1f0f1b384fdbe3c5a22639e50ea58711dd8"
        },
        "date": 1785191096413,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 206.69237581888834,
            "unit": "ns",
            "range": "± 64.61926812614898"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00015994285543759665,
            "unit": "ns",
            "range": "± 0.0002757316272609933"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 59.16577204068502,
            "unit": "ns",
            "range": "± 0.4443522499593025"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 8.41994939247767,
            "unit": "ns",
            "range": "± 0.192457161812574"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "249b1dc1c8b8c9a7fa9c8cfcd07910098c84373a",
          "message": "Merge pull request #178 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks/dotnet-dependencies-34b4a3148d\n\nBump the dotnet-dependencies group with 6 updates",
          "timestamp": "2026-07-27T18:39:45-04:00",
          "tree_id": "4e9c6503086156f2e64e2c7db3de30e4b7ed1444",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/249b1dc1c8b8c9a7fa9c8cfcd07910098c84373a"
        },
        "date": 1785192150477,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 206.3567326863607,
            "unit": "ns",
            "range": "± 63.53787530471436"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.0006544676919778188,
            "unit": "ns",
            "range": "± 0.0006201607972609234"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 61.616262356440224,
            "unit": "ns",
            "range": "± 0.720093294511269"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 8.277044504880905,
            "unit": "ns",
            "range": "± 0.007696069672767115"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "642d7663ecd6fa542e1b1db2338586d62b9aa421",
          "message": "Merge pull request #188 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks/dotnet-dependencies-37908c29fe\n\nBump the dotnet-dependencies group with 7 updates",
          "timestamp": "2026-08-13T17:28:52-04:00",
          "tree_id": "1c6f76987b50026bcad14793523f66bcdac6894b",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/642d7663ecd6fa542e1b1db2338586d62b9aa421"
        },
        "date": 1786656697514,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 220.79027271270752,
            "unit": "ns",
            "range": "± 82.12439020044981"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00002343331774075826,
            "unit": "ns",
            "range": "± 0.00004058769691689845"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 59.87335123618444,
            "unit": "ns",
            "range": "± 1.2570529497963814"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.7162953068812685,
            "unit": "ns",
            "range": "± 0.08607153944414038"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "648432691df1eca84ed43a8d8de29c317f4bfecd",
          "message": "Bump Meziantou.Analyzer and 4 others (#206)\n\nBumps Meziantou.Analyzer from 3.0.200 to 3.0.259\nBumps Microsoft.Extensions.DependencyInjection from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging from 10.0.11 to 10.0.12\nBumps Microsoft.SourceLink.GitHub from 10.0.400 to 10.0.401\nBumps SonarAnalyzer.CSharp from 10.33.0.1635 to 10.34.0.3385\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.259\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.401\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.34.0.3385\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-16T22:15:14-04:00",
          "tree_id": "5d25a04527177c7a4d05675b18b612f1ebb6ed43",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/648432691df1eca84ed43a8d8de29c317f4bfecd"
        },
        "date": 1789611483290,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 197.78307755788168,
            "unit": "ns",
            "range": "± 65.4309724280654"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.0001507041354974111,
            "unit": "ns",
            "range": "± 0.00026102721959226033"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 57.20723388592402,
            "unit": "ns",
            "range": "± 0.14578382118057656"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.231451327602069,
            "unit": "ns",
            "range": "± 0.0031297835444259138"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "604efd25b47f748d62d458bc7bce7150713c93e6",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#204)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n3 already exact, 39 line(s) rewritten, 39 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T22:28:07-04:00",
          "tree_id": "1018be6faf3b282c91d4d8c3bc35b37b47b4d03f",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/604efd25b47f748d62d458bc7bce7150713c93e6"
        },
        "date": 1789612256457,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 196.73522996902466,
            "unit": "ns",
            "range": "± 64.19752842535559"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00020156241953372955,
            "unit": "ns",
            "range": "± 0.00034911635152893314"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 52.87987186511358,
            "unit": "ns",
            "range": "± 0.3896867199992643"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.147660911083221,
            "unit": "ns",
            "range": "± 0.002734661147115328"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d5b4b4e8bd3174cce9a5c956d896a11b2c7b9a3",
          "message": "build(publicapi): record 2 shipped member(s) the analyzer never saw (#228)\n\nrepo-template#611 raises RS0016 (public symbol not declared in the PublicAPI\nfiles) from the blanket 'suggestion' to warning, which is an error in Release.\nUntil now only RS0017 fired, so the files could lose entries but never notice\nan addition. This records every member RS0016 reports today so the enforcing\n.editorconfig can land green on top.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-21T15:36:32-04:00",
          "tree_id": "11477edefa6ff69c71654c5656ded2966641762f",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/0d5b4b4e8bd3174cce9a5c956d896a11b2c7b9a3"
        },
        "date": 1790019606279,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 212.5442754427592,
            "unit": "ns",
            "range": "± 105.10724869920647"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00023685147364934286,
            "unit": "ns",
            "range": "± 0.0004102387862082229"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 57.96632872025172,
            "unit": "ns",
            "range": "± 0.1610523181643525"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 14.701087127129236,
            "unit": "ns",
            "range": "± 0.04996457207460781"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44e57aec0e1ee6e38b7bbea84c8c2b917428f05f",
          "message": "build(deps): bump the github-actions group with 4 updates (#278)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/v1.22.1...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T20:19:03-04:00",
          "tree_id": "365249d73b9601add0b7ea14674c24d3f5731038",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/44e57aec0e1ee6e38b7bbea84c8c2b917428f05f"
        },
        "date": 1791678815235,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 228.40104548136392,
            "unit": "ns",
            "range": "± 109.30328776394656"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00041169673204421997,
            "unit": "ns",
            "range": "± 0.0004409026846643245"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 58.6239977478981,
            "unit": "ns",
            "range": "± 0.5866972356068081"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 17.175694783528645,
            "unit": "ns",
            "range": "± 0.0020547563874452465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfe2df31d6a213518c3be1cfa3e600f6d1a5272f",
          "message": "chore(benchmarks): remove unused using directive (#280)\n\n`using System;` in InMemoryLoggerBenchmarks.cs is unused; the project\ntargets net10.0 only with ImplicitUsings disabled, so this is not a\nmulti-TFM artifact.\n\nFixes code-scanning alert #32 (RedundantUsingDirective).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T14:48:58-04:00",
          "tree_id": "256199bfcba5407afee7fbffe383bc3541edaf04",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/bfe2df31d6a213518c3be1cfa3e600f6d1a5272f"
        },
        "date": 1791831131084,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 232.83424496650696,
            "unit": "ns",
            "range": "± 106.60688883493854"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.00009761999050776164,
            "unit": "ns",
            "range": "± 0.00016908278339383467"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 61.032963951428734,
            "unit": "ns",
            "range": "± 0.4720295988461637"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 17.162005970875423,
            "unit": "ns",
            "range": "± 0.008115302231394042"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a596d434724db189baa9211b7c2e1a421b2a055a",
          "message": "refactor: clear InspectCode findings in library source (#282)\n\n- InMemoryLogger.cs: drop the redundant `System.Threading.` qualifier on\n  the NET9+ `Lock` field (`using System.Threading;` is already present).\n- InMemoryLogger.cs: drop the redundant `!` on the formatter-lambda\n  argument; LogEntry<object>'s formatter parameter is non-nullable object.\n- InMemoryLoggerBuilderExtensions.cs: remove the unused\n  `using Microsoft.Extensions.DependencyInjection;` (ServiceCollection is\n  only named inside an XML-doc <code> sample, which is not resolved).\n\nFixes code-scanning alerts #28, #30, #37, #48.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T15:50:52-04:00",
          "tree_id": "469b336858c1059bef692f5945862f81119bb1c2",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/a596d434724db189baa9211b7c2e1a421b2a055a"
        },
        "date": 1791834907129,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 258.8400438626607,
            "unit": "ns",
            "range": "± 119.03495332798056"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.021658590684334438,
            "unit": "ns",
            "range": "± 0.01339416812535486"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 61.61509398619334,
            "unit": "ns",
            "range": "± 0.16029711909725589"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 16.389825244744618,
            "unit": "ns",
            "range": "± 0.25594457998374626"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f5dd8316a6b64efcfd0f549fda4fb289981221d",
          "message": "build(publicapi): record nullability annotations in PublicAPI.Shipped.txt (#283)\n\nThe file declares #nullable enable but 12 entries lacked their `!`\nannotations, so PublicApiAnalyzers reported RS0036 on every TFM\n(net462, netstandard2.0, netstandard2.1, net8.0, net10.0). Entries now\nmatch the annotated signatures the analyzer reports.\n\nFixes code-scanning alerts #10-#21 (RS0036).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T16:12:31-04:00",
          "tree_id": "764706846aecff0afb1a21766fa694ee2afce6ee",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/6f5dd8316a6b64efcfd0f549fda4fb289981221d"
        },
        "date": 1791836122862,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 197.22412474950156,
            "unit": "ns",
            "range": "± 64.9387695408566"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.0014088228344917297,
            "unit": "ns",
            "range": "± 0.0024401527282028753"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 56.223945677280426,
            "unit": "ns",
            "range": "± 0.7340551893760517"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.132529869675636,
            "unit": "ns",
            "range": "± 0.003684538146871204"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71246753c1ece95235d619dfdf81d094b772950d",
          "message": "chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#285)\n\n* chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects)\n\nTurn off ImplicitUsings in the multi-target library and test projects,\ndrop the global <Using Include=\"Xunit\" />, and add the using directives\neach test file needs. With implicit usings on, InspectCode (one modern\nTFM slice) flags usings that net462/netstandard2.x need as redundant.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: explicit usings in the test files main added after this branch\n\nConcurrentProducersTests.cs and TestFormatters.cs landed on main relying on\nimplicit usings, which this PR turns off. Adds the using System; they need.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T16:41:24-04:00",
          "tree_id": "582dc1e7d398d04b182424de130def0d4870a21f",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/71246753c1ece95235d619dfdf81d094b772950d"
        },
        "date": 1791837848737,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 205.23521645863852,
            "unit": "ns",
            "range": "± 64.69669955354081"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 57.38345515727997,
            "unit": "ns",
            "range": "± 0.10483865365479125"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 8.619762316346169,
            "unit": "ns",
            "range": "± 0.01409282811239649"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfe6c865e93d15f67038e7fd63af709a49d0a61f",
          "message": "Bump the dotnet-dependencies group with 7 updates (#302)\n\nBumps cyclonedx from 6.2.0 to 6.3.1\nBumps Meziantou.Analyzer from 3.0.294 to 3.0.303\nBumps Microsoft.Extensions.DependencyInjection from 10.0.12 to 10.0.13\nBumps Microsoft.Extensions.Logging from 10.0.12 to 10.0.13\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.12 to 10.0.13\nBumps Microsoft.SourceLink.GitHub from 10.0.401 to 10.0.402\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.7.23 to 18.12.1\n\n---\nupdated-dependencies:\n- dependency-name: cyclonedx\n  dependency-version: 6.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.303\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.13\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.402\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.12.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T13:58:18-04:00",
          "tree_id": "92917fd32f6eeb8fe6c0afb6b931a0e4e610dbf1",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/cfe6c865e93d15f67038e7fd63af709a49d0a61f"
        },
        "date": 1792087242032,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 157.94173789024353,
            "unit": "ns",
            "range": "± 48.15353220476954"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 45.39248365163803,
            "unit": "ns",
            "range": "± 0.4762418208562778"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 6.386812585095565,
            "unit": "ns",
            "range": "± 0.003050838613821687"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ffa03e5050184dc0c7523fa786a25f754e6497d0",
          "message": "Bump certifi 2026.7.22 -> 2026.10.18 in semgrep requirements (supersedes #369) (#371)\n\nApplies only the certifi pin and hashes from #369. Dependabot regenerated\nsemgrep.txt without --override semgrep-overrides.txt, which would drop the\nmcp and OpenTelemetry overrides kept by the PRs below; this commit keeps them.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:39:12-05:00",
          "tree_id": "ccfd676ea1a7191d6c5be1b31c038a3cbea7b169",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/ffa03e5050184dc0c7523fa786a25f754e6497d0"
        },
        "date": 1793645910942,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 196.9021271864573,
            "unit": "ns",
            "range": "± 104.99002146881074"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.021343888714909554,
            "unit": "ns",
            "range": "± 0.008098182944555212"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 33.30970120429993,
            "unit": "ns",
            "range": "± 0.43511539764831914"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 12.050238336126009,
            "unit": "ns",
            "range": "± 0.02468956587762992"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb2fe73941759e29f840b91518b7be71d7cfb1ab",
          "message": "Bump the dotnet-dependencies group with 9 updates (#403)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.320 to 3.0.325\nBumps Microsoft.Extensions.DependencyInjection from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.325\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T10:02:15-05:00",
          "tree_id": "ee0ffd1179ac473b5afd2fe3d9a21af1a035f445",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/cb2fe73941759e29f840b91518b7be71d7cfb1ab"
        },
        "date": 1794496950284,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 304.7638525168101,
            "unit": "ns",
            "range": "± 156.38018047583404"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 57.79442608356476,
            "unit": "ns",
            "range": "± 0.3351659263718035"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 7.12703017393748,
            "unit": "ns",
            "range": "± 0.0017515779239661235"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e685690eb7eeb4e8592b871358b83c3205f717c1",
          "message": "docs+test: compiled <example> blocks (DocExamples project) and examples for the public API (#351)\n\n* docs+test: compiled <example> blocks (DocExamples project) and examples for the public API\n\nRefs #120\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* build: align Microsoft.Extensions.DependencyInjection with the library's 10.0.14\n\nThe library now brings Microsoft.Extensions.Logging 10.0.14, so a direct 10.0.13\nreference fails restore with NU1605 (package downgrade) under warnings-as-errors.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* build: bump Microsoft.Extensions.DependencyInjection to 11.0.0 in Tests.DocExamples\n\nmain's #403 moved the library to Microsoft.Extensions.Logging 11.0.0, which\nneeds DependencyInjection >= 11.0.0; the 10.0.14 pin is now a NU1605 downgrade.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T14:14:22-05:00",
          "tree_id": "c5c4f0078dc726b8b55903dc04d688d0f68eedd0",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/e685690eb7eeb4e8592b871358b83c3205f717c1"
        },
        "date": 1794512516560,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogInformation",
            "value": 96.83952422936757,
            "unit": "ns",
            "range": "± 75.75177010357274"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.003081072742740313,
            "unit": "ns",
            "range": "± 0.005336574532241815"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 31.07769646247228,
            "unit": "ns",
            "range": "± 0.7700343472484646"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesIndexer",
            "value": 11.911596139272055,
            "unit": "ns",
            "range": "± 0.015500261012851131"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "311ad54dcddb9fca8936ad3515e1029518314587",
          "message": "test: run the unit suite as a Native AOT executable (Tests.Aot, xunit.v3.aot) (#360)\n\n* test: run the unit suite as a Native AOT executable (Tests.Aot, xunit.v3.aot)\n\nAdds tests/Wolfgang.Extensions.Logging.InMemoryLogger.Tests.Aot: a net10.0 Exe that links\nthe Tests.Unit sources and builds them with xunit.v3.aot 4.0.2 (source-generated, no\nreflection), with PublishAot/PublishTrimmed/IsAotCompatible, so the same 52 tests run as a\nnative binary. The 2.x unit project is unchanged. Fleet AOT standard (2026-10-30).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs: document .NET 10 as the lowest version supported for Native AOT\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* build: align Microsoft.Extensions.DependencyInjection with the library's 10.0.14\n\nThe library now brings Microsoft.Extensions.Logging 10.0.14, so a direct 10.0.13\nreference fails restore with NU1605 (package downgrade) under warnings-as-errors.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* build: bump Microsoft.Extensions.DependencyInjection to 11.0.0 in Tests.Aot\n\nmain's #403 moved the library to Microsoft.Extensions.Logging 11.0.0, which\nneeds DependencyInjection >= 11.0.0; the 10.0.14 pin is now a NU1605 downgrade.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T20:11:57-05:00",
          "tree_id": "6e91e7d23ac5c367f91a47a0b4261ef93318d57d",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/311ad54dcddb9fca8936ad3515e1029518314587"
        },
        "date": 1794532426522,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 61.72987453333334,
            "unit": "ns",
            "range": "± 1.6534333470141134"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 1.263437317063411,
            "unit": "ns",
            "range": "± 0.012626126973030664"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.3562018349766731,
            "unit": "ns",
            "range": "± 0.0077343581651015845"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 55.92696565389633,
            "unit": "ns",
            "range": "± 0.25267579211506414"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 2811.0575688680015,
            "unit": "ns",
            "range": "± 16.811926868739175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80b51bd3b7a96c360a1975bc89c7025be0cb0381",
          "message": "build(deps): Bump the github-actions group across 1 directory with 5 updates (#406)\n\nBumps the github-actions group with 5 updates in the / directory:\n\n| Package | From | To |\n| --- | --- | --- |\n| [actions/setup-python](https://github.com/actions/setup-python) | `7.0.0` | `7.1.0` |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.39.1` | `4.39.3` |\n| [actions/setup-dotnet](https://github.com/actions/setup-dotnet) | `6.0.0` | `6.1.0` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.39.1` | `4.39.3` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.39.1` | `4.39.3` |\n\n\n\nUpdates `actions/setup-python` from 7.0.0 to 7.1.0\n- [Release notes](https://github.com/actions/setup-python/releases)\n- [Commits](https://github.com/actions/setup-python/compare/v7...6d4fd22b20465ccc0f7354476588e8df7c9ca0e0)\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-python\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T23:08:13-05:00",
          "tree_id": "06dfee5d60ffaf64071a9b0c45cb0b3da1f4b3b3",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/80b51bd3b7a96c360a1975bc89c7025be0cb0381"
        },
        "date": 1794543024676,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 71.174787,
            "unit": "ns",
            "range": "± 0.3205861930020056"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.3258325830101967,
            "unit": "ns",
            "range": "± 0.004173807675330897"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.3264584814508756,
            "unit": "ns",
            "range": "± 0.00526555003914764"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 63.19711752732595,
            "unit": "ns",
            "range": "± 0.3029244721760939"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 4365.862060546875,
            "unit": "ns",
            "range": "± 19.05086543952926"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bde1d4e277b757f55286846418c2fb034e136912",
          "message": "docs(readme): state the five-leg test matrix (#394) (#422)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T08:28:59-05:00",
          "tree_id": "c60813bbf63e56eda78dbfe4b318914767f7146c",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/bde1d4e277b757f55286846418c2fb034e136912"
        },
        "date": 1795181563590,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 62.40779186666666,
            "unit": "ns",
            "range": "± 2.58602177611411"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 1.2476483955979347,
            "unit": "ns",
            "range": "± 0.00235008051091255"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.3264008288582166,
            "unit": "ns",
            "range": "± 0.003447282517153448"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 60.659961899121605,
            "unit": "ns",
            "range": "± 1.126524447128872"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 3669.652016321818,
            "unit": "ns",
            "range": "± 167.21691326186888"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ed18b01020c0fca44a647be04ba190534303464",
          "message": "build: keep the net8.0 asset on Microsoft.Extensions.Logging 10.0.x (#427) (#434)\n\nMicrosoft.Extensions.Logging 11.0.0 has no net8.0/net9.0 assets and its buildTransitive\ntargets warn on those TFMs, so every net8.0/net9.0 consumer of the unreleased package got\n\"doesn't support net8.0\" warnings. The net8.0 reference is now 10.0.15; every other TFM\nkeeps 11.0.0. Dependabot ignores semver-major bumps of the two packages so the grouped\nupdate does not push the net8.0 reference back to 11.x. The stale 10.0.14 fragment is\nreplaced. SuppressTfmSupportBuildWarnings stays in src: SourceLink 11.0.100's build-only\nSystem.IO.Hashing 11.0.0 warns on net8.0 otherwise (comment added).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T08:50:01-05:00",
          "tree_id": "cad0eec5ee7b2004da87744dbde99ee29ec07411",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/6ed18b01020c0fca44a647be04ba190534303464"
        },
        "date": 1795269162454,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 60.96638133333334,
            "unit": "ns",
            "range": "± 0.8763477886142106"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 1.2756247060994308,
            "unit": "ns",
            "range": "± 0.0331519969811887"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.3532741976281007,
            "unit": "ns",
            "range": "± 0.009136249969704562"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 48.12391324838003,
            "unit": "ns",
            "range": "± 0.40195375864699145"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 3012.680506388346,
            "unit": "ns",
            "range": "± 17.07849752621787"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cac71166c7d91fe0259e6a624151ad8847950c9",
          "message": "Release v0.2.0 — net11.0 asset, AOT/trim compatible, scope dispose fix (#465)\n\n* release: v0.2.0\n\nBump Wolfgang.Extensions.Logging.InMemoryLogger 0.1.3 -> 0.2.0 and\nassemble CHANGELOG [0.2.0] from 21 fragments. 0.x policy: every 0.x\nrelease is a minor bump; this cycle also adds the net11.0 asset and\nAOT/trim compatibility. AssemblyVersion (1.0.0.0, fixed) and\nPackageValidationBaselineVersion (0.1.3) unchanged; PublicAPI.Unshipped\nwas already empty.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:38:50-05:00",
          "tree_id": "4caf97f2aa0f4ad8774d54d83f0c1edeb2d7f5e9",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/1cac71166c7d91fe0259e6a624151ad8847950c9"
        },
        "date": 1796665261420,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 53.82111333333334,
            "unit": "ns",
            "range": "± 1.8838538598334345"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.47924014553427696,
            "unit": "ns",
            "range": "± 0.0029952388236497026"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.002052983889977137,
            "unit": "ns",
            "range": "± 0.003555872404560796"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 29.55995003382365,
            "unit": "ns",
            "range": "± 0.3530246182689605"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 1811.1613496144612,
            "unit": "ns",
            "range": "± 10.684942218608061"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1182e75656a99d91806b1b209ee7383eaed49a2d",
          "message": "chore(pack): advance PackageValidation baseline to 0.2.0 (#468)\n\n* chore(pack): advance PackageValidation baseline to 0.2.0\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks after perf-impact-acknowledged label\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T08:33:59-05:00",
          "tree_id": "f87e98191d16263927f94fd9ea4119594d1b3fa5",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/1182e75656a99d91806b1b209ee7383eaed49a2d"
        },
        "date": 1796736951675,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 52.86003473333333,
            "unit": "ns",
            "range": "± 2.2616346796977567"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 1.5801307012637456,
            "unit": "ns",
            "range": "± 0.009962294514528054"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.27937530477841693,
            "unit": "ns",
            "range": "± 0.0031950802147339952"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 39.76096296310425,
            "unit": "ns",
            "range": "± 1.3190159552167615"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 2074.701047261556,
            "unit": "ns",
            "range": "± 58.34624602170689"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47ca9cece06fd8c98ec2f8e05d05c2601f2683d6",
          "message": "Bump the dotnet-dependencies group with 10 updates (#470)\n\nBumps docfx from 2.81.0 to 2.82.0\nBumps dotnet-reportgenerator-globaltool from 5.6.1 to 5.6.3\nBumps jetbrains.resharper.globaltools from 2026.3.0.2 to 2026.3.1\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.347\nBumps Microsoft.Extensions.DependencyInjection from 11.0.0 to 11.0.1\nBumps Microsoft.Extensions.Logging from 11.0.0 to 11.0.1\nBumps Microsoft.Extensions.Logging.Abstractions from 11.0.0 to 11.0.1\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps SonarAnalyzer.CSharp from 10.37.0.15768 to 10.38.0.16364\nBumps xunit.v3.aot from 4.0.3 to 4.0.4\n\n---\nupdated-dependencies:\n- dependency-name: docfx\n  dependency-version: 2.82.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.347\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.38.0.16364\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.v3.aot\n  dependency-version: 4.0.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-10T11:48:05-05:00",
          "tree_id": "a0294e5124a39c12e7bb0f122a2799f1e5b59eba",
          "url": "https://github.com/Chris-Wolfgang/In-memory-Logger/commit/47ca9cece06fd8c98ec2f8e05d05c2601f2683d6"
        },
        "date": 1796921398100,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerAppendBenchmarks.LogInformation",
            "value": 52.7863264,
            "unit": "ns",
            "range": "± 0.4656501988775683"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogBelowMinimum",
            "value": 0.4660766776651144,
            "unit": "ns",
            "range": "± 0.006323973110429454"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.IsEnabled",
            "value": 0.03176417015492916,
            "unit": "ns",
            "range": "± 0.02988791455601696"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.BeginScopeRoundtrip",
            "value": 27.024165670077007,
            "unit": "ns",
            "range": "± 0.18670002538657499"
          },
          {
            "name": "Wolfgang.Extensions.Logging.InMemoryLogger.Benchmarks.InMemoryLoggerBenchmarks.LogEntriesSnapshot",
            "value": 1677.8859004974365,
            "unit": "ns",
            "range": "± 80.9226520040817"
          }
        ]
      }
    ]
  }
}
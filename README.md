<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/header-light.svg">
  <img alt="Aleksandrs Drozdovs, software engineer, Dublin, Ireland" src="assets/header-light.svg" width="840">
</picture>

Computer Science and Software Engineering graduate, Maynooth University, 2026 (2:1). Based in Dublin.

Open to graduate roles in software engineering, quant development and data.

[Portfolio](https://aleksandrs-portfolio.vercel.app) · [CV](https://aleksandrs-portfolio.vercel.app/cv.pdf) · [LinkedIn](https://www.linkedin.com/in/aleksandrsdrozdovs/) · [Email](mailto:aleksandrs.drozdovs2005@gmail.com)

## How I build

Java is my strongest language: the first language I learned, the one I used most at college, and the language of all my LeetCode practice. None of my public repos is hand-written: in every project I set the design and what counts as a pass, Claude Code writes the code, and tests decide if it is done.

## Merged upstream

Six of my pull requests are merged into other teams' projects. Their maintainers reviewed them and their test suites had to pass. Like my other work outside Java, they were built with Claude Code. Each link is the pull request itself, newest first.

- **soccerdata** [#965](https://github.com/probberechts/soccerdata/pull/965), October 2026: the library parsed English month abbreviations such as "Aug" with the system locale, so it failed under a non-English one. Replaced that with a fixed English lookup at both call sites, with regression tests that run under a Spanish locale.
- **hflow** (Hebbian Robotics) [#288](https://github.com/Hebbian-Robotics/hflow/pull/288), August 2026: transform content refusals were filed under the catch-all infrastructure bucket, so an operator retrying by failure kind would retry a batch that could never succeed. Added a dedicated exception and a source-unsupported failure kind, and updated the docs to match.
- **narwhals** [#3856](https://github.com/narwhals-dev/narwhals/pull/3856), August 2026: on the pandas-like backend, `from_dicts` used the schema only as a dtype hint and ignored its column selection and order. Fixed by reindexing to the schema's columns before the dtype cast, with tests for reordered, extra and missing keys.
- **exchange_calendars** [#593](https://github.com/gerrymanoim/exchange_calendars/pull/593), August 2026: a trading calendar for the Dubai Financial Market (XDFM), with holidays taken from DFM and Nasdaq Dubai circulars and cited inline. It starts at the 2022 date the UAE moved to a Monday to Friday week, which avoids modelling the old week with code that has an open upstream bug.
- **holidays** [#3748](https://github.com/vacanza/holidays/pull/3748), August 2026: Russian as a supported language for Latvia's holidays, with the holiday names translated into Russian and a localisation test.
- **yfinance** [#2936](https://github.com/ranaroussi/yfinance/pull/2936), August 2026: an earlier, changelogged release changed which timezone the index returned by `download()` carries, but the docstring never stated the contract either way. Documented it: docstring only, no behaviour change.

## Selected work

| Project | What it is | Links |
| --- | --- | --- |
| **Options Pricing Engine** | Three option pricers (Black-Scholes, a CRR binomial tree and a seeded Monte Carlo) that check each other through seven numerical gates, then recover the volatility smile from a real SPY option chain. Built in one day with Claude Code to a test-first plan; 59 tests. | [Source](https://github.com/aleks-drozy/options-pricing-engine) · [Live](https://aleks-drozy.github.io/options-pricing-engine/) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/options-pricing-engine) |
| **Quant Strategy Research Program** | A six-phase, pre-registered test of whether my final-year strategy's +$28,400 backtest edge was real. Across about 10 years and three futures markets (1,402 out-of-sample trades), it was not. 176 tests. | [Source](https://github.com/aleks-drozy/fyp-strategy-engine) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/fyp-strategy-engine) |
| **jobq** | A durable single-node job queue in Go, standard library only, with a write-ahead log. A crash harness kills it mid-write across 5 rounds: zero acknowledged jobs lost, zero resurrected. | [Source](https://github.com/aleks-drozy/jobq) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/jobq) |
| **Irish Property Price Index** | A mix-adjusted house price index over 797,774 Property Price Register sales, built in SQL as 14 dbt models with 91 dbt tests and checked for direction against the CSO's official index. | [Source](https://github.com/aleks-drozy/irish-property-price-index) · [Live](https://aleks-drozy.github.io/irish-property-price-index/dashboard/) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/irish-property-price-index) |
| **registry-resolve** | Links three open Irish registers (about 821K companies, about 11K charities and procurement awards with no supplier ID): exact joins first, Splink probabilistic matching for the rest, scored against about 300 human-labelled pairs. 224 unit tests. | [Source](https://github.com/aleks-drozy/registry-resolve) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/registry-resolve) |
| **Alpha Signal Lab** | Tests whether gradient boosting on 12 price and volume features beats plain momentum on 5-day equity returns. A deliberately leaky copy of the pipeline scores a rank IC of 0.1506; the honest one scores 0.0100. | [Source](https://github.com/aleks-drozy/alpha-signal-lab) · [Live](https://aleks-drozy.github.io/alpha-signal-lab/) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/alpha-signal-lab) |
| **Prompt Placebo** | A pre-registered experiment on whether six 2023-era prompt techniques still improve accuracy on 2026 models, with the method and verdict rule hash-frozen before any full run. None of 39 comparisons earned a still-works verdict: 20 placebo, 17 inconclusive, 2 harmful. | [Source](https://github.com/aleks-drozy/prompt-placebo) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/prompt-placebo) |

**How it was built:** Directed by me. Designed and built with Claude Code. Checked by tests and CI: the research program and the property index. Checked by tests: the pricing engine, jobq, registry-resolve and Alpha Signal Lab.

## Research that publishes its own results

Four studies, each published with its pass rule fixed before the run.

- **Quant Strategy Research Program**: edge disproven. [Case study](https://aleksandrs-portfolio.vercel.app/projects/fyp-strategy-engine)
- **Prompt Placebo**: none of 39 comparisons earned a still-works verdict: 20 placebo, 17 inconclusive, 2 harmful. [Case study](https://aleksandrs-portfolio.vercel.app/projects/prompt-placebo)
- **Football Career Trajectory Model**: NOT PROVEN. A pre-registered Monte Carlo model over 24,057 player-seasons, with a public predictions ledger. [Source](https://github.com/aleks-drozy/football-trajectory) · [Live](https://aleks-drozy.github.io/football-trajectory/) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/football-trajectory)
- **Polymarket Favourite Bias**: NOT PROVEN. A pre-registered backtest over 2,418 resolved markets: favourites win 90.6% of bets and still lose about 1% after fees. [Source](https://github.com/aleks-drozy/polymarket-favourite-bias) · [Case study](https://aleksandrs-portfolio.vercel.app/projects/polymarket-favourite-bias)

**Alpha Signal Lab**: the success bar is in [`specs/methodology.md`](https://github.com/aleks-drozy/alpha-signal-lab/blob/master/specs/methodology.md), committed with the first results. Verdict: NULL. The model does not beat plain momentum. [Case study](https://aleksandrs-portfolio.vercel.app/projects/alpha-signal-lab)

## AI-agent-built Java projects, commissioned by me

I set up the process, commissioned each project and chose to publish it. Everything else was done by AI agents (Claude Code) working from a spec: a separate agent that wrote the expected answers, builder agents, a test-engineer agent, four reviewer agents, CI, and a five-seat board of AI reviewers that had to approve the result. I did not hand-write the code, and each README says so. These seven are not evidence of my own Java.

Every README says: "Commissioned by Alex. Researched, chosen, designed, written and tested by AI agents."

- AI-agent-built · [webhook-reliability-lab](https://github.com/aleks-drozy/webhook-reliability-lab): sends signed webhooks with duplicates, late and forged deliveries to a correct receiver and to 13 receivers broken on purpose. Everything is local and made up. 95 JUnit tests.
- AI-agent-built · [fund-report-preflight](https://github.com/aleks-drozy/fund-report-preflight): checks a fund manager's AIFMD Annex IV report before upload against ESMA's schema and 21 of the Central Bank of Ireland's 183 published data-quality codes. Not a compliance tool; submits nothing. 99 JUnit tests.
- AI-agent-built · [eu261-rules-engine](https://github.com/aleks-drozy/eu261-rules-engine): EU261 flight delay and cancellation rules as decision tables, each row citing its article, with 70 worked cases. Not legal advice. 237 JUnit tests.
- AI-agent-built · [route-reconcile](https://github.com/aleks-drozy/route-reconcile): compares a model of Linux kernel routes with an invented switch table, shows where traffic would differ and plans the fixes in a safe order. The switch table format is invented. 261 JUnit tests.
- AI-agent-built · [failover-bench](https://github.com/aleks-drozy/failover-bench): simulates a three-link gateway under the Linux bonding active-backup rules and replays any run exactly from a seed. A model, not tested against a real kernel or hardware. 213 JUnit tests.
- AI-agent-built · [defined-terms-check](https://github.com/aleks-drozy/defined-terms-check): reads a contract draft and lists defined terms that are missing, unused, defined twice or inconsistent. Fixed rules, not an LLM. Not legal advice. 115 JUnit tests.
- AI-agent-built · [bond-auction-recompute](https://github.com/aleks-drozy/bond-auction-recompute): rebuilds the published prices of US Treasury note and bond auctions from their yields with the regulation's formulas, in exact fractions. Works from a dated copy of public results; not investment advice. 240 JUnit tests.

Test totals are from each repo's latest CI run, checked on 2 December 2026. Each total includes one skipped test.

## Stack

- **Strongest language:** Java.
- **Built with Claude Code and checked with tests:** Python, TypeScript, Go, SQL, PowerShell.
- **Data and research:** pandas, NumPy, pytest, scikit-learn, LightGBM, dbt, DuckDB, Splink.
- **Tools:** Claude Code, Anthropic API, Next.js, FastAPI, Supabase, Electron, GitHub Actions, Vercel.

## Education and experience

- **Education:** BSc (Hons) Computer Science and Software Engineering, Maynooth University, 2026, 2:1.
- **Experience:** Quantitative researcher and software engineer, DLT Capital, six-month full-time internship, February to July 2025 (about $15K live trading profit, self-reported).

In every project I work with Claude Code. I set the question, the design and what counts as a pass, it writes the code, and tests decide whether it is done. The seven AI-agent-built projects above were built by AI agents end to end. I did not hand-write them.

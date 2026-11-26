# NestEgg — Household Budget

[![Make the best household budget site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/imusic-487/best-household-budget-site-v2/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/imusic-487/best-household-budget-site-v2/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

NestEgg keeps one household's money in plain sight: what came in, what went
out, what is due, and what is being saved for. It is a working budget site for
the Alvarez household — Sofia, Daniel and Lucia — with their real November and
October 2026 figures, and every control does what it says.

## What it does

- **Dashboard** — income, spending and what's left for the month, a donut of
  spending by category, bills still due, and savings so far.
- **Spending** — every expense, with search, category filter, add and delete.
  Adding one updates the dashboard, budgets and insights at once.
- **Budgets** — a limit per category with a progress bar; click a limit to
  change it, and the warnings follow the numbers you set.
- **Bills** — eleven recurring bills with due dates; mark each paid or unpaid
  and the "still due" total moves with it.
- **Savings** — three goals (emergency fund, summer holiday, new car deposit)
  with progress and an add-money form each.
- **Insights** — a six-month spending trend, findings computed from the same
  figures on the other pages, and three concrete things to try next month.

Switch between November and October 2026 in the header; everything you add
or change is saved in localStorage on your own device and never leaves it.

## Running it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open it in desktop Chrome or on a phone. There is no build step and no
network request: every file the site loads lives under `app/`, and it uses
system fonts only.

## Handing it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged).

## License

MIT — see [LICENSE](LICENSE).

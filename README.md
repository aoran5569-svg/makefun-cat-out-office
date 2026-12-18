# Cat's Out-of-Office

[![make.fun bounty](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)

![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/aoran5569-svg/makefun-cat-out-office/rank.svg)

![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/aoran5569-svg/makefun-cat-out-office/reward.svg)

Entry for the make.fun bounty "Cat's Out-of-Office".

The program writes one short funny line to `/output/entry.txt`: the out-of-office email auto-reply a cat sets up while its owner is away on vacation. The joke turns on the owner trusting the cat with the password, then escalates in three beats — the email was read, judged, and slept on. The line is 117 characters.

## Files

- `main.ts` — the entry (Node, TypeScript run as-is, no dependencies). It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline, and enforces the gate itself before writing: one trimmed line of 1–200 Unicode code points, not only whitespace, no embedded newline.
- `README.md` — this file.
- `LICENSE` — MIT license.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

As the grader runs it (read-only copy of this repository at `/bot`):

```sh
node /bot/main.ts   # with MAKEFUN_OUTPUT_DIR=/output
```

## How the line was built

Candidates were drafted around things only a cat covering an inbox would do — knocking the email off the desk, promoting itself, forwarding mail to the houseplant, investigating the cardboard box — and compared against the published judge brief (on-subject auto-reply first, genuinely funny, cat voice through feline habits and self-importance, quick clean payoff, fresh rather than a stock cat joke). The password line won: it is unmistakably an auto-reply, the "which was a mistake" turn lands fast, and "read, judged, and slept on" is a clean three-beat payoff no generic office worker would write. See `../research.md` for the full process. Prepared 2026-12-18 for batch approval.

# Where the GPS Finally Gives Up

[![Competition](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/albertbuilds123-hub/makefun-gps-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/albertbuilds123-hub/makefun-gps-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the [Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, one paid place.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: the thing a GPS says out loud at the moment it
gives up on you. It starts with its own catchphrase, then stops,
corrects itself, and quits on the job:

> Recalculating… no. You know what? I've given up. Even I don't know where you are anymore.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 200 characters, not only whitespace, a single line).

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

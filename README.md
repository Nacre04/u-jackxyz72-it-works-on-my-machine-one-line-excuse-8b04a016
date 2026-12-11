# It Works on My Machine: One Line Excuse

[![make.fun · It Works on My Machine: One Line Excuse](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/Nacre04/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/Nacre04/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

My entry for the make.fun bounty **It Works on My Machine: One Line Excuse**: one line — the excuse that comes right after "it works on my machine" when it very clearly does not work anywhere else.

## The excuse

> because the cache on my laptop was still serving Tuesday's build, and production met the real one for the first time — in front of the client.

Why it lands: every developer has blamed the cache, but this one names the exact betrayal — the laptop was quietly serving a stale Tuesday build while production met the real code for the first time, live, in front of the client. One true detail (the stale cache) plus one painfully specific moment (the demo in front of the client) turns a generic excuse into a confession.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the line to `entry.txt` — exactly as written, no trailing newline — then reads the file back and compares it byte for byte before declaring success. It refuses entries that are empty, blank, over 200 characters, or split across lines, exiting with code 1 and an error message in those cases.

## Run it

```sh
node main.ts
```

By default the file lands in `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, otherwise `/output/entry.txt`, otherwise `./output/entry.txt`.

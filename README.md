# Don't Plug In the Potato

[![make.fun · u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
[![rank](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/Auuuaa/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec-entry/rank.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)
[![reward](https://make.fun/badge/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec/Auuuaa/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec-entry/reward.svg)](https://make.fun/bounty/u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-santa-s-funniest-excuse-for-the-wrong-gift-06e65aec)

Santa was supposed to deliver a PlayStation. The workshop ran dry, so he
improvised with the only vaguely console-shaped object in the pantry: a
potato, painted black, labelled by hand. This little program is his
apology — one line, delivered deadpan, with a sincere request not to plug
the gift in. The potato has been through enough.

There is no randomness and no branching story here on purpose. The humour
is in the confidence of the excuse, so the program says exactly the same
thing every run, like a man who has rehearsed it on the sleigh ride over.

## Run it

```sh
node main.ts
```

That prints Santa's excuse as a single line. If the environment variable
`MAKEFUN_OUTPUT_DIR` is set, the same line is also saved as `output.txt`
inside that directory (the directory is created if needed). If writing
fails — say, a read-only filesystem — the program still prints the line
and exits cleanly instead of crashing over a potato.

No dependencies. Node's built-in `fs` and `path` modules do all the work,
which is more than the elves managed this year.

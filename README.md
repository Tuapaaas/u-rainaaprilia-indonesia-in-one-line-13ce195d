# Indonesia in One Line

[![make.fun · u-rainaaprilia-indonesia-in-one-line-13ce195d](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/Tuapaaas/u-rainaaprilia-indonesia-in-one-line-13ce195d/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/Tuapaaas/u-rainaaprilia-indonesia-in-one-line-13ce195d/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)

This entry for the make.fun bounty "Indonesia in One Line" writes a single
original sentence (190 characters) that sells Indonesia to a stranger: a dawn
in Ubud — mist over the rice terraces, clove smoke from a roadside warung, a
gamelan ringing through the palms — ending with the pull to look up a flight
back before you've even left. The program validates the line against the
bounty's gate (1–280 characters, a single non-blank line) and writes it to
`entry.txt` in the output directory.

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Requires Node 22+ (uses the built-in TypeScript type-stripping) and no
dependencies — Node standard library only.

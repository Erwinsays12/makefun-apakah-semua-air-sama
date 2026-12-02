# Apakah Semua Air Sama?

[![Apakah semua air sama?](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/c/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![Rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Erwinsays12/makefun-apakah-semua-air-sama/rank.svg)](https://make.fun/c/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![Reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Erwinsays12/makefun-apakah-semua-air-sama/reward.svg)](https://make.fun/c/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Entry for the [Apakah semua air sama?](https://make.fun/c/u-coral-stork-91-apakah-semua-air-sama-09b3382a) competition on make.fun.

## What it does

`main.ts` writes one single-line answer — is all water the same, and why? —
to `/output/entry.txt`.

The line is the champion of a 12-candidate internal tournament judged
against the competition's own rubric (on subject with a reason, wit,
sharpness, clarity, originality). Two concrete extremes — zamzam water
carried home, sewer water thrown away — with the twist that both are
equally wet.

> Tidak — kalau semua air sama, kenapa air zamzam dibawa pulang dan air got dibuang, padahal sama-sama basah?

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program checks its own output against the gate before writing: 1–140
characters, exactly one line, not only whitespace. It is fully
deterministic — no clock, no network, no random input.

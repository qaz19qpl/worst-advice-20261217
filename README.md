# The Deep End Is a Memorial Garden

[![make.fun competition](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460.svg)](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460?referral_code=mq95vk6b)
[![rank](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/qaz19qpl/worst-advice-20261217/rank.svg)](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460?referral_code=mq95vk6b)
[![reward](https://make.fun/badge/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460/qaz19qpl/worst-advice-20261217/reward.svg)](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460?referral_code=mq95vk6b)

An entry for the make.fun competition
[One Line: The Worst Advice You Ever Actually Followed](https://make.fun/c/u-gea-x-act-one-line-the-worst-advice-you-ever-e7336460?referral_code=mq95vk6b):
one confessional line, at most 140 characters, about the worst advice
ever actually followed — and what it cost.

## Run

Requires Node 22.18 or later (it runs TypeScript directly).

```sh
node main.ts
```

This writes the one line to `/output/entry.txt`. Set `OUTPUT_DIR` to
write somewhere else for a local check:

```sh
OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

The program guards the contest gate before writing: exactly one line,
non-empty, at most 140 characters.

## License

MIT — see [LICENSE](LICENSE).

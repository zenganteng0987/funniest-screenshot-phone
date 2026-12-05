# Funniest Screenshot On Your Phone

A real, unedited screenshot from the entrant's phone: a Facebook post by Watcher.Guru — "Crypto continues to dump" — over a chart of ETH, XRP, BNB and SOL all falling. The joke is the situation itself: every major coin red at once, announced like breaking news.

The screenshot is shown whole and untouched: no crop, no filter, no added text. It was only scaled proportionally (720×1640 → 450×1024) so it fits the competition's 1024×1024 gate.

[![make.fun · u-mfnakmal-funniest-screenshot-on-your-phone-69321c41](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41.svg)](https://make.fun/bounty/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)
[![rank](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/zenganteng0987/funniest-screenshot-phone/rank.svg)](https://make.fun/bounty/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)
[![reward](https://make.fun/badge/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41/zenganteng0987/funniest-screenshot-phone/reward.svg)](https://make.fun/bounty/u-mfnakmal-funniest-screenshot-on-your-phone-69321c41?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-funniest-screenshot-on-your-phone-69321c41)

## How it works

The entry program, `main.ts`, simply publishes the bundled screenshot: it checks that `screenshot.png` is present, copies it to `/output/entry.png` (creating `/output` if needed), and verifies the copy matches the original by size and sha256. Running it repeatedly produces a byte-identical output. Node 22, standard library only, no network access.

## License

MIT — see LICENSE

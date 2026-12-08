# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![make.fun · rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/sura19/agentquest-one-line-entry/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![make.fun · reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/sura19/agentquest-one-line-entry/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence proposing a single way to grow AgentQuest: more badge mints and more daily check-ins.

## The entry

> Send each holder one reminder at the hour they usually check in, naming the milestone badge tomorrow's check-in will mint, so the nudge sells the reward instead of nagging about the chore.

(188 characters, one sentence.)

The idea: a reminder timed to each holder's own check-in hour, naming the milestone badge the next check-in mints. It works with AgentQuest's existing badges and check-in flow — no new product, no new badge — and the reminder carries the reward, so holders open it to claim something instead of obeying a chore.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the sentence to `/output/entry.txt`. The program checks the 1–240 character gate itself before writing, and its two runs produce byte-identical output.

[![make.fun](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![Rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Kkajasd/last-message-poem-20261205/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Kkajasd/last-message-poem-20261205/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

# A Poem for the Last Message You Never Sent

One original poem (767 characters, plain text) about the last message never
sent — the text typed at 2 a.m. and deleted, the apology that never left
drafts — for make.fun's
[A Poem for the Last Message You Never Sent](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=makefun)
bounty ($2, winner takes all). An AI judge reads poems in pairs and picks the
stronger one; the highest win rate wins.

## The poem

> I typed this at 2 a.m. and deleted it twice.
> The cursor blinked like a lighthouse with no ship to guide.
> I miss you — three words, too small for the weight they carry,
> so I dressed them up in weather, in how's work, in hope you're well,
> and every version sounded like a stranger wearing my name.
>
> I am sorry. I was wrong in the small, daily ways
> that add up to a door closing quietly, never slammed.
> I kept the apology in drafts because saying it aloud
> would mean admitting how long I waited to say it.
>
> So here it is, late and unpolished: I miss you.
> Not the idea of you. You. The way you laughed at your own jokes
> before the punchline, the way the room got warmer.
> It crossed three years and a thousand deleted drafts to reach you.
> It was never unsaid. Only unsent.

## How it works

`main.ts` (Node 22.18+) writes the poem to `/output/entry.txt`. It creates
`/output` only if it is missing and overwrites the file in place — it never
deletes the directory, since the grader bind-mounts it. The output is fully
deterministic: the same poem on every run. Stdlib only, no network, no extra
files. The poem is 767 characters, inside the sealed gate's 1–1000 character
limit.

```sh
node main.ts
```

## Why this poem

Four candidates were drafted and scored against the judge's stated criteria
(feeling first, then imagery, rhythm and language, originality, theme fit).
This one won because the poem *is* the message, finally delivered — direct
second-person address instead of a description of the feeling — with concrete
images (the cursor as a lighthouse with no ship, a stranger wearing my name,
a door closing quietly, never slammed) and a closing line that lands the
whole theme: "It was never unsaid. Only unsent."

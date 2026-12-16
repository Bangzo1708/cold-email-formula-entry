import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Subject lines (pick one):
1. [First name], saw [trigger] at [Company]
2. [Company]: [pain] costing ~[X hrs/week]?
3. Quick idea to cut [pain] by [number]%
4. How [similar team] fixed [pain]

Hi [First name],

Saw [Company] just [trigger: hired/launched/opened ___]. Teams at that stage usually lose [X hours/$] a week to [pain] before [milestone].

[Product] helps [role]s fix that: [result] in [timeframe], without [common hassle]. No rip-and-replace — it plugs into [tool/workflow they already use]. Recent example: [similar team] went from [before] to [after] in [timeframe]. (No example yet? Delete that sentence.)

Want the 3-line breakdown for [Company]? Reply "send" and I will share it — no call needed.

— [Your name], [Product]

Follow-up (send 3 days later):
Subject: Re: [same subject]

Hi [First name] — floating this up. If [pain] is not a priority right now, just say so and I will close the loop. If it is, I can send that 3-line breakdown today.

— [Your name]
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

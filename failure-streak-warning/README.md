# Second failure streak not warned

A scripted `MockLanguageModelV4` runs one act step: turns 1-3 call a project tool `boom` that throws, turn 4 calls `peek` (works), turns 5-7 call `boom` again, turn 8 completes. Before each turn it prints whether the loop just sent "the last 3 actions failed in a row".

1. `npm install`
2. `npx e2e run`

Expected: `warning before this turn: yes` on turn 4 and turn 8.

Actual (e2e 0.26.0): yes on turn 4 only; turn 8 prints `no`.

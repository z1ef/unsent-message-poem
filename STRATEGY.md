# Strategy

## The poem

Free verse in three stanzas, first person, present tense. The speaker types the
message at 2 a.m. — "I miss you, and I was wrong" — reads it back, deletes it
to the blinking line, and puts the phone face-down. By morning they call it
nothing. But the drafts folder keeps its red badge, and the message waits.

## Why this shape

The judge weighs, in order: feeling, craft, originality, fit. So the poem
stays inside one concrete scene instead of explaining the feeling in general
terms. Every image is a thing you can see or touch: the screen as the only
light, the blinking cursor breathing where a name should be, the phone set
face-down, the red `1` on the drafts folder. The freshest turn is the last
stanza's: the badge as "a small heart that will not stop beating" — the
unsent message is not dead, it is kept alive by the very act of not sending
it. The final line lands back on the body ("the thumb that will not press
send"), so the poem ends on the action that never happens.

## Craft notes

- Short lines with enjambment ("I have rehearsed / this apology so many
  times it arrives in my mouth / already tired") to keep the rhythm close to
  thinking aloud.
- The apology "arrives in my mouth already tired, like a song I have
  overplayed" — the message fails not because it is untrue but because it has
  been rehearsed into exhaustion. That is the poem's honest centre.
- No title line, no commentary: the file holds only the poem.
- Length is ~780 characters, safely inside the 1–1000 gate, long enough to
  breathe.

## The program

`main.ts` holds the poem as a string literal and writes it to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). No network, no
randomness, no timestamps, no extra files. Re-running produces byte-identical
output. The file is written mode `0644` so the grader can read it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original poem about the last message never sent.
// Written out exactly as below — no randomness, no network, no timestamps,
// so every run produces byte-identical output.
const POEM = `At 2 a.m. the screen is the only light in the room.
I type it out, all of it, the way it actually happened:
I miss you, and I was wrong, and I have rehearsed
this apology so many times it arrives in my mouth
already tired, like a song I have overplayed.

I read it back. It sounds like someone else —
someone braver, or someone who never meant a word of it.
So I delete it down to the blinking line,
a cursor breathing where your name should be,
and set the phone face-down, as if the dark
could finish what I could not.

By morning I will call it nothing:
a tired thumb, a blue-lit hour, a mood.
But the red 1 stays on the drafts folder all day,
a small heart that will not stop beating,
a message with nowhere to go, still warm,
still waiting for the thumb that will not press send.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, POEM, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644); // readable by any user, whatever the umask is

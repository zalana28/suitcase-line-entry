// One Line From Your Suitcase After the Trip — entry program.
//
// Format: one line, 1-160 characters, written to /output/entry.txt.
// No explanation, no quotes around it — the suitcase just speaks.
//
// Draft candidates I weighed, and why they lost:
//  A. "I have seen things you people wouldn't believe: baggage carousels
//     on fire off the shoulder of Terminal 5."
//     — a movie quote in a suitcase costume; the joke belongs to the
//       film, not to the suitcase, and it says nothing about the trip.
//  B. "Next time, pack lighter."
//     — true, but it could be said by a backpack, a spine, or a spouse.
//       Nothing in it is specifically suitcase.
//  C. "I still smell of sunscreen, airport carpet, and a snow globe you
//     swore was small."
//     — close: the snow globe is the right kind of souvenir grievance.
//       But it is a list of smells; the suitcase never gets to act or
//       accuse, so it lands as description, not a line spoken aloud.
//  D. (kept) Two beats every traveller recognises: being sat on so the
//     zip would close (the overpacking confession), then being left by
//     the door for a week (the post-trip abandonment). The snow globe
//     survives from draft C as the fellow-sufferer punchline — the
//     suitcase is not even speaking to the souvenirs it was forced to
//     carry. Accusation first, sulk second: that is a voice.
//
// Voice notes: short sentences, no exclamation mark (a suitcase that has
// been sat on is past shouting), and the grievance is aimed at "you"
// because the owner is standing right there, still not unpacking.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Edit pass: "for a week" became "all week" — same fact, more sulk,
// two characters shorter (smaller text wins exact ties).
const LINE =
  "You sat on me to zip me shut, then left me by the door all week. The snow globe and I are not speaking.";

if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`line must be one line of 1-160 chars, got ${LINE.length}`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${LINE}\n`, "utf8");
console.log(`wrote ${out}: ${LINE.length} chars`);

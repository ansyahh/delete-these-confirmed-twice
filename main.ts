// Self-Incriminating Bug Lines: The Long Comedy Jam — make.fun entry.
//
// A good bug subject line accuses the app. This one keeps accusing
// the app while quietly filing the evidence against its own reporter:
// the photos were not lost, they were filed under an instruction,
// and the instruction was then confirmed twice. The complaint stays
// deadpan to the end, which is what makes the confession land —
// the reporter never notices that every clause acquits the app.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line is built as an accusation followed by its own evidence.
// Keeping the parts separate lets the guard below prove the turn
// still comes last: if the confirmation ever moves earlier, the
// joke explains itself too soon and the entry should not ship.
const accusation = "App deleted all my photos just because";
const evidence = [
  "I put them in a folder called 'delete these'",
  "and confirmed twice",
];

const subject = `${accusation} ${evidence.join(" ")}`;

// Gate from the rules: UTF-8 text of 1 to 200 characters, one line.
// The brief also wants it readable in one breath, so hold this
// entry to a tighter budget than the gate allows.
const GATE_MAX = 200;
const BREATH_MAX = 130;
if (subject.includes("\n")) throw new Error("subject must be one line");
if (subject.length === 0 || subject.length > GATE_MAX) {
  throw new Error(`subject is ${subject.length} characters, gate is ${GATE_MAX}`);
}
if (subject.length > BREATH_MAX) {
  throw new Error(`subject is ${subject.length} characters, over one breath`);
}
if (!subject.endsWith("confirmed twice")) {
  throw new Error("the confession must land on the last words");
}
if (!subject.startsWith("App deleted")) {
  throw new Error("the accusation has to open the line");
}
// The folder name is the reporter's own instruction, quoted back.
// If it ever softens into something neutral, the app stops being
// acquitted by the evidence and the line is just a complaint.
if (!subject.includes("folder called 'delete these'")) {
  throw new Error("the folder name must quote the reporter's instruction");
}
if (evidence.length !== 2) {
  throw new Error("exactly two pieces of evidence: the folder, the confirmation");
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, subject + "\n", "utf8");

console.log(subject);
console.log(`(${subject.length} of ${GATE_MAX} characters)`);

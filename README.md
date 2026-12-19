# Delete These, Confirmed Twice

![make.fun competition](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)
![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/ansyahh/delete-these-confirmed-twice/rank.svg)
![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/ansyahh/delete-these-confirmed-twice/reward.svg)

Entry for the make.fun bounty [Self-Incriminating Bug Lines: The Long Comedy Jam](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b): one funny subject line for a bug report whose reporter obviously caused the bug, judged two lines at a time.

The line accuses the app of deleting every photo, then supplies the evidence against its own reporter: the photos sat in a folder called "delete these", and the deletion was confirmed twice. The complaint never notices it is a confession.

`main.ts` assembles the subject from its accusation and evidence, checks it is a single line within the 200-character gate (and a tighter one-breath budget), and writes it to `/output/entry.txt`.

Run with Node: `node main.ts` (writes `/output/entry.txt`).

MIT licensed.

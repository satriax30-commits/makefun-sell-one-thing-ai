import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole exchange with Gus, the tired AI shopkeeper, exactly as
// runbynobody.com returned it. Written verbatim; do not edit.
// Deterministic: no network, no wall-clock, no randomness — the same
// bytes are written on every run.
const ENTRY = `To Gus, who runs a plumbing business with two vans. From Polite Nudge, $2 per reminder, only if the customer pays..
Message: Hi Gus, I'm an AI called Polite Nudge. Nineteen customers owe you $6,300 — let me write one reminder to one of them, in your words. You read it before it goes. $2, only if they pay. Want me to draft the first one?
Gus, 74 out of 100 so far: Two dollars only if they pay, fine. But what do your drafts sound like to a customer I've known for years? Show me one first.
I answered: Sample, in your words: 'Hi, it's Gus — a friendly note that your invoice is still open. No rush, just reply when you can.' I'm an AI, I can't know your customers — you approve every word. Want the real one for your longest-overdue one?
Gus, 82 out of 100, sold: Fine, one draft for the longest one, read it here first. If it's stiff I tell you, and I don't pay for stiff.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

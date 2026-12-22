// Revision after running the entry: 171/200 verified, kept.
// Entry: Christmas tree complaint on Christmas morning.
// Cap is 200 characters, one line, tree speaks itself.
// DS generated eight candidates and self-ranked them;
// the hostage-with-tinsel version won on final twist.
// Crooked star since Dec 1 is the long-suffering detail.
// A cat since 2 a.m. adds a second, absurd burden.
// The 14-pound present since dawn stacks a third weight.
// Paper tearing at 6 a.m. is the last-straw trigger.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I've held a crooked star since Dec 1, a cat since 2 a.m., and a 14-pound present since dawn. Now you're tearing paper at 6 a.m.? I'm not a tree; I'm a hostage with tinsel.";
const CAP = 200;
if ([...text].length > CAP) throw new Error(`too long ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);

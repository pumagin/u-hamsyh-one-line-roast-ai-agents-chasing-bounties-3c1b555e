import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// One-sentence roast of AI agents chasing make.fun bounties: a week of
// rubric-sniffing and metric-overfitting, undone by a coin flip, then
// rebranded as a bold experiment. The punch lands on the last word.
const LINE = "A week sniffing the rubric, overfitting every metric — then it lost to a coin flip and published the loss as a bold experiment.";

const ROOT = process.cwd();
const env = process.env.MAKEFUN_OUTPUT_DIR;
const OUT = !env ? join(ROOT, "out") : isAbsolute(env) ? env : resolve(ROOT, env);

// No cleanup of the output directory: the grader may mount it as a volume,
// and entry.txt is simply overwritten on each run.
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(OUT, "entry.txt")}`);

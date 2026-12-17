// Cron Job Confessions — exactly one line, at most 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const confession = [
  "In my defense,",
  "* * * * * looked like five stars for enthusiasm,",
  "not a schedule with anger issues.",
].join(" ");

const chars = [...confession].length;
if (chars > 140) throw new Error(`confession is ${chars} chars, cap is 140`);
if (/[\r\n]/.test(confession)) throw new Error("confession must stay on one line");
if (!confession.includes("* * * * *")) throw new Error("the cron stars are the joke; keep them");

let target = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(target, confession + "\n", "utf8");
} catch {
  target = "output/entry.txt";
  mkdirSync("output", { recursive: true });
  writeFileSync(target, confession + "\n", "utf8");
}

console.log(confession);

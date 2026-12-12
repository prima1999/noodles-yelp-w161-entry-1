import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  "One star. Third packet this week, boiled at 2:13am in a mug that still smells like Tuesday's coffee, eaten over an essay due at nine — I was the only thing in your life with a plan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

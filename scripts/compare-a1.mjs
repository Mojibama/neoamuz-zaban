// Legacy A1 content has been retired. This script now checks the replacement course inventory.
import { readFileSync, writeFileSync } from "node:fs";
const course = JSON.parse(readFileSync(new URL("../src/courses/en-fr-a1.json", import.meta.url), "utf8"));
const sections = course.units.flatMap((unit) => unit.sections);
const report = `# A1 course inventory

The unverified legacy A1 course and roadmap have been removed. The active replacement is the original NeoAmuz course.

- Units: ${course.units.length}
- Sections: ${sections.length}
- Phrases: ${sections.reduce((n, section) => n + section.phrases.length, 0)}
- Exercises: ${sections.reduce((n, section) => n + section.exercises.length, 0)}

Progress from the retired course is retained in the learner's local record for backward compatibility, but it is not mapped to the new course.
`;
writeFileSync(new URL("../docs/A1-CONTENT-COMPARISON.md", import.meta.url), report);
console.log(`Checked ${course.units.length} units and ${sections.length} sections.`);

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const version = JSON.parse(await readFile("src/brand/version.json", "utf8"));
const candidates = [
  "android/app/build.gradle",
  "android/app/build.gradle.kts",
];
let gradlePath;

for (const candidate of candidates) {
  try {
    await readFile(candidate, "utf8");
    gradlePath = candidate;
    break;
  } catch {
    // Try the next supported Gradle file name.
  }
}

if (!gradlePath) {
  throw new Error("Could not find android/app/build.gradle or build.gradle.kts.");
}

let source = await readFile(gradlePath, "utf8");
const start = source.indexOf("defaultConfig");
if (start < 0) throw new Error(`No defaultConfig block found in ${gradlePath}.`);

const openBrace = source.indexOf("{", start);
if (openBrace < 0) throw new Error(`Malformed defaultConfig block in ${gradlePath}.`);

let depth = 0;
let closeBrace = -1;
for (let i = openBrace; i < source.length; i += 1) {
  if (source[i] === "{") depth += 1;
  if (source[i] === "}") depth -= 1;
  if (depth === 0) {
    closeBrace = i;
    break;
  }
}
if (closeBrace < 0) throw new Error(`Unclosed defaultConfig block in ${gradlePath}.`);

const before = source.slice(0, openBrace + 1);
let block = source.slice(openBrace + 1, closeBrace);
const after = source.slice(closeBrace);

const isKotlin = gradlePath.endsWith(".kts");
const codePattern = isKotlin
  ? /(\bversionCode\s*=\s*)\d+/
  : /(\bversionCode\s+)\d+/;
const namePattern = isKotlin
  ? /(\bversionName\s*=\s*)["'][^"']*["']/
  : /(\bversionName\s+)["'][^"']*["']/;

if (!codePattern.test(block) || !namePattern.test(block)) {
  throw new Error(`Could not locate versionCode and versionName in ${gradlePath} defaultConfig.`);
}

block = block
  .replace(codePattern, `$1${version.androidVersionCode}`)
  .replace(namePattern, `$1"${version.versionName}"`);

await writeFile(gradlePath, before + block + after);
console.log(
  `Applied Android version ${version.versionName} (${version.androidVersionCode}) to ${gradlePath}.`,
);

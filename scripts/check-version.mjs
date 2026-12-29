import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = async (relativePath) =>
  JSON.parse(await readFile(path.join(root, relativePath), "utf8"));

try {
  const version = await readJson("src/brand/version.json");
  const pkg = await readJson("package.json");
  const lock = await readJson("package-lock.json");

  if (typeof version.versionName !== "string" ||
      !/^\d+\.\d+\.\d+$/.test(version.versionName)) {
    throw new Error("versionName must follow MAJOR.MINOR.PATCH (for example, 1.0.0).");
  }

  if (!Number.isSafeInteger(version.androidVersionCode) ||
      version.androidVersionCode <= 0) {
    throw new Error("androidVersionCode must be a positive safe integer.");
  }

  if (pkg.version !== version.versionName) {
    throw new Error(
      `package.json version (${pkg.version}) does not match version.json (${version.versionName}).`,
    );
  }

  if (pkg.name !== "neoamuz-zaban") {
    throw new Error(`Unexpected package name: ${pkg.name}`);
  }

  if (lock.name !== pkg.name || lock.version !== pkg.version ||
      lock.packages?.[""]?.name !== pkg.name ||
      lock.packages?.[""]?.version !== pkg.version) {
    throw new Error("package-lock.json root metadata does not match package.json.");
  }

  console.log(
    `Version check passed: NeoAmuz Zaban v${version.versionName} (Android versionCode ${version.androidVersionCode}).`,
  );
} catch (error) {
  console.error(`Version check failed: ${error.message}`);
  process.exitCode = 1;
}

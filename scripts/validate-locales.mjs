import fs from "node:fs";
import path from "node:path";

const localeDirectory = path.resolve("locales");
const languages = ["en", "ku", "ar"];
const messages = {};
let failed = false;

for (const language of languages) {
  const filePath = path.join(localeDirectory, `${language}.json`);
  try {
    messages[language] = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.error(`${language}.json could not be parsed: ${error.message}`);
    failed = true;
  }
}

if (!failed) {
  const referenceKeys = Object.keys(messages.en).sort();
  const referenceSet = new Set(referenceKeys);

  for (const language of ["ku", "ar"]) {
    const localeKeys = Object.keys(messages[language]);
    const localeSet = new Set(localeKeys);
    const missing = referenceKeys.filter((key) => !localeSet.has(key));
    const unexpected = localeKeys.filter((key) => !referenceSet.has(key));
    const empty = localeKeys.filter((key) => {
      const value = messages[language][key];
      return typeof value !== "string" || !value.trim();
    });

    if (missing.length) {
      console.error(`${language}.json is missing ${missing.length} key(s):`, missing);
      failed = true;
    }
    if (unexpected.length) {
      console.error(`${language}.json has ${unexpected.length} unexpected key(s):`, unexpected);
      failed = true;
    }
    if (empty.length) {
      console.error(`${language}.json has ${empty.length} empty value(s):`, empty);
      failed = true;
    }
  }

  if (!failed) {
    console.log(`Locale validation passed: ${referenceKeys.length} keys in en, ku, and ar.`);
  }
}

if (failed) process.exit(1);

import { readFile } from "node:fs/promises";
import path from "node:path";
import { log, add, average, count } from "./utils/index.js";
import greet from "./legacy-greet.cjs";

const res = await readFile(path.join(import.meta.dirname, "./config.json"));
const data = JSON.parse(res.toString());

const language = process.argv[2] || "en";

log(`${data.appName} ${data.version} started`);
log(`add(2, 3) = ${add(2, 3)}`);
log(`average([80, 90, 100]) = ${average([80, 90, 100])}`);
log(greet("Ani"));
console.log(`count (live binding): ${count}`);

const langs = ["hy", "en"];

if (!langs.includes(language)) {
  console.log(`No translation for "${language}". Supported: en, hy`);
} else {
  const translation = await import(`./i18n/${language}.js`);
  console.log(translation.default.welcome);
}

/*
    1) Why must you write ./utils/index.js with the extension here, but not in Task 1?
    Because in esm modules, we must specify the exact filename for modules.

    2) In Task 1, const { count } = require(...) would give 0. Why does ESM give 4?
    Because ESM uses live bindings for variables and we see the exact variable value, not the copy.

    3) What does the default import of legacy-greet.cjs actually contain?
    The default import contains the value of module.exports from the CommonJS module. 
    In this case, it is the greet function itself.

    4) Why do we check the language against a list instead of importing any process.argv[2]?
    Because the process.argv[2] can be empty, so we check it with || operator. And the 
    process.argv[2] can be other value like "fr", and in our file system we do not have that fr.js
*/

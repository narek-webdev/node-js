import { readdir, stat, rename, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

function getCategory(filename) {
  const pathname = path.extname(filename).toLocaleLowerCase();

  if (pathname === ".jpg" || pathname === ".png") {
    return "images";
  } else if (pathname === ".txt" || pathname === ".pdf") {
    return "docs";
  } else if (pathname === ".json") {
    return "data";
  } else {
    return "other";
  }
}

async function checkInbox() {
  try {
    const stats = await stat(path.join(import.meta.dirname, "./inbox"));

    if (!stats.isDirectory()) {
      throw new Error("inbox is not a directory");
    }
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error('inbox/ not found. Run "npm run seed" first.');
      process.exit(1);
    }

    throw err;
  }
}

await checkInbox();

const inboxData = await readdir(path.join(import.meta.dirname, "./inbox"));

const summaryObject = {
  images: 0,
  docs: 0,
  data: 0,
  other: 0,
};

for (let i = 0; i < inboxData.length; ++i) {
  const foundFile = path.join(import.meta.dirname, `./inbox/${inboxData[i]}`);

  // Check if file for folder, if folder continue
  const stats = await stat(foundFile);
  if (!stats.isFile()) continue;

  const folderName = getCategory(foundFile);

  ++summaryObject[folderName];

  const folderPath = path.join(import.meta.dirname, `./${folderName}`);

  await mkdir(folderPath, { recursive: true });

  const oldPath = foundFile;
  const newPath = path.join(folderPath, inboxData[i]);

  await rename(oldPath, newPath);

  console.log(`${inboxData[i]} -> ${folderName}/`);
}

console.log("Summary:", summaryObject);

const reportFilePath = path.join(import.meta.dirname, "report.json");
const content = JSON.stringify(summaryObject, null, 2);

await writeFile(reportFilePath, content, "utf-8");

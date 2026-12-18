const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const myCache = {};

function resolveFilename(request, fromDir) {
  let fileName = path.join(fromDir, request);

  const stats = fs.statSync(fileName, { throwIfNoEntry: false });

  if (stats?.isFile()) return fileName;

  const checkingExtensions = [".js", ".json", ".node"];

  for (const ext of checkingExtensions) {
    const stats = fs.statSync(fileName + ext, { throwIfNoEntry: false });

    if (stats?.isFile()) {
      return fileName + ext;
    }
  }

  if (stats?.isDirectory()) {
    const stats = fs.statSync(fileName + "/index.js", {
      throwIfNoEntry: false,
    });

    if (stats?.isFile()) {
      return fileName + "/index.js";
    }
  }

  const err = new Error(`Cannot find module '${request}'`);
  err.code = "MODULE_NOT_FOUND";
  throw err;
}

function loadModule(filename) {
  const my_module = {
    exports: {},
    filename,
    loaded: false,
  };

  const code = fs.readFileSync(filename, "utf8");

  if (path.extname(filename) === ".json") {
    const parsedJson = JSON.parse(code);
    my_module.exports = parsedJson;
  } else {
    const dirname = path.dirname(filename);

    const localRequire = (request) => {
      return myRequire(request, dirname);
    };

    const fn = vm.compileFunction(
      code,
      ["exports", "require", "module", "__filename", "__dirname"],
      {
        filename,
      },
    );

    fn.call(
      my_module.exports,
      my_module.exports,
      localRequire,
      my_module,
      filename,
      dirname,
    );
  }

  my_module.loaded = true;

  return my_module;
}

function myRequire(request, fromDir = process.cwd()) {
  const filename = resolveFilename(request, fromDir);

  if (caches[filename]) {
    return caches[filename].exports;
  }

  caches[filename] = loadModule(filename);

  return caches[filename].exports;
}

myRequire.cache = myCache;

module.exports = myRequire;

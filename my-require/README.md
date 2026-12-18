# Build your own `require()`

This project explores how Node.js loads CommonJS modules. The [experiments](experiments/) use Node's built-in `require()` to demonstrate each behavior. [my-require.js](my-require.js) implements a small loader using `node:fs`, `node:path`, and `node:vm`. See [REPORT.md](REPORT.md) for the experiment results and explanations.

**Current status** — The loader declares `myCache` but reads and writes `caches`. A request that resolves to a file currently throws `ReferenceError: caches is not defined`. The [test app](test-app/) is incomplete, and `run-tests.js` is empty.

## How `myRequire` works

The loader exports `myRequire(request, fromDir = process.cwd())`. These five steps describe the intended loading process, including the cache behavior still to implement.

1. **Resolve the filename.** Combine the request with the calling module's directory and try the candidates listed below. The first call defaults to the working directory. If the resolved filename is already in the cache, return that module's current exports immediately.

2. **Create the module.** Start with `{ exports: {}, filename, loaded: false }`. Store this object in the cache under its absolute filename before running any code so another module can find it while it loads.

3. **Wrap the source.** Read the file as UTF-8. For JavaScript, `vm.compileFunction` creates a function with five parameters in order — `exports`, `require`, `module`, `__filename`, and `__dirname`. JSON files skip the wrapper and use `JSON.parse` to produce their exports.

4. **Run the module.** Call the wrapper with `this` and `exports` both pointing to the initial `module.exports` object. Give it a local `require` that resolves requests from this file's directory. That way, a nested request like `../shared/logger` starts from the right folder.

5. **Finish caching and return.** Set `module.loaded` to `true` when execution finishes and return `module.exports`. The cache holds the module object, so later calls see the final value even if the module replaced its original exports. Deleting the entry from `myRequire.cache` should force a fresh load.

## Resolution order

For a request like `./math`, the current resolver checks these paths in order, relative to `fromDir`.

1. `./math` as an exact file
2. `./math.js`
3. `./math.json`
4. `./math.node`
5. `./math/index.js` if `math` is a directory

If none exists, the loader throws an error with code `MODULE_NOT_FOUND` and the message `Cannot find module './math'`.

## Why cache a module before it finishes?

Run the circular dependency experiment (E4) from the project root with Node.js.

```sh
node experiments/e4/main.js
```

```text
in b, a.done = false
in a, b.done = true
```

First, `a.js` sets `exports.done = false` and loads `b.js`. When `b.js` asks for `a.js`, Node finds the unfinished module in its cache and returns its partial exports. Then `b.js` sets its own `done` to `true` and returns control to `a.js`.

The current loader attempts to cache the module only after `loadModule()` returns. Even with the cache variable corrected, that timing would make the two files load each other repeatedly.

## Differences from Node.js

- Node searches parent directories for packages in `node_modules`. This loader only checks local paths.
- Node can use the `main` field in a folder's `package.json`. This loader checks only `index.js` inside a folder.
- Node can load native addons. The resolver checks for `.node` files, but the loader treats every non-JSON file as JavaScript.

## A surprising result

In [experiment E3](experiments/e3/main.js), the first call to `c2.increment()` returns **3**. The two earlier calls went through `c1`, but both variables point to the same exported object and share its private counter. After deleting the cache entry and loading the file again, the new counter starts at **1** on its first call.

```sh
node experiments/e3/main.js
```

E1. The module wrapper

1. Why does arguments exist at the top of a file? What are the 5 arguments, in order?
   Because node js wraps our module in a function called (Module Wrapper Function) and it has
   5 arguments (exports, require, module, `__filename`, `__dirname`)

2. What are arguments[3] and arguments[4]?
   arguments[3] = `__filename`
   arguments[4] = `__dirname`

3. A return at the top level of a file is normally a syntax error. Why does it work here?
   Because our module is wrapped in (Module Wrapper Function), so we basically return in function.

4. Is secret available in other files? Why not?
   secret variable is not accessible from other modules because it is declared within the module wrapper function and is limited to its local function scope.

E2. exports vs module.exports

1. What does each module export? Explain c.js and d.js carefully
   a.js exports a module that has this shape {hello: "hi"}, it is a normal syntax
   because we do not change the exports referance.

   b.js does the same thing but with module.exports and it is equal to a.js export

   c.js has an issue in it, it changes the exports referance so now module.export and exports are
   watching different objects: { hello: "hi" }

   d.js: Initially, exports and module.exports reference the same object. When we set exports.first = 1, we mutate that shared object. However, assigning a new object to module.exports breaks the reference relationship. Now, module.exports references , while exports still references . Therefore, the module exports .

2. Write one rule in your own words: when is it safe to use exports, and when must you
   use module.exports ?

   It's safe to use exports, when we do not change the reference of object, we can just add a property
   (exports.a = 1).
   We must use module.exports when we change the referance

E3. Caching

1. How many times was "counter.js is running" printed before deleting the cache? Why?
   counter.js is running once, because when we require it second time it gets the module from cache.

2. Why does c2.increment() return 3?
   Because our increment function creates a closure on counter variabel and because of cache
   we use the same increment function and we get 3

3. What changed after deleting from require.cache ? What are the keys of
   require.cache ?
   we deleted the cache object and our require started module resolution again, and because of that
   we get 1, the key of require.cache is a absolute path of counter.js

E4. Circular dependencies

1. Paste the output. Why does b see a.done as false?
   Because a.js has not finished executing yet. When b.js requires a.js, it receives its partially initialized exports, where done is still false.

2. Why is there no infinite loop, even though a requires b and b requires a?
   Because Node.js stores modules in the cache before executing their code.
   When b.js requires a.js, Node.js returns its cached exports instead of executing it again.

3. Draw (ASCII or photo) the order in which the lines run.
   main.js
   └── require('./a')
   │
   ├── a: exports.done = false
   ├── a: require('./b')
   │ │
   │ ├── b: exports.done = false
   │ ├── b: require('./a') [cache hit]
   │ ├── b: console.log(a.done) → false
   │ └── b: exports.done = true
   │
   ├── a: console.log(b.done) → true
   └── a: exports.done = true
   └── require('./b') [cache hit]

E5. How Node.js finds files.

1. When you write require('./math') without an extension, in what order does
   Node.js try files? Include what it does for a folder.

   It tries in this order(
   math file without extension, math.js, math.json, math.node, package.json -> main,
   ./math/index.js,./math/index.json,./math/index.node)

2. What is module.paths, and when is it used?
   module.paths is an array of node_modules directories used by Node.js to resolve packages when require() is called.
   The search starts near the current module and moves up the directory hierarchy.

3. How is require('fs') different from require('./fs') ?
   fs is a built in module, ./fs is our local module that we wrote it can be fs.(js, json, node) or even a folder

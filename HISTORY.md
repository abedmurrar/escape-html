1.0.4-fork.0 / unreleased
=========================

  * Fork of escape-html 1.0.3 at abedmurrar/escape-html, with the same behaviour
    (component/escape-html, by TJ Holowaychuk, Andreas Lubbe, Tiancheng "Timothy" Gu
    and contributors, MIT License)
  * Strict TypeScript in `src/`, compiled to CommonJS, with hand-written `index.d.ts`
    in the shape of `@types/escape-html`
  * `import` sees the same names as in 1.0.3 (`default` and `module.exports`,
    no `__esModule`)
  * Requires Node.js 22 or newer
  * No `var`: `const` and `let` (Biome's `noVar` rule)
  * Tests on `node:test`, plus a differential test against escape-html 1.0.3 on
    every UTF-16 code unit, random and long strings, and values that aren't strings
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, benchmark

1.0.3 / 2015-09-01
==================

  * perf: enable strict mode
  * perf: optimize string replacement
  * perf: use faster string coercion

1.0.2 / 2015-06-06
==================

  * build: update package metadata

1.0.1 / 2013-12-20
==================

  * build: add package repository

1.0.0 / 2013-05-30
==================

  * Escape single quotes

0.0.1 / 2012-08-16
==================

  * Initial release

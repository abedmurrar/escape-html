# escape-html

[![CI][ci-image]][ci-url]

  Escape string for use in HTML

This module exports a single function, `escapeHtml`, that is used to escape
a string of content such that it can be interpolated in HTML content.

## This fork

This is [abedmurrar/escape-html](https://github.com/abedmurrar/escape-html),
a fork of [component/escape-html](https://github.com/component/escape-html)
used by [abedmurrar/express](https://github.com/abedmurrar/express). It
behaves exactly as escape-html 1.0.3 does (a differential test compares the
string returned or the error thrown for every UTF-16 code unit, random
strings, long strings and values that aren't strings, and the order in which
an object's `Symbol.toPrimitive`, `valueOf` and `toString` are called), and
differs only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only), with
    a hand-written `index.d.ts` in the shape of `@types/escape-html`
  * Node.js 22 or newer
  * tests on `node:test`, with 100% coverage, and a benchmark against 1.0.3

It is not published to npm: abedmurrar/express vendors it.

## Installation

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```bash
$ npm install escape-html
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

### escapeHtml(string)

Escape special characters in the given string of text, such that it can be
interpolated in HTML content.

This function will escape the following characters: `"`, `'`, `&`, `<`, and
`>`.

**Note** that the escaped value is only suitable for being interpolated into
HTML as the text content of elements in which the tag does not have different
escaping mechanisms (it cannot be placed inside `<style>` or `<script>`, for
example, as those content bodies are not HTML, but CSS and JavaScript,
respectively; these are known as "raw text elements" in the HTML standard).

**Note** when using the escaped value within a tag, it is only suitable as
the value of an attribute, where the value is quoted with either a double
quote character (`"`) or a single quote character (`'`).

## Example

The `escapeHtml` function is designed to accept a string input of text and
return an escaped value to interpolate into HTML.

```js
const escapeHtml = require('escape-html')

// example values
const desc = 'I <b>think</b> this is good.'
const fullName = 'John "Johnny" Smith'

// example passing in text into a html attribute
console.dir('<input name="full_name" value="' + escapeHtml(fullName) + '">')
// -> '<input name="full_name" value="John &quot;Johnny&quot; Smith">'

// example passing in text in html body
console.dir('<textarea name="desc">' + escapeHtml(desc) + '</textarea>')
// -> '<textarea name="desc">I &lt;b&gt;think&lt;/b&gt; this is good.</textarea>'
```

## Testing

```sh
$ npm test
$ npm run lint
$ npm run typecheck
```

## Benchmark

`npm run bench` compares this fork with escape-html 1.0.3 on the same
strings: 1.0.3's three (no special characters, a single one and many), a
sentence with a few, and a long string with one at the end (tinybench). CI
runs it on every pull request and writes the table to the job summary.

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/escape-html/actions/workflows/ci.yml/badge.svg?branch=1.x
[ci-url]: https://github.com/abedmurrar/escape-html/actions/workflows/ci.yml

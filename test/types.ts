// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other, and the implementation
// is assignable to its public type.
import escapeHtml = require('..')
import implementation = require('../src/index')
import type { EscapeHtml } from '../src/index'

const declared: EscapeHtml = escapeHtml
const implemented: typeof escapeHtml = null as unknown as EscapeHtml
const checked: EscapeHtml = implementation
void [declared, implemented, checked]

// what @types/escape-html users write
const escaped: string = escapeHtml('<p>"Tom" & \'Jerry\'</p>')
const fromNull: string = escapeHtml(null)
const fromUndefined: string = escapeHtml(undefined)
const fromNothing: string = escapeHtml()
void [escaped, fromNull, fromUndefined, fromNothing]

// @ts-expect-error a string, not a number
escapeHtml(42)
// @ts-expect-error a string, not an object
escapeHtml({})
// @ts-expect-error one argument
escapeHtml('a', 'b')
// @ts-expect-error it returns a string
const notString: number = escapeHtml('a')
void notString

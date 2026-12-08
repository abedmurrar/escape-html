'use strict'

// The fork against escape-html 1.0.3 on the same strings: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('escape-html-1.0.3')

const strings = {
  // 1.0.3's benchmarks: no escapes, one, and many
  'no special characters': 'Hello, World!',
  'single special character': 'Hello, World&!',
  'many special characters': '\'>\'""&>h<e>&<y>',
  // a few in a sentence, and one at the end of a long string
  'a sentence with a few': 'I <b>think</b> this is "good", and so does Tom & Jerry\'s friend.',
  'long, one at the end': 'a'.repeat(1000) + '<'
}

async function main() {
  // the same results first
  for (const str of Object.values(strings)) {
    if (fork(str) !== reference(str)) {
      throw new Error('different results for ' + JSON.stringify(str))
    }
  }

  const rows = []
  for (const [name, str] of Object.entries(strings)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.0.3', () => reference(str))
    bench.add('fork', () => fork(str))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| String | 1.0.3 (ops/s) | fork (ops/s) | fork / 1.0.3 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()

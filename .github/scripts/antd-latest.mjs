// Mostra a versão estável mais nova do antd dentro do mesmo major que o front usa.
// Uso: node antd-latest.mjs <versao-atual>   (ex.: 6.7.4)
import { execFileSync } from 'node:child_process'

const current = process.argv[2]
const parse = (v) => v.split('.').map(Number)
const [major] = parse(current)

const versions = JSON.parse(execFileSync('npm', ['view', 'antd', 'versions', '--json'], { encoding: 'utf8' }))
const stable = versions.filter((v) => /^\d+\.\d+\.\d+$/.test(v))
const cmp = (a, b) => { const x = parse(a), y = parse(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0 }

const sameMajor = stable.filter((v) => parse(v)[0] === major).sort(cmp)
const newestOverall = stable.sort(cmp).at(-1)
console.log(`latest=${sameMajor.at(-1)}`)
console.log(`newest_major=${parse(newestOverall)[0] > major ? newestOverall : ''}`)

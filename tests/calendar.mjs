import assert from 'node:assert/strict'
import { calendar, yearsIn, endYear } from '../src/portfolio/calendar.mjs'

const next = { ...calendar, last: 2027 }
assert.equal(yearsIn(next).at(-1), 2027)
assert.equal(yearsIn(next).length, 2027 - calendar.first + 1)
assert.equal(endYear('ongoing', next), 2027)
assert.equal(endYear(2026, next), 2026)
assert.throws(() => yearsIn({ ...next, recent: 2028 }), RangeError)

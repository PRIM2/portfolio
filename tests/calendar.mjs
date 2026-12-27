import assert from 'node:assert/strict'
import { barYears, calendar, yearsIn, endYear } from '../src/portfolio/calendar.mjs'

const next = { ...calendar, last: 2027 }
assert.equal(yearsIn(next).at(-1), 2027)
assert.equal(yearsIn(next).length, 2027 - calendar.first + 1)
assert.equal(endYear('ongoing', next), 2027)
assert.equal(endYear(2026, next), 2026)
assert.throws(() => yearsIn({ ...next, recent: 2028 }), RangeError)
assert.deepEqual(barYears({ start: 2024, end: 2024 }), { from: 2024, until: 2025 })
assert.deepEqual(barYears({ start: 2022, end: 2026, startsInSeptember: true, endsBeforeSeptember: true }), { from: 2022.5, until: 2026.5 })
assert.deepEqual(barYears({ start: 2026, end: 'ongoing', startsInSeptember: true }, next), { from: 2026.5, until: 2028 })

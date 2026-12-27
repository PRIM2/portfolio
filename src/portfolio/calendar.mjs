// @ts-check
// The published range is deliberate: a new calendar year must not change the site by itself.
export const calendar = { first: 2009, recent: 2022, last: 2026 }

/** @param {typeof calendar} range */
export function yearsIn(range) {
  const { first, recent, last } = range
  if (first > recent || recent > last)
    throw new RangeError('Invalid timeline range')
  return Array.from({ length: last - first + 1 }, (_, index) => first + index)
}

/** @param {number | 'ongoing'} end */
export function endYear(end, range = calendar) {
  return end === 'ongoing' ? range.last : end
}

/** @param {{start: number, end: number | 'ongoing', startsInSeptember?: true, endsBeforeSeptember?: true}} activity */
export function barYears(activity, range = calendar) {
  const { start, end, startsInSeptember, endsBeforeSeptember } = activity
  return {
    from: start + (startsInSeptember ? 0.5 : 0),
    until: endYear(end, range) + (end !== 'ongoing' && endsBeforeSeptember ? 0.5 : 1),
  }
}

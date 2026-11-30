const MONTHS = {
  Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June',
  Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December'
}

/* 'Nov 12, 2026' -> 'November 12, 2026'; 'Dec 3' -> 'December 3'. */
export function longDate(short) {
  return short.replace(/^([A-Z][a-z]{2})\b/, (m) => MONTHS[m] ?? m)
}

/* 'Speaker series · Remote' -> 'Speaker series, remote'. */
export function plainVenue(venue) {
  return venue.replace(/ · /g, ', ').replace(/, ([A-Z])([a-z])/g, (_, a, b) => `, ${a.toLowerCase()}${b}`)
}

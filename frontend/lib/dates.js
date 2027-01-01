// Months are 'YYYY-MM' and days are 'YYYY-MM-DD', so plain string comparison sorts them.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The calendar date in India. Builds run on UTC machines. */
export function todayInIndia(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now);
}

/** Calendar months a role covers, counting the first and last. A role without an end runs to today. */
export function countMonths({ start, end }, today) {
  const [startYear, startMonth] = start.split('-').map(Number);
  const [endYear, endMonth] = (end ?? today).split('-').map(Number);
  return (endYear - startYear) * 12 + endMonth - startMonth + 1;
}

/** '2026-07' or '2026-07-11' becomes 'Jul 2026'. */
export function formatMonth(date) {
  const [year, month] = date.split('-');
  return `${MONTHS[month - 1]} ${year}`;
}

/** 'Nov 2022 to Apr 2023', 'Jul to Nov 2023' or 'Nov 2026 to now'. */
export function formatPeriod({ start, end }) {
  if (!end) return `${formatMonth(start)} to now`;
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return `${sameYear ? formatMonth(start).slice(0, 3) : formatMonth(start)} to ${formatMonth(end)}`;
}

/** A certification counts through its expiry date. One without an expiry never lapses. */
export function isValidOn({ expires }, today) {
  return !expires || today <= expires;
}

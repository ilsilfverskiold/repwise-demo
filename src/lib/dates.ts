// Date helpers shared by server loaders and client views. Dates in the data are ISO strings.
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-03" or an ISO timestamp -> "3 Dec" (the calendar date as written, no time-zone shift). */
export const fmtDate = (s: string) => `${Number(s.slice(8, 10))} ${MON[Number(s.slice(5, 7)) - 1]}`;
export const monthLabel = (m: number) => MON[m];

/** Whole days from a to b, by calendar date. */
export const daysBetween = (a: string, b: string) => Math.round((Date.parse(b.slice(0, 10)) - Date.parse(a.slice(0, 10))) / 86_400_000);

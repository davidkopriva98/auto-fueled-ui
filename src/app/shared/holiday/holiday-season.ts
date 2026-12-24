/**
 * Returns true from December 1 through January 6 (inclusive, Epiphany).
 * Returns false from January 7 through November 30.
 */
export function isTwinkleLightsActive(date: Date = new Date()): boolean {
	const month = date.getMonth();
	const day = date.getDate();

	return month === 11 || (month === 0 && day <= 6);
}

/**
 * Returns true for December, January, and February (leap-year safe: Feb 29 is active, Mar 1 is off).
 * Returns false from March 1 through November 30.
 */
export function isSnowActive(date: Date = new Date()): boolean {
	const month = date.getMonth();

	return month === 11 || month === 0 || month === 1;
}

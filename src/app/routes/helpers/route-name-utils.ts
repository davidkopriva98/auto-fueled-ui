import { RouteKey } from '../entities/route-key';

export const hydrateRouteMap = (displayString: string): Map<string, number> => {
	const newMap = new Map<string, number>();

	if (!displayString) return newMap;

	// Regex breakdown:
	// 1. Capture Start (lazy) until " -> "
	// 2. Capture End (lazy) until " {" or " ("
	// 3. Optional: Capture Description inside {}
	// 4. Capture Count inside ()
	// 5. Handle trailing comma/space or end of string
	const pattern = /(.+?) -> (.+?)(?: \{(.+?)\})?(?: \((\d+)\))?(?:, |$)/g;

	let match;

	// iterate over all matches in the string
	while ((match = pattern.exec(displayString)) !== null) {
		const [, start, end, desc, countStr] = match;

		const keyData: RouteKey = {
			start: start.trim(),
			end: end.trim(),
			desc: desc ? desc.trim() : '',
		};

		const key = JSON.stringify(keyData);
		const count = countStr ? parseInt(countStr, 10) : 1;

		newMap.set(key, count);
	}

	return newMap;
};

export const updateRouteSummary = (routeMap: Map<string, number>, rawInput: string): string => {
	const [start, end, description] = rawInput.split('::').map((s) => s?.trim());

	if (start && end) {
		const cleanDesc = description && description !== 'undefined' ? description : '';
		const keyData: RouteKey = { start, end, desc: cleanDesc };
		const key = JSON.stringify(keyData);
		routeMap.set(key, (routeMap.get(key) || 0) + 1);
	}

	const summaryParts: string[] = [];

	routeMap.forEach((count, key) => {
		const { start, end, desc } = JSON.parse(key) as RouteKey;

		let entry = `${start} -> ${end}`;
		if (desc) {
			entry += ` {${desc}}`;
		}
		if (count > 1) {
			entry += ` (${count})`;
		}

		summaryParts.push(entry);
	});

	return summaryParts.join(', ');
};

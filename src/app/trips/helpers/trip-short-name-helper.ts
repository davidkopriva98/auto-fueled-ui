import { Trip } from '../entities/trip';

export class TripShortNameHelper {
	public static combineAndCountTrips(trips: Trip[]): string {
		const tripsCount = new Map<number, number>();
		for (const trip of trips) {
			tripsCount.set(trip.id!, (tripsCount.get(trip.id!) ?? 0) + 1);
		}
		return this.combineShortNames(trips, tripsCount);
	}

	public static combineShortNames(trips: Trip[], tripsCount: Map<number, number>): string {
		let description = '';

		const allShortNames = this.mapShortNamesWithCount(trips, tripsCount);
		const shortNameKeys = this.extractShortNameKeys(allShortNames);
		const usedShortNames: Map<string, number> = new Map<string, number>();

		shortNameKeys.forEach((key) => {
			const usedCount = usedShortNames.get(key) ?? 0;
			const count = allShortNames.get(key)!;
			const remainingCount = count - usedCount;

			// skip if it was already used as way back
			if (remainingCount > 0) {
				// skip fancy logic if it doesn't have '->'
				if (key.includes('->')) {
					const parts = key.split(/ *-> */);
					//for now only support shortNames with only 2 destinations
					if (parts.length === 2) {
						const reverse = `${parts[1].trim()} -> ${parts[0].trim()}`;

						const reverseCount = allShortNames.get(reverse) ?? 0;
						const usedReverseCount = usedShortNames.get(reverse) ?? 0;
						const remainingReverseCount = reverseCount - usedReverseCount;

						const bothUsedCount = Math.min(count, remainingReverseCount);
						// check if reverse was can still be used
						if (remainingReverseCount > 0) {
							if (bothUsedCount > 0) {
								description +=
									bothUsedCount > 1
										? `, ${key} -> ${parts[0].trim()} (${bothUsedCount})`
										: `, ${key} -> ${parts[0].trim()}`;
								usedShortNames.set(key, (usedShortNames.get(key) ?? 0) + bothUsedCount);
								usedShortNames.set(reverse, (usedShortNames.get(reverse) ?? 0) + bothUsedCount);
							} else {
								description += remainingCount > 1 ? `, ${key} (${remainingCount})` : `, ${key}`;
								usedShortNames.set(key, (usedShortNames.get(key) ?? 0) + remainingCount);
							}
						} else {
							description += remainingCount > 1 ? `, ${key} (${remainingCount})` : `, ${key}`;
							usedShortNames.set(key, (usedShortNames.get(key) ?? 0) + remainingCount);
						}

						// add remaining shortNames in case there were less reverse names than original names
						if (remainingCount - bothUsedCount > 0) {
							description +=
								remainingCount - bothUsedCount > 1 ? `, ${key} (${remainingCount - bothUsedCount})` : `, ${key}`;
							usedShortNames.set(key, (usedShortNames.get(key) ?? 0) + remainingCount - bothUsedCount);
						}
					} else {
						description += remainingCount > 1 ? `, ${key} (${remainingCount})` : `, ${key}`;
						usedShortNames.set(key, (usedShortNames.get(key) ?? 0) + remainingCount);
					}
				} else {
					description += remainingCount > 1 ? `, ${key} (${remainingCount})` : `, ${key}`;
					usedShortNames.set(key, (usedShortNames.get(key) ?? 0) + remainingCount);
				}
			}
		});
		return description.trim().substring(2);
	}

	// extract shortNames from keys and put Ljubljana on top
	private static extractShortNameKeys(map: Map<string, number>): string[] {
		return [...map.keys()].sort((a, b) => {
			const aStartsWithLjubljana = a.startsWith('Ljubljana');
			const bStartsWithLjubljana = b.startsWith('Ljubljana');

			if (aStartsWithLjubljana && !bStartsWithLjubljana) {
				return -1;
			}
			if (!aStartsWithLjubljana && bStartsWithLjubljana) {
				return 1;
			}
			return 0;
		});
	}

	//Convert all trips to a map with shortName and count of repeats
	private static mapShortNamesWithCount(trips: Trip[], tripsCount: Map<number, number>): Map<string, number> {
		const allShortTitles: Map<string, number> = new Map<string, number>();
		[...tripsCount.keys()].forEach((key) => {
			const shortName = trips.find((trip) => trip.id === key)!.shortName ?? '';
			let count = (allShortTitles.get(shortName) ?? 0) + (tripsCount.get(key) ?? 0);
			allShortTitles.set(shortName, count);
		});
		return allShortTitles;
	}
}

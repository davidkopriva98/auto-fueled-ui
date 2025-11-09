import { Trip } from '../entities/trip';

export class TripDescriptionsHelper {
	public static prepareTripsForDescription(trips: Trip[]): [Trip[], Map<number, number>] {
		const countMap = new Map<number, number>();
		const refactorTrips: Trip[] = [];

		trips.forEach((trip) => {
			if (!countMap.has(trip.id!)) {
				refactorTrips.push(trip);
			}
			countMap.set(trip.id!, (countMap.get(trip.id!) || 0) + 1);
		});

		return [refactorTrips, countMap];
	}

	public static getTripsDescription(trips: Trip[], tripsCount: Map<number, number>): string {
		let tripDescriptions = '';

		const leavingStart: Trip[] = [];
		const comingBackToStart: Trip[] = [];
		const startFinishLocation = new Map<string, number>();
		const finishStartLocation = new Map<string, number>();

		const usedStartFinishLocation = new Map<string, number>();
		const usedFinishStartLocation = new Map<string, number>();

		trips.forEach((trip) => {
			if (tripsCount.has(trip.id!)) {
				if (trip.comingBack) {
					for (let i = 0; i < tripsCount.get(trip.id!)!; i++) {
						comingBackToStart.push(trip);
					}
					const finishCount = finishStartLocation.get(`${trip.start};${trip.finish}`) ?? 0;
					finishStartLocation.set(`${trip.start};${trip.finish}`, finishCount + tripsCount.get(trip.id!)!);
				} else {
					for (let i = 0; i < tripsCount.get(trip.id!)!; i++) {
						leavingStart.push(trip);
					}
					const startCount = startFinishLocation.get(`${trip.start};${trip.finish}`) ?? 0;
					startFinishLocation.set(`${trip.start};${trip.finish}`, startCount + tripsCount.get(trip.id!)!);
				}
			}
		});

		leavingStart.forEach((trip) => {
			const mapKey = `${trip.start};${trip.finish}`;
			const backMapKey = `${trip.finish};${trip.start}`;
			const sameTripCount = startFinishLocation.get(mapKey)!;
			const sameTripRemaining = sameTripCount - (usedStartFinishLocation.get(mapKey) ?? 0);
			if (sameTripRemaining > 0) {
				const sameBackTripCount = finishStartLocation.get(backMapKey) ?? 0;
				const sameBackTripRemaining = sameBackTripCount - (usedFinishStartLocation.get(backMapKey) ?? 0);
				const completeTripCount = Math.min(sameTripRemaining, sameBackTripRemaining);
				if (sameBackTripRemaining > 0) {
					//TODO what if shortName is undefined
					if (completeTripCount > 0) {
						// Found more than 0 complete trips - full circle
						tripDescriptions +=
							`${trip.start} ↔ ${trip.finish}` + (completeTripCount > 1 ? ` (${completeTripCount})` : '') + ', ';
						usedStartFinishLocation.set(mapKey, (usedStartFinishLocation.get(mapKey) ?? 0) + completeTripCount);
						usedFinishStartLocation.set(backMapKey, (usedFinishStartLocation.get(mapKey) ?? 0) + completeTripCount);
					} else {
						tripDescriptions +=
							`${trip.start} → ${trip.finish}` + (sameTripRemaining > 1 ? ` (${sameTripRemaining})` : '') + ', ';
						usedStartFinishLocation.set(mapKey, (usedStartFinishLocation.get(mapKey) ?? 0) + sameTripRemaining);
					}
				} else {
					tripDescriptions +=
						`${trip.start} → ${trip.finish}` + (sameTripRemaining > 1 ? ` (${sameTripRemaining})` : '') + ', ';
					usedStartFinishLocation.set(mapKey, (usedStartFinishLocation.get(mapKey) ?? 0) + sameTripRemaining);
				}

				// add remaining shortNames in case there were less coming back trips
				if (sameTripRemaining - completeTripCount > 0) {
					tripDescriptions +=
						`${trip.start} → ${trip.finish}` +
						(sameTripRemaining - completeTripCount > 1 ? ` (${sameTripRemaining - completeTripCount})` : '') +
						', ';
					usedStartFinishLocation.set(
						mapKey,
						(usedStartFinishLocation.get(mapKey) ?? 0) + (sameTripRemaining - completeTripCount),
					);
				}
			}
		});

		comingBackToStart.forEach((trip) => {
			const mapKey = `${trip.start};${trip.finish}`;
			const sameTripCount = finishStartLocation.get(mapKey)!;
			const sameTripRemaining = (usedFinishStartLocation.get(mapKey) ?? 0) - sameTripCount;

			if (sameTripRemaining > 0) {
				tripDescriptions +=
					`${trip.start} → ${trip.finish}` + (sameTripRemaining > 1 ? ` (${sameTripRemaining})` : '') + ', ';
				usedFinishStartLocation.set(mapKey, (usedFinishStartLocation.get(mapKey) ?? 0) + sameTripRemaining);
			}
		});

		return tripDescriptions.substring(0, tripDescriptions.lastIndexOf(','));
	}
}

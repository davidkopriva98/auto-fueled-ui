export interface FuelStats {
	weightedAverage?: number;
	median?: number;
	min?: number;
	minId?: number;
	max?: number;
	maxId?: number;
	recentAverage?: number;
	recentDelta?: number;
	longestRangeKm?: number;
	longestRangeId?: number;
	avgKmPerTank?: number;
	fullRefuelCount: number;
	totalStopCount: number;
}

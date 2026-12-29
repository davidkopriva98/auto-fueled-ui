import { ActiveTyreGroup } from './active-tyre-group';
import { ActivityStats } from './activity-stats';
import { CostStats } from './cost-stats';
import { DrivingImpactStats } from './driving-impact-stats';
import { FuelPriceStats } from './fuel-price-stats';
import { FuelStats } from './fuel-stats';

export interface VehicleStatistics {
	period: string;
	availableYears: number[];
	hasData: boolean;
	firstRecordDate?: string;
	lastRecordDate?: string;
	currentOdometer?: number;
	trackedKilometres?: number;
	fuel?: FuelStats;
	costs?: CostStats;
	fuelPrices?: FuelPriceStats;
	drivingImpact?: DrivingImpactStats;
	activity?: ActivityStats;
	activeTyres: ActiveTyreGroup[];
}

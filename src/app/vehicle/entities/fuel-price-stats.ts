import { CountryStat } from './country-stat';
import { StationStat } from './station-stat';

export interface FuelPriceStats {
	totalLitres: number;
	avgPricePerLitre?: number;
	minPricePerLitre?: number;
	minPriceConsumptionId?: number;
	maxPricePerLitre?: number;
	maxPriceConsumptionId?: number;
	topStations: StationStat[];
	countries: CountryStat[];
}

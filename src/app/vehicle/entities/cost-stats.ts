import { CostCategoryStat } from './cost-category-stat';

export interface CostStats {
	fuelCost: number;
	otherCostsNet: number;
	totalCost: number;
	costPerKm?: number;
	costPer100Km?: number;
	fuelCostPer100Km?: number;
	avgMonthlyCost: number;
	avgYearlyCost: number;
	categories: CostCategoryStat[];
}

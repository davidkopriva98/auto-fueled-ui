import { PageMode } from '../helpers/page-mode.enum';

export interface PageProperties {
	title: string;
	mode: string;
	vehicleId: number;
	consumptionId?: number;
	costId?: number;
	forceHide: boolean;
	pageMode: PageMode;
}

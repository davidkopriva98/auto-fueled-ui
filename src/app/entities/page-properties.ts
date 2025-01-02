import { PageMode } from '../helpers/page-mode.enum';

export interface PageProperties {
	title: string;
	mode: string;
	vehicleId: number;
	consumptionId?: number;
	costId?: number;
	serviceId?: number;
	forceHide: boolean;
	pageMode: PageMode;
}

import { Stop } from './stop';

export interface CreateConsumption {
	id?: number;
	tripKilometres?: number;
	startKilometres?: number;
	endKilometres?: number;
	date: string;
	sumLitres: number;
	sumTotalPrice?: number;
	consumption?: number;
	cityDriving?: number;
	ruralDriving?: number;
	motorwayDriving?: number;
	stuckInQueues?: boolean;
	ecoDriving?: boolean;
	spiritedDriving?: boolean;
	normalDriving?: boolean;
	firstFuel?: boolean;
	description?: string;
	stopDtos?: Stop[];

	createdBy?: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}

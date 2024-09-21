import { Stop } from './stop';
import { Metadata } from './metadata';

export interface Consumption extends Metadata {
	id: number;
	tripKilometres?: number;
	startKilometres?: number;
	endKilometres: number;
	date: string;
	sumLitres: number;
	sumTotalPrice?: number;
	consumption?: number;
	cityDriving?: number;
	ruralDriving?: number;
	motorwayDriving?: number;
	stuckInQueues: boolean;
	ecoDriving: boolean;
	spiritedDriving: boolean;
	normalDriving: boolean;
	roofBox: boolean;
	firstFuel: boolean;
	description?: string;
	stopDtos: Stop[];
}

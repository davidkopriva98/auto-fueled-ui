import { GhPoint } from '../../map/entities/gh-point';

export interface Route {
	id?: number;
	startLocation: string;
	endLocation: string;
	description?: string;
	cityDriving: number;
	ruralDriving: number;
	motorwayDriving: number;
	totalDistance: number;
	points?: GhPoint[];
	temporary: boolean;
}

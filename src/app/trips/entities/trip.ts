export interface Trip {
	id?: number;
	shortName?: string;
	name: string;
	cityDriving?: number;
	ruralDriving?: number;
	motorwayDriving?: number;
	temporary: boolean;
}

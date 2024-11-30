export interface Trip {
	id?: number;
	name: string;
	shortName?: string;
	start: string;
	finish: string;
	comingBack: boolean;
	cityDriving?: number;
	ruralDriving?: number;
	motorwayDriving?: number;
	temporary: boolean;
}

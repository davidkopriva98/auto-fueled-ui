export interface Trip {
	id?: number;
	vehicleId: number;
	description: string;
	cityDriving: number;
	ruralDriving: number;
	motorwayDriving: number;

	createdBy?: string;
	modifiedBy: string;
	readonly createdAt?: string;
	readonly modifiedAt?: string;
}

import { Vehicle } from '../entities/vehicle';

export class VehicleIdName {
	public static store(vehicles: Vehicle[]): void {
		vehicles.forEach((vehicle) => {
			sessionStorage.setItem(vehicle.id!.toString(), `${vehicle.make} ${vehicle.model}`);
		});
	}

	public static get(vehicleId: number): string | undefined {
		return sessionStorage.getItem(vehicleId.toString()) ?? undefined;
	}
}

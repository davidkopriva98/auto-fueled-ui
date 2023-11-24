import { DrawerLink } from '../entities/drawer-link';

export class DrawerLinks {
	public static getHomeLink(): DrawerLink {
		return {
			name: 'Vsa vozila',
			icon: 'home',
			route: '/',
		};
	}

	public static getDifferentOptionsLink(vehicleId: number): DrawerLink {
		return {
			name: 'Ostali podatki',
			icon: 'grid_view',
			route: `/vehicle/${vehicleId}/options`,
		};
	}

	public static getConsumptionLink(vehicleId: number): DrawerLink {
		return {
			name: 'Poraba',
			icon: 'local_gas_station',
			route: `/vehicle/${vehicleId}/fuel`,
		};
	}

	public static getMapLink(vehicleId: number): DrawerLink {
		return {
			name: 'Zemljevid',
			icon: 'map',
			route: `/vehicle/${vehicleId}/map`,
		};
	}

	public static getPetrolStationLink(): DrawerLink {
		return {
			name: 'Bencinske postaje',
			icon: 'local_gas_station',
			route: `/petrol-station`,
		};
	}

	public static getColourSeverityLink(vehicleId: number): DrawerLink {
		return {
			name: 'Uredi barvno lestvico',
			icon: 'palette',
			route: `/vehicle/${vehicleId}/severity`,
		};
	}

	public static getAnalyticsLink(vehicleId: number): DrawerLink {
		return {
			name: 'Statistika',
			icon: 'query_stats',
			route: `/vehicle/${vehicleId}/analytics`,
		};
	}

	public static getEditVehicleLink(vehicleId: number): DrawerLink {
		return {
			name: 'Uredi vozilo',
			icon: 'edit',
			route: `/vehicle/${vehicleId}/edit`,
		};
	}

	public static getCreateVehicleLink(): DrawerLink {
		return {
			name: 'Novo vozilo',
			icon: 'add',
			route: `/vehicle/add`,
		};
	}

	public static forAllConsumption(vehicleId: number): DrawerLink[] {
		return [
			this.getHomeLink(),
			this.getDifferentOptionsLink(vehicleId),
			this.getMapLink(vehicleId),
			this.getAnalyticsLink(vehicleId),
			this.getColourSeverityLink(vehicleId),
		];
	}

	public static forCharts(vehicleId: number): DrawerLink[] {
		return [
			this.getHomeLink(),
			this.getDifferentOptionsLink(vehicleId),
			this.getConsumptionLink(vehicleId),
			this.getMapLink(vehicleId),
			this.getAnalyticsLink(vehicleId),
		];
	}

	public static forEverythingTyre(vehicleId: number): DrawerLink[] {
		return [this.getHomeLink(), this.getDifferentOptionsLink(vehicleId), this.getConsumptionLink(vehicleId)];
	}
}

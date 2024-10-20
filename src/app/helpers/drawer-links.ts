import { DrawerLink } from '../entities/drawer-link';

export class DrawerLinks {
	public static getHomeLink(): DrawerLink {
		return {
			name: 'Vsa vozila',
			icon: 'home',
			imageSrc: 'assets/icons/fleet.png',
			routerLink: '/vehicle',
			replaceUrl: true,
		};
	}

	public static getConsumptionLink(vehicleId: number): DrawerLink {
		return {
			name: 'Poraba',
			icon: 'local_gas_station',
			imageSrc: 'assets/icons/fuel.png',
			routerLink: `/vehicle/${vehicleId}/fuel/all`,
			replaceUrl: true,
		};
	}

	public static getMapLink(vehicleId: number): DrawerLink {
		return {
			name: 'Zemljevid',
			icon: 'map',
			imageSrc: 'assets/map.png',
			routerLink: `/vehicle/${vehicleId}/map`,
			replaceUrl: true,
		};
	}

	public static getTyreLink(vehicleId: number): DrawerLink {
		return {
			name: 'Pnevmatike',
			icon: 'tire_repair',
			imageSrc: 'assets/icons/other.png',
			routerLink: `/vehicle/${vehicleId}/tyre`,
			replaceUrl: true,
		};
	}

	public static getCostLink(vehicleId: number): DrawerLink {
		return {
			disabled: false,
			name: 'Stroški',
			icon: 'payments',
			imageSrc: 'assets/money-bag.png',
			replaceUrl: true,
			routerLink: `/vehicle/${vehicleId}/cost`,
		};
	}

	public static getPetrolStationLink(): DrawerLink {
		return {
			name: 'Bencinske postaje',
			icon: 'local_gas_station',
			imageSrc: 'assets/gas-station.png',
			routerLink: `/petrol-station/all`,
			replaceUrl: false,
		};
	}

	public static getCostTypesLink(): DrawerLink {
		return {
			name: 'Kategorije stroškov',
			icon: 'category',
			imageSrc: 'assets/icons/categories.png',
			routerLink: `/cost/type/all`,
			replaceUrl: false,
		};
	}

	public static getSavedRoutesLink(): DrawerLink {
		return {
			name: 'Shranjene poti',
			icon: 'road',
			imageSrc: 'assets/icons/motorway.png',
			routerLink: `/saved-route`,
			replaceUrl: false,
		};
	}

	public static getColourSeverityLink(vehicleId: number): DrawerLink {
		return {
			name: 'Barve',
			icon: 'palette',
			imageSrc: 'assets/icons/palette.png',
			routerLink: `/vehicle/${vehicleId}/severity`,
			replaceUrl: true,
		};
	}

	public static getAnalyticsLink(vehicleId: number): DrawerLink {
		return {
			name: 'Statistika',
			icon: 'query_stats',
			imageSrc: 'assets/analytics.png',
			routerLink: `/vehicle/${vehicleId}/analytics`,
			replaceUrl: true,
		};
	}

	public static getChartLink(vehicleId: number): DrawerLink {
		return {
			name: 'Grafi',
			icon: 'charts',
			imageSrc: 'assets/report.png',
			routerLink: `/vehicle/${vehicleId}/chart`,
			replaceUrl: true,
		};
	}

	public static getEditVehicleLink(vehicleId: number): DrawerLink {
		return {
			name: 'Uredi vozilo',
			icon: 'edit',
			imageSrc: 'assets/icons/car.png',
			routerLink: `/vehicle/${vehicleId}/edit`,
			replaceUrl: false,
		};
	}

	public static getCreateVehicleLink(): DrawerLink {
		return {
			name: 'Novo vozilo',
			icon: 'add',
			imageSrc: 'assets/icons/new-car.png',
			routerLink: `/vehicle/add`,
			replaceUrl: false,
		};
	}

	public static getServiceLink(vehicleId: number): DrawerLink {
		return {
			name: 'Servisi',
			icon: 'wrench',
			imageSrc: 'assets/icons/wrench.png',
			routerLink: `/vehicle/${vehicleId}/service/all`,
			replaceUrl: true,
		};
	}

	public static getEditVehicleDrawerLink(mode: string, vehicleId: number): DrawerLink | undefined {
		if (mode === 'all-vehicles') {
			return undefined;
		} else {
			return this.getEditVehicleLink(vehicleId);
		}
	}

	public static getLinks(mode: string, vehicleId: number): DrawerLink[] {
		if (mode === 'all-vehicles') {
			return [
				this.getCreateVehicleLink(),
				this.getPetrolStationLink(),
				this.getCostTypesLink(),
				this.getSavedRoutesLink(),
			];
		} else if (mode === 'vehicle-details') {
			return [
				this.getConsumptionLink(vehicleId),
				this.getCostLink(vehicleId),
				this.getServiceLink(vehicleId),
				this.getTyreLink(vehicleId),
				this.getMapLink(vehicleId),
				this.getAnalyticsLink(vehicleId),
				this.getChartLink(vehicleId),
				this.getColourSeverityLink(vehicleId),
			];
		}
		return [];
	}
}

import { EventEmitter, Injectable, signal } from '@angular/core';
import { MatDrawer } from '@angular/material/sidenav';
import { PageProperties } from '../entities/page-properties';
import { PageMode } from '../helpers/page-mode.enum';

@Injectable({
	providedIn: 'root',
})
export class NavBarPropertiesService {
	vehicleId = signal<number | undefined>(undefined);
	consumptionId = signal<number | undefined>(undefined);
	costId = signal<number | undefined>(undefined);
	title = signal<string | undefined>(undefined);
	subtitle = signal<string | undefined>(undefined);

	drawer = signal<MatDrawer | undefined>(undefined);
	showDrawerButton = signal(false);
	openBottomNavigation = new EventEmitter<undefined>();

	showTripsButton = signal(false);

	showApplicationName = signal(true);

	allowFairlyLights = signal<boolean>(false);

	showBackButton = signal(false);

	onSaveButtonClick = new EventEmitter<undefined>();
	disableSaveButton = signal(false);
	showSaveButton = signal(false);

	chooseFile = new EventEmitter<undefined>();

	reset(): void {
		this.vehicleId.set(undefined);
		this.consumptionId.set(undefined);
		this.costId.set(undefined);
		this.title.set(undefined);
		this.subtitle.set(undefined);
		this.showDrawerButton.set(false);
		this.showTripsButton.set(false);
		this.showApplicationName.set(false);
		this.allowFairlyLights.set(false);
		this.showBackButton.set(false);
		this.disableSaveButton.set(false);
		this.showSaveButton.set(false);
	}

	setUpNavBar(properties: PageProperties): void {
		this.reset();

		switch (properties.pageMode) {
			case PageMode.ALL_VEHICLES:
				this.allowFairlyLights.set(true);
				this.showApplicationName.set(true);
				break;
			case PageMode.ALL_PETROL_STATIONS:
				this.allowFairlyLights.set(true);
				this.title.set(properties.title);
				this.showBackButton.set(true);
				break;
			case PageMode.CREATE_EDIT_PETROL_STATION:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				break;
			case PageMode.CREATE_EDIT_VEHICLE:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.ADD_CONSUMPTION:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.CREATE_EDIT_COST:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.CREATE_EDIT_TRIP:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.CREATE_EDIT_VEHICLE_STOP:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.SELECT_CONSUMPTION_STOP:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.EDIT_CONSUMPTION:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.EDIT_KM:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.EDIT_DRIVING_DATA:
				this.subtitle.set(properties.title);
				this.vehicleId.set(properties.vehicleId);
				this.showBackButton.set(true);
				this.showSaveButton.set(true);
				break;
			case PageMode.ALL_CONSUMPTIONS:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showTripsButton.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.ALL_COST:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.CONSUMPTION_DETAILS:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.consumptionId.set(properties.consumptionId);
				this.showBackButton.set(true);
				break;
			case PageMode.SEVERITY:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.VEHICLE_DETAILS:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.COST_DETAILS:
				this.costId.set(properties.costId);
				this.subtitle.set(properties.title);
				this.vehicleId.set(properties.vehicleId);
				this.showBackButton.set(true);
				break;
			case PageMode.MAP_OF_STOPS:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.CHARTS:
				this.vehicleId.set(properties.vehicleId);
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.NOT_FOUND:
				this.title.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.TYRE_MAIN_PAGE:
				this.subtitle.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.CREATE_EDIT_TYRE_CHANGE:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.CREATE_EDIT_TYRE:
				this.subtitle.set(properties.title);
				this.showBackButton.set(true);
				this.vehicleId.set(properties.vehicleId);
				break;
			case PageMode.ALL_COST_TYPES:
				this.title.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showBackButton.set(true);
				break;
			case PageMode.LOGGED_OUT:
				this.title.set(properties.title);
				this.allowFairlyLights.set(true);
				this.showApplicationName.set(true);
				break;
		}
	}
}

import { Injectable, signal } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class NavigationButtonsPropertiesService {
	vehicleId = signal<number>(-1);
	navigationButtonsMode = signal<string>('all-vehicles');
	forceHide = signal(false);

	setNavigationButtons(mode: string, vehicleId: number, forceHide: boolean) {
		this.navigationButtonsMode.set(mode);
		this.vehicleId.set(vehicleId ?? -1);
		this.forceHide.set(forceHide);
	}
}

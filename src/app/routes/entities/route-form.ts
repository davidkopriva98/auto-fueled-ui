import { FormControl } from '@angular/forms';

export interface RouteForm {
	startLocation: FormControl<string>;
	endLocation: FormControl<string>;
	description: FormControl<string>;
	cityDriving: FormControl<number>;
	ruralDriving: FormControl<number>;
	motorwayDriving: FormControl<number>;
	totalDistance: FormControl<number>;
	graphhopperRouteData: FormControl<string>;
}

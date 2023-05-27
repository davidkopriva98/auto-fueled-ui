import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from '@auth0/auth0-angular';
import { LoggedOut } from './logged-out/logged-out.component';

const routes: Routes = [
	{ path: 'logged-out', component: LoggedOut, title: 'Autofueled' },
	{ path: '', pathMatch: 'full', redirectTo: 'vehicle' },
	{
		path: 'vehicle',
		loadChildren: () => import('./vehicle/vehicle.module').then((m) => m.VehicleModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/fuel',
		loadChildren: () => import('./fuel/fuel.module').then((m) => m.FuelModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/severity',
		canActivate: [AuthGuard],
		loadChildren: () => import('./severity/vehicle-severity.module').then((m) => m.VehicleSeverityModule),
	},
	{
		path: 'vehicle/:vehicleId/tyre',
		loadChildren: () => import('./tyre/tyre.module').then((m) => m.TyreModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'petrol-station',
		loadChildren: () => import('./petrol-stations/petrol-stations.module').then((m) => m.PetrolStationsModule),
		canActivate: [AuthGuard],
	},
	{
		path: 'vehicle/:vehicleId/map',
		loadComponent: () => import('./map/all-stops-map/all-stops-map.component').then((m) => m.AllStopsMapComponent),
		canActivate: [AuthGuard],
		title: 'Zemljevid točenj goriva - Autofueled',
	},
	{ path: '**', component: PageNotFoundComponent, title: 'Autofueled' },
];

@NgModule({
	imports: [RouterModule.forRoot(routes, { paramsInheritanceStrategy: 'always', useHash: true })],
	exports: [RouterModule],
})
export class AppRoutingModule {}

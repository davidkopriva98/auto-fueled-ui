import { Routes } from '@angular/router';
import { AllPetrolStationsComponent } from './all-petrol-stations/all-petrol-stations.component';
import { AddPetrolStationComponent } from './manage-petrol-station/add-petrol-station/add-petrol-station.component';
import { EditPetrolStationComponent } from './manage-petrol-station/edit-petrol-station/edit-petrol-station.component';

export const petrolStationRoutes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'all' },
	{
		path: 'all',
		component: AllPetrolStationsComponent,
		title: 'Bencinske postaje - Autofueled',
		data: { cache: true, title: 'Bencinske postaje - Autofueled' },
	},
	{
		path: 'add',
		component: AddPetrolStationComponent,
		title: 'Dodajanje bencinske postaje - Autofueled',
		data: { resetCache: ['Bencinske postaje - Autofueled'], title: 'Dodajanje bencinske postaje - Autofueled' },
	},
	{
		path: 'edit/:petrolStationId',
		component: EditPetrolStationComponent,
		title: 'Urejanje bencinske postaje - Autofueled',
		data: { resetCache: ['Bencinske postaje - Autofueled'], title: 'Urejanje bencinske postaje - Autofueled' },
	},
];

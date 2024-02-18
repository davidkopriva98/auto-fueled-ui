import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	computed,
	inject,
	Input,
	OnInit,
	signal,
} from '@angular/core';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { GeocodeSelectComponent } from '../components/geocode-select/geocode-select.component';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';
import { OpenLayersMapRouteComponent } from '../components/open-layers-map-route/open-layers-map-route.component';
import { PartRouteTypeSelectComponent } from '../components/part-route-type-select/part-route-type-select.component';
import { RouteSelectComponent } from '../components/route-select/route-select.component';
import { SearchForRouteComponent } from '../components/search-for-route/search-for-route.component';
import { OpenLayersMapComponent } from '../components/open-layers-map/open-layers-map.component';
import { OpenLayersMapSelectComponent } from '../components/open-layers-map-select/open-layers-map-select.component';
import { MatFabButton } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Location } from '@angular/common';
import { SelectPetrolStationLocationService } from '../../services/select-petrol-station-location.service';

@Component({
	selector: 'app-select-location-map',
	standalone: true,
	imports: [
		NavBarComponent,
		GeocodeSelectComponent,
		MtxLoaderModule,
		OpenLayersMapRouteComponent,
		PartRouteTypeSelectComponent,
		RouteSelectComponent,
		SearchForRouteComponent,
		OpenLayersMapComponent,
		OpenLayersMapSelectComponent,
		MatFabButton,
		MatIconModule,
	],
	templateUrl: './select-location-map.component.html',
	styleUrl: './select-location-map.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectLocationMapComponent implements OnInit {
	@Input() vehicleId!: number;

	private selectedLocation = signal<string[]>([]);
	protected saveDisabled = computed(() => this.selectedLocation().length !== 2);

	private cd = inject(ChangeDetectorRef);
	private location = inject(Location);
	private selectPetrolStationLocation = inject(SelectPetrolStationLocationService);

	ngOnInit() {
		this.vehicleId = +this.vehicleId;
	}

	selectLocation(selectedLocation: string[]) {
		this.selectedLocation.update(() => selectedLocation);
		this.cd.detectChanges();
	}

	saveLocation(): void {
		this.selectPetrolStationLocation.petrolStationLocation.emit(this.selectedLocation());
		this.location.back();
	}
}

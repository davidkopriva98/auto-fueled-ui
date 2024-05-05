import { ChangeDetectionStrategy, Component, computed, effect, inject, input, Signal, signal } from '@angular/core';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { CostRestApiService } from '../services/cost-rest-api.service';
import { Cost } from '../entities/cost';
import { Location, NgIf, NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { DateFnsPipe } from '../../pipes/date-fns.pipe';
import { LabelManageComponent } from '../../components/label-manage/label-manage.component';
import { MatIcon } from '@angular/material/icon';
import { CostImageService } from '../services/cost-image.service';
import { CostItemCardComponent } from '../components/cost-item-card/cost-item-card.component';
import { DeviceSizeService } from '../../services/device-size.service';
import { OpenLayersMapComponent } from '../../map/components/open-layers-map/open-layers-map.component';
import { LatLong } from '../../map/entities/lat-lon';
import { collapse, expand } from '../../animations/animations';
import { FileName } from '../../files/entities/file-name';
import { FileCardComponent } from '../../files/components/file-card/file-card.component';

@Component({
	selector: 'app-cost-details',
	standalone: true,
	imports: [
		NavBarComponent,
		MtxLoader,
		DateFnsPipe,
		LabelManageComponent,
		MatIcon,
		NgOptimizedImage,
		TitleCasePipe,
		CostItemCardComponent,
		NgIf,
		OpenLayersMapComponent,
		FileCardComponent,
	],
	templateUrl: './cost-details.component.html',
	styleUrl: './cost-details.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	animations: [collapse, expand],
})
export class CostDetailsComponent {
	vehicleId = input.required({
		transform: (value: undefined | string) => (typeof value === 'string' ? Number.parseInt(value) : undefined),
	});
	costId = input.required({
		transform: (value: undefined | string) => (typeof value === 'string' ? Number.parseInt(value) : undefined),
	});

	cost = signal<Cost | undefined>(undefined);
	costFiles = signal<FileName[]>([]);
	loading = signal(true);
	protected costImage = inject(CostImageService);
	protected mapPoint: Signal<LatLong | undefined> = computed(() => {
		if (this.cost() && this.cost()?.latitude && this.cost()?.longitude) {
			return { latitude: this.cost()?.latitude, longitude: this.cost()?.longitude };
		} else {
			return undefined;
		}
	});
	protected showMap = signal(false);
	private costApi = inject(CostRestApiService);
	private location = inject(Location);
	private deviceSize = inject(DeviceSizeService);
	protected isSmall = computed(() => this.deviceSize.isSmallScreen());

	constructor() {
		effect(() => {
			this.getCostItem();
		});
	}

	private getCostItem(): void {
		this.costApi.getCost(this.vehicleId()!, this.costId()!).subscribe({
			next: (value) => {
				if (value.status !== 204) {
					this.cost.set(value.body?.costEntity ?? undefined);
					this.costFiles.set(value.body?.costFiles ?? []);
				}
			},
			error: (err) => {
				console.error('Failed to fetch cost.', err);
				this.location.back();
			},
		});
	}
}

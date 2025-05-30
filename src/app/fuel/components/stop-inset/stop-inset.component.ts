import { booleanAttribute, Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { Stop } from '../../../entities/stop';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DecimalPipe, NgOptimizedImage, UpperCasePipe } from '@angular/common';
import { DeviceSizeService } from '../../../services/device-size.service';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { PetrolStationLogosHolderService } from '../../../petrol-stations/services/petrol-station-logos-holder.service';

@Component({
	selector: 'app-stop-inset',
	templateUrl: './stop-inset.component.html',
	styleUrls: ['./stop-inset.component.scss'],
	imports: [
		MatIconModule,
		MatDividerModule,
		MatFormFieldModule,
		UpperCasePipe,
		DecimalPipe,
		DateFnsPipe,
		AfLabelValueComponent,
		NgOptimizedImage,
	],
	encapsulation: ViewEncapsulation.None,
	host: {
		class: 'stop-inset',
		'[style.padding]': 'padding()',
		'[class.stop-inset__details]': 'detailView()',
		'[class.stop-inset__quick]': '!detailView()',
		'[class.stop-inset__no-image]': '!stop().petrolStationDto || !stop().petrolStationDto!.image',
	},
})
export class StopInsetComponent {
	readonly stop = input.required<Stop>();
	readonly detailView = input(false, { transform: booleanAttribute });
	readonly imgWidth = computed(() => this.stop().petrolStationDto?.image?.tags?.width);
	readonly imgHeight = computed(() => this.stop().petrolStationDto?.image?.tags?.height);
	private deviceSize = inject(DeviceSizeService);
	readonly padding = computed(() => {
		if (this.deviceSize.isHandset()) {
			return 'var(--af-gap-small)';
		}
		return 'var(--af-gap-large)';
	});
	private petrolStationLogosHolder = inject(PetrolStationLogosHolderService);
	readonly stationLogo = computed(() => {
		if (this.stop().petrolStationDto) {
			return (
				this.stop().petrolStationDto!.image ??
				this.petrolStationLogosHolder.getPetrolStationLogo(this.stop().petrolStationDto!.id!)
			);
		}
		return undefined;
	});
}

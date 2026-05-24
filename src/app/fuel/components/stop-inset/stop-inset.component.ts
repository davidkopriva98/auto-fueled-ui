import { DecimalPipe, NgOptimizedImage, UpperCasePipe } from '@angular/common';
import { booleanAttribute, Component, computed, effect, inject, input, signal, ViewEncapsulation } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { getTime, parseISO } from 'date-fns';

import { Stop } from '../../../entities/stop';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { DeviceSizeService } from '../../../services/device-size.service';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';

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
		'[class.stop-inset__no-image]': '!stop().petrolStationDto || imageFailedToLoad()',
	},
})
export class StopInsetComponent {
	readonly stop = input.required<Stop>();
	readonly detailView = input(false, { transform: booleanAttribute });
	readonly petrolStationLogo = computed(() => `petrol-station/${this.stop().petrolStationDto?.id}/image.png`);
	readonly petrolStationVersion = computed(() => getTime(parseISO(this.stop().petrolStationDto?.modifiedAt ?? '')));
	readonly imageFailedToLoad = signal(false);
	private deviceSize = inject(DeviceSizeService);
	readonly padding = computed(() => {
		if (this.deviceSize.isHandset()) {
			return 'var(--af-gap-small)';
		}
		return 'var(--af-gap-large)';
	});

	constructor() {
		effect(() => {
			console.log(this.petrolStationLogo());
		});
	}

	onImageError() {
		this.imageFailedToLoad.set(true);
	}
}

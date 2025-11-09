import { DecimalPipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { roundTo } from 'round-to';

import { AlertComponent } from '../../../components/alert/alert.component';
import { Consumption } from '../../../entities/consumption';
import { Severity } from '../../../entities/severity';
import { StoredFile } from '../../../entities/stored-file';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { AfCardWithDotComponent } from '../../../shared/components/af-card-with-dot/af-card-with-dot.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfMarginPaddingPropertiesDirective } from '../../../shared/directives/af-margin-padding-properties.directive';
import { ConsumptionIconColour } from '../../helpers/consumption-icon-colour';
import { StopInsetComponent } from '../stop-inset/stop-inset.component';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
	imports: [
		MatCardModule,
		RouterLink,
		AlertComponent,
		MatIconModule,
		MatDividerModule,
		StopInsetComponent,
		DecimalPipe,
		DateFnsPipe,
		NgOptimizedImage,
		AfCardWithDotComponent,
		AfLabelValueComponent,
		AfGridComponent,
	],
})
export class ConsumptionCardComponent extends AfMarginPaddingPropertiesDirective {
	readonly consumption = input.required<Consumption>();
	readonly prevConsumption = input<number | undefined>(undefined);
	readonly sortDescending = input(true);
	readonly severity = input<Severity[] | undefined>(undefined);
	readonly petrolStations = input<Map<number, StoredFile | undefined>>(new Map());
	readonly circlePosition = input<'left' | 'right' | undefined>(undefined);

	readonly paddingStyle = computed(() => `var(--af-gap-${this.padding()}`);

	readonly calculatedConsumption = computed(() => {
		const consumption = this.consumption();
		const stops = consumption.stopDtos;
		stops.sort((a, b) => {
			if (this.sortDescending()) {
				return Date.parse(b.date) - Date.parse(a.date);
			} else {
				return Date.parse(a.date) - Date.parse(b.date);
			}
		});
		stops.forEach((stop) => {
			if (stop.petrolStationDto && this.petrolStations().has(stop.petrolStationDto.id!)) {
				stop.petrolStationDto.image = this.petrolStations().get(stop.petrolStationDto.id!);
			}
		});
		consumption.stopDtos = stops;
		return consumption;
	});

	readonly motorwayPercent = computed(() => {
		if (this.calculatedConsumption().motorwayDriving && this.calculatedConsumption().tripKilometres) {
			return roundTo(
				(this.calculatedConsumption().motorwayDriving! * 100) / this.calculatedConsumption().tripKilometres!,
				0,
			);
		}
		return undefined;
	});
	readonly ruralPercent = computed(() => {
		if (this.calculatedConsumption().ruralDriving && this.calculatedConsumption().tripKilometres) {
			return roundTo(
				(this.calculatedConsumption().ruralDriving! * 100) / this.calculatedConsumption().tripKilometres!,
				0,
			);
		}
		return undefined;
	});
	readonly cityPercent = computed(() => {
		if (this.calculatedConsumption().cityDriving && this.calculatedConsumption().tripKilometres) {
			return roundTo(
				(this.calculatedConsumption().cityDriving! * 100) / this.calculatedConsumption().tripKilometres!,
				0,
			);
		}
		return undefined;
	});

	readonly consumptionColour = computed(() => {
		return ConsumptionIconColour.getColour(this.severity(), this.calculatedConsumption(), this.prevConsumption());
	});
	readonly odd = input.required<boolean>();
}

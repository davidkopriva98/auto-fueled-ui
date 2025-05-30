import { Component, computed, input } from '@angular/core';
import { Consumption } from '../../../entities/consumption';
import { Severity } from '../../../entities/severity';
import { PetrolStation } from '../../../entities/petrol-station';
import { ConsumptionIconColour } from '../../helpers/consumption-icon-colour';
import { DateFnsPipe } from '../../../pipes/date-fns.pipe';
import { StopInsetComponent } from '../stop-inset/stop-inset.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { AlertComponent } from '../../../components/alert/alert.component';
import { DecimalPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { roundTo } from 'round-to';
import { AfMarginPaddingPropertiesDirective } from '../../../shared/directives/af-margin-padding-properties.directive';
import { AfCardWithDotComponent } from '../../../shared/components/af-card-with-dot/af-card-with-dot.component';
import { AfLabelValueComponent } from '../../../shared/components/af-label-value/af-label-value.component';
import { AfGridComponent } from '../../../shared/components/af-grid/af-grid.component';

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
    AfGridComponent
],
})
export class ConsumptionCardComponent extends AfMarginPaddingPropertiesDirective {
	readonly consumptionInput = input.required<Consumption>({ alias: 'consumption' });
	readonly prevConsumption = input<number | undefined>(undefined);
	readonly sortDescending = input(true);
	readonly severity = input<Severity[] | undefined>(undefined);
	readonly petrolStations = input<PetrolStation[] | undefined>(undefined);
	readonly circlePosition = input<'left' | 'right' | undefined>(undefined);

	readonly paddingStyle = computed(() => `var(--af-gap-${this.padding()}`);

	readonly consumption = computed(() => {
		const consumption = this.consumptionInput();
		const stops = consumption.stopDtos;
		stops.sort((a, b) => {
			if (this.sortDescending()) {
				return Date.parse(b.date) - Date.parse(a.date);
			} else {
				return Date.parse(a.date) - Date.parse(b.date);
			}
		});
		stops.forEach((stop) => {
			if (stop.petrolStationDto) {
				const petrolStation = this.petrolStations()?.find((pS) => pS.id === stop.petrolStationDto?.id);
				if (petrolStation) {
					stop.petrolStationDto!.image = petrolStation.image;
				}
			}
		});
		consumption.stopDtos = stops;
		return consumption;
	});

	readonly motorwayPercent = computed(() => {
		if (this.consumption().motorwayDriving && this.consumption().tripKilometres) {
			return roundTo((this.consumption().motorwayDriving! * 100) / this.consumption().tripKilometres!, 0);
		}
		return undefined;
	});
	readonly ruralPercent = computed(() => {
		if (this.consumption().ruralDriving && this.consumption().tripKilometres) {
			return roundTo((this.consumption().ruralDriving! * 100) / this.consumption().tripKilometres!, 0);
		}
		return undefined;
	});
	readonly cityPercent = computed(() => {
		if (this.consumption().cityDriving && this.consumption().tripKilometres) {
			return roundTo((this.consumption().cityDriving! * 100) / this.consumption().tripKilometres!, 0);
		}
		return undefined;
	});

	readonly consumptionColour = computed(() => {
		return ConsumptionIconColour.getColour(this.severity(), this.consumption(), this.prevConsumption());
	});
	readonly odd = input.required<boolean>();
}

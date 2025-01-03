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
import { DecimalPipe, NgFor, NgIf, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconButton } from '@angular/material/button';
import { MatRipple } from '@angular/material/core';
import { MtxPopover, MtxPopoverTrigger } from '@ng-matero/extensions/popover';
import { roundTo } from 'round-to';

@Component({
    selector: 'app-consumption-card',
    templateUrl: './consumption-card.component.html',
    styleUrls: ['./consumption-card.component.scss'],
    imports: [
        MatCardModule,
        RouterLink,
        NgIf,
        AlertComponent,
        MatIconModule,
        MatDividerModule,
        NgFor,
        StopInsetComponent,
        DecimalPipe,
        DateFnsPipe,
        MatIconButton,
        MatRipple,
        MtxPopover,
        MtxPopoverTrigger,
        NgOptimizedImage,
    ]
})
export class ConsumptionCardComponent {
	consumptionInput = input.required<Consumption>({ alias: 'consumption' });
	prevConsumption = input<number | undefined>(undefined);
	sortDescending = input(true);
	severity = input<Severity[] | undefined>(undefined);
	petrolStations = input<PetrolStation[] | undefined>(undefined);
	circlePosition = input<'left' | 'right' | undefined>(undefined);

	consumption = computed(() => {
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

	motorwayPercent = computed(() => {
		if (this.consumption().motorwayDriving && this.consumption().tripKilometres) {
			return roundTo((this.consumption().motorwayDriving! * 100) / this.consumption().tripKilometres!, 0);
		}
		return undefined;
	});

	ruralPercent = computed(() => {
		if (this.consumption().ruralDriving && this.consumption().tripKilometres) {
			return roundTo((this.consumption().ruralDriving! * 100) / this.consumption().tripKilometres!, 0);
		}
		return undefined;
	});

	cityPercent = computed(() => {
		if (this.consumption().cityDriving && this.consumption().tripKilometres) {
			return roundTo((this.consumption().cityDriving! * 100) / this.consumption().tripKilometres!, 0);
		}
		return undefined;
	});

	consumptionColour = computed(() => {
		return ConsumptionIconColour.getColour(this.severity(), this.consumption(), this.prevConsumption());
	});
}

import { Component, Input, OnInit } from '@angular/core';
import { Consumption } from '../../../entities/consumption';
import { Severity } from '../../../entities/severity';
import { PetrolStation } from '../../../entities/petrol-station';
import { ConsumptionIconColour } from '../../helpers/consumption-icon-colour';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
})
export class ConsumptionCardComponent implements OnInit {
	@Input() consumption?: Consumption;
	@Input() prevConsumption?: number | undefined;
	@Input() sortDescending = true;
	@Input() severity?: Severity[];
	@Input() petrolStations?: PetrolStation[];
	protected readonly ConsumptionIconColour = ConsumptionIconColour;

	ngOnInit() {
		if (this.consumption) {
			const stops = this.consumption.stopDtos;
			stops.sort((a, b) => {
				if (this.sortDescending) {
					return Date.parse(b.date) - Date.parse(a.date);
				} else {
					return Date.parse(a.date) - Date.parse(b.date);
				}
			});
			stops.forEach((stop) => {
				if (stop.petrolStationDto) {
					const petrolStation = this.petrolStations?.find((pS) => pS.id === stop.petrolStationDto?.id);
					if (petrolStation) {
						stop.petrolStationDto!.image = petrolStation.image;
					}
				}
			});
			this.consumption.stopDtos = stops;
		}
	}
}

import { Component, Input, OnInit } from '@angular/core';
import { Consumption } from '../../../entities/consumption';
import { Severity } from '../../../entities/severity';
import { PetrolStation } from '../../../entities/petrol-station';

@Component({
	selector: 'app-consumption-card',
	templateUrl: './consumption-card.component.html',
	styleUrls: ['./consumption-card.component.scss'],
})
export class ConsumptionCardComponent implements OnInit {
	@Input() consumption?: Consumption;
	@Input() prevConsumption?: number;
	@Input() sortDescending = true;
	@Input() severity?: Severity[];
	@Input() petrolStations?: PetrolStation[];

	get consumptionColour() {
		if (this.severity && this.severity.length > 0) {
			const correctSeverity = this.severity.find((value) => {
				const newMin = value.min ?? Number.MIN_VALUE;
				const newMax = value.max ?? Number.MAX_VALUE;
				return this.consumption!.consumption! >= newMin && this.consumption!.consumption! < newMax;
			});

			if (correctSeverity) {
				return correctSeverity.hex;
			} else {
				return '#000';
			}
		} else {
			if (this.prevConsumption !== null && this.consumption?.consumption === this.prevConsumption) {
				return '#ffecb5';
			} else if (this.prevConsumption !== null && this.consumption?.consumption! > this.prevConsumption!) {
				return 'indianred';
			} else if (this.prevConsumption !== null && this.consumption?.consumption! < this.prevConsumption!) {
				return 'lightgreen';
			}
			return '#000';
		}
	}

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

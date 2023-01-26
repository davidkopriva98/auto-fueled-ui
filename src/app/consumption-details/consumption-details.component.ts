import { Component, OnInit } from '@angular/core';
import { ConsumptionRestApiService } from '../services/consumption-rest-api.service';
import { ActivatedRoute } from '@angular/router';

@Component({
	selector: 'app-consumption-details',
	templateUrl: './consumption-details.component.html',
	styleUrls: ['./consumption-details.component.scss'],
})
export class ConsumptionDetailsComponent implements OnInit {
	title = 'Podrobnosti porabe';
	private consumptionId?: number;

	constructor(private consumptionRestApi: ConsumptionRestApiService, private route: ActivatedRoute) {}

	ngOnInit(): void {
		this.consumptionId = this.route.snapshot.params['consumptionId'];
	}
}

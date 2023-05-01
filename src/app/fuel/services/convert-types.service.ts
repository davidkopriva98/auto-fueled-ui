import { Injectable } from '@angular/core';
import { Consumption } from '../../entities/consumption';
import { FormGroup } from '@angular/forms';
import { ConsumptionForm } from '../../entities/consumption-form';
import { CreateConsumption } from '../../entities/create-consumption';
import { format } from 'date-fns';

@Injectable({
	providedIn: 'root',
})
export class ConvertTypesService {
	convertConsumptionToFormGroup(consumption: Consumption, formGroup: FormGroup<ConsumptionForm>): void {
		formGroup.setValue({
			trip: consumption.tripKilometres ?? null,
			date: new Date(consumption.date),
			end: consumption.endKilometres,
			consumption: consumption.consumption === undefined ? null : consumption.consumption,
			cityDriving: consumption.cityDriving ?? null,
			description: consumption.description!,
			ecoDriving: consumption.ecoDriving!,
			motorwayDriving: consumption.motorwayDriving ?? null,
			normalDriving: consumption.normalDriving!,
			ruralDriving: consumption.ruralDriving ?? null,
			spiritedDriving: consumption.spiritedDriving!,
			start: consumption.startKilometres ?? null,
			stuckInQueues: consumption.stuckInQueues!,
			firstFuel: consumption.firstFuel,
		});
	}

	convertConsumptionToDrivingModes(consumption: Consumption, drivingModes: string[]): void {
		if (consumption.ecoDriving) {
			drivingModes.push('eco');
		}
		if (consumption.normalDriving) {
			drivingModes.push('normal');
		}
		if (consumption.stuckInQueues) {
			drivingModes.push('queue');
		}
		if (consumption.spiritedDriving) {
			drivingModes.push('spirited');
		}
	}

	convertFormGroupToConsumption(
		formGroup: FormGroup<ConsumptionForm>,
		originalConsumption: Consumption,
		username: string
	): CreateConsumption {
		let city = undefined;
		let rural = undefined;
		let motorway = undefined;

		if (formGroup.value.cityDriving) {
			city = Math.round((formGroup.value.cityDriving * 100) / formGroup.value.trip!);
		}
		if (formGroup.value.ruralDriving) {
			rural = Math.round((formGroup.value.ruralDriving * 100) / formGroup.value.trip!);
		}
		if (formGroup.value.motorwayDriving) {
			motorway = Math.round((formGroup.value.motorwayDriving * 100) / formGroup.value.trip!);
		}

		return {
			cityDriving: city,
			consumption: formGroup.controls.consumption.value ?? undefined,
			date: format(formGroup.value.date!, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx"),
			description: formGroup.value.description ?? undefined,
			ecoDriving: formGroup.value.ecoDriving,
			endKilometres: formGroup.controls.end.value ?? undefined,
			sumLitres: originalConsumption.sumLitres,
			motorwayDriving: motorway,
			normalDriving: formGroup.value.normalDriving ?? undefined,
			ruralDriving: rural,
			spiritedDriving: formGroup.value.spiritedDriving,
			startKilometres: formGroup.controls.start.value ?? undefined,
			stuckInQueues: formGroup.value.stuckInQueues,
			sumTotalPrice: originalConsumption.sumTotalPrice,
			tripKilometres: formGroup.controls.trip.value ?? undefined,
			firstFuel: formGroup.value.firstFuel,
			createdBy: originalConsumption.createdBy,
			modifiedBy: username,
			id: originalConsumption.id,
		};
	}
}

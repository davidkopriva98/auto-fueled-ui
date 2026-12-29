import { FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import * as countries from 'i18n-iso-countries';
import countryDataEn from 'i18n-iso-countries/langs/en.json';
import countryDataSl from 'i18n-iso-countries/langs/sl.json';

import { Country } from '../../entities/country';
import { PetrolStation } from '../../entities/petrol-station';
import { ReceiptOcrResponse } from '../entities/receipt-ocr-response';

countries.registerLocale(countryDataSl);
countries.registerLocale(countryDataEn);

export interface ReceiptStopFormControls {
	date: FormControl<Date> | FormControl<Date | null>;
	litres: FormControl<number | null>;
	pricePerLitre: FormControl<number | null>;
	totalPrice: FormControl<number | null>;
	location: FormControl<string | null>;
	lat: FormControl<number | null>;
	lon: FormControl<number | null>;
	petrolStation: FormControl<PetrolStation | null>;
	countryCode: FormControl<Country | null>;
}

export function readReceiptDraftFromNavigation(router: Router): ReceiptOcrResponse | undefined {
	const navState =
		router.currentNavigation()?.extras.state ?? (history.state as Record<string, unknown> | undefined);
	return navState?.['receiptDraft'] as ReceiptOcrResponse | undefined;
}

export function applyReceiptDraftToControls(
	controls: ReceiptStopFormControls,
	draft: ReceiptOcrResponse,
): { parsedDate?: Date; hasLocation: boolean } {
	let parsedDate: Date | undefined;
	if (draft.date) {
		const date = new Date(draft.date);
		if (!Number.isNaN(date.getTime())) {
			parsedDate = date;
			controls.date.setValue(date);
		}
	}

	if (draft.litres != null) {
		controls.litres.setValue(draft.litres);
	}
	if (draft.pricePerLitre != null) {
		controls.pricePerLitre.setValue(draft.pricePerLitre);
	}
	if (draft.totalPrice != null) {
		controls.totalPrice.setValue(draft.totalPrice);
	}
	if (draft.petrolStationDto) {
		controls.petrolStation.setValue(draft.petrolStationDto);
	}
	if (draft.location) {
		controls.location.setValue(draft.location);
	}
	if (draft.latitude != null) {
		controls.lat.setValue(draft.latitude);
	}
	if (draft.longitude != null) {
		controls.lon.setValue(draft.longitude);
	}
	if (draft.countryCode) {
		const code = draft.countryCode.toUpperCase();
		controls.countryCode.setValue({
			countryCode: code,
			country: countries.getName(code, 'sl') ?? code,
		});
	}

	const hasLocation = Boolean(draft.location || (draft.latitude != null && draft.longitude != null));
	return { parsedDate, hasLocation };
}

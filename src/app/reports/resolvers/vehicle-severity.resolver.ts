import { ResolveFn } from '@angular/router';
import { Severity } from '../../entities/severity';
import { inject } from '@angular/core';
import { SeverityRestApiService } from '../../severity/services/severity-rest-api.service';

export const vehicleSeverityResolver: ResolveFn<Severity[]> = (route, state) => {
	return inject(SeverityRestApiService).getSeverities(+route.paramMap.get('vehicleId')!);
};

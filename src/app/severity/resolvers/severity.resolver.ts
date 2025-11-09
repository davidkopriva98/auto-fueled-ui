import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { Severity } from '../../entities/severity';
import { SeverityRestApiService } from '../services/severity-rest-api.service';

export const severityResolver: ResolveFn<Severity[]> = (route) => {
	return inject(SeverityRestApiService).getSeverities(+route.paramMap.get('vehicleId')!);
};

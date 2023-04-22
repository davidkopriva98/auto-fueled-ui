import { Injectable } from '@angular/core';
import { Severity } from '../../entities/severity';

@Injectable({
	providedIn: 'root',
})
export class CommunicatorService {
	constructor() {}

	private _severities: Severity[] = [];

	get severities(): Severity[] {
		return this._severities;
	}

	set severities(value: Severity[]) {
		this._severities = value;
	}
}

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class AllCostsFiltersService {
	filterByType = new BehaviorSubject<number | undefined>(undefined);
	search = new BehaviorSubject<string>('');
}

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class DefaultSortService {
	defaultSort = new BehaviorSubject('DESCENDING');
}

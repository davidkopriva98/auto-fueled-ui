import { Injectable, signal } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class DefaultSortService {
	defaultSort = signal('DESCENDING');
}

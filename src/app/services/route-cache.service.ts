import { EventEmitter, Injectable } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class RouteCacheService {
	attached = new EventEmitter<string | null>();
}

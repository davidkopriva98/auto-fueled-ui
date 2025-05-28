import { EventEmitter, Injectable, signal } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class AfNavbarService {
	disableSaveButton = signal(true);
	saveButtonClicked = new EventEmitter();
}

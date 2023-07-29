import { Directive, HostBinding, HostListener, Output } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Directive({
    selector: '[appDragAndDrop]',
    standalone: true,
})
export class DragAndDropDirective {
	@HostBinding('class.is-dragover') fileOver?: boolean;
	@Output() fileDropped = new BehaviorSubject<FileList | undefined>(undefined);

	@HostListener('dragover', ['$event'])
	onDragOver(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.fileOver = true;
	}

	@HostListener('dragleave', ['$event'])
	onDragLeave(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.fileOver = false;
	}

	@HostListener('drop', ['$event'])
	onDrop(event: DragEvent): void {
		this.onDragLeave(event);
		const files = event.dataTransfer?.files;
		this.fileDropped.next(files);
	}
}

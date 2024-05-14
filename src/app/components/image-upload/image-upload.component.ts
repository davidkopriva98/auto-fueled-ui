import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { DragAndDropDirective } from '../../directives/drag-and-drop.directive';

@Component({
	selector: 'app-image-upload',
	templateUrl: './image-upload.component.html',
	styleUrls: ['./image-upload.component.scss'],
	standalone: true,
	imports: [DragAndDropDirective, NgIf, MatButtonModule],
})
export class ImageUploadComponent {
	@Input() imageFormControl?: FormControl<string | ArrayBuffer | undefined>;
	@Input() imagePreview?: string | ArrayBuffer;

	getImage(event: Event): void {
		const element = event.currentTarget as HTMLInputElement;
		this.validateImage(element.files!);
	}

	validateImage(files?: FileList): void {
		if (files) {
			const reader = new FileReader();
			reader.onload = () => {
				this.showImage(reader.result ?? undefined);
				this.imageFormControl?.setValue(this.imagePreview);
			};
			reader.readAsDataURL(files?.item(0)!);
		}
	}

	removeImage(): void {
		this.imageFormControl?.setValue(undefined);
		this.imagePreview = undefined;
	}

	private showImage(base64?: string | ArrayBuffer): void {
		this.imagePreview = base64;
	}
}

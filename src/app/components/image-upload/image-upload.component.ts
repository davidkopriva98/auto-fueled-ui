import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
	selector: 'app-image-upload',
	templateUrl: './image-upload.component.html',
	styleUrls: ['./image-upload.component.scss'],
})
export class ImageUploadComponent {
	@Input() imageFormControl?: FormControl<string | ArrayBuffer | null>;
	@Input() imagePreview: string | ArrayBuffer | null = null;

	getImage(event: Event): void {
		const element = event.currentTarget as HTMLInputElement;
		this.validateImage(element.files!);
	}

	validateImage(files?: FileList): void {
		if (files) {
			const reader = new FileReader();
			reader.onload = () => {
				this.showImage(reader.result);
				this.imageFormControl?.setValue(this.imagePreview);
			};
			reader.readAsDataURL(files?.item(0)!);
		}
	}

	removeImage(): void {
		this.imageFormControl?.setValue(null);
	}

	private showImage(base64: string | ArrayBuffer | null): void {
		this.imagePreview = base64;
	}
}

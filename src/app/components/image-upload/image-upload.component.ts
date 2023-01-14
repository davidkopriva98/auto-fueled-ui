import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
	selector: 'app-image-upload',
	templateUrl: './image-upload.component.html',
	styleUrls: ['./image-upload.component.scss'],
})
export class ImageUploadComponent {
	@Input() imageFormControl: FormControl<File | null> | undefined;
	image: File | null = null;
	imagePreview: string | ArrayBuffer | null = null;

	getImage(event: Event): void {
		const element = event.currentTarget as HTMLInputElement;
		this.validateImage(element.files!);
	}

	validateImage(files?: FileList): void {
		if (files) {
			this.image = files?.item(0)!;
			this.imageFormControl?.setValue(this.image);

			const reader = new FileReader();
			reader.onload = (e) => {
				this.imagePreview = e.target!.result;
			};
			reader.readAsDataURL(this.image as Blob);
		}
	}

	removeImage(): void {
		this.image = null;
		this.imageFormControl?.setValue(null);
	}
}

import { NgOptimizedImage } from '@angular/common';
import { Component, computed, Input, input, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { StoredFile } from 'src/app/entities/stored-file';

import { DragAndDropDirective } from '../../directives/drag-and-drop.directive';

@Component({
	selector: 'app-image-upload',
	templateUrl: './image-upload.component.html',
	styleUrls: ['./image-upload.component.scss'],
	imports: [DragAndDropDirective, MatButtonModule, NgOptimizedImage],
})
export class ImageUploadComponent {
	@Input() imageFormControl?: FormControl<string | ArrayBuffer | undefined>;
	readonly oldImage = input<StoredFile>();
	readonly removeOldImage = signal(false);
	readonly oldImgWidth = computed(() => this.oldImage()?.tags?.width);
	readonly oldImgHeight = computed(() => this.oldImage()?.tags?.height);
	readonly newImage = signal<string | ArrayBuffer | undefined>(undefined);

	getImage(event: Event): void {
		const element = event.currentTarget as HTMLInputElement;
		this.validateImage(element.files!);
	}

	validateImage(files?: FileList): void {
		if (files) {
			const file = files[0];

			if (!file.type.startsWith('image/')) {
				console.error('Only image files are allowed.');
				this.newImage.set(undefined);
				return;
			}

			const reader = new FileReader();
			reader.onload = (e) => {
				this.newImage.set(e.target?.result || undefined);

				const img = new Image();
				img.src = this.newImage() as string;
				this.imageFormControl?.setValue(img.src);
			};
			reader.readAsDataURL(file);
		}
	}

	removeImage(): void {
		this.imageFormControl?.setValue(undefined);
		this.newImage.set(undefined);
		this.removeOldImage.set(true);
	}
}

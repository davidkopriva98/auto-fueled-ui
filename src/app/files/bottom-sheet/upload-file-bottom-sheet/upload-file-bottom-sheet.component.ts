import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

import { DragAndDropDirective } from '../../../directives/drag-and-drop.directive';
import { FilesRestApiService } from '../../files-rest-api.service';

@Component({
	selector: 'app-upload-file-bottom-sheet',
	imports: [MatButton, DragAndDropDirective],
	templateUrl: './upload-file-bottom-sheet.component.html',
	styleUrl: './upload-file-bottom-sheet.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadFileBottomSheetComponent {
	selectedFile = signal<File | undefined>(undefined);
	protected bottomSheetRef = inject(MatBottomSheetRef<UploadFileBottomSheetComponent>);
	private filesApi = inject(FilesRestApiService);
	private snackbar = inject(MatSnackBar);
	private data = inject<{ id: number; type: string }>(MAT_BOTTOM_SHEET_DATA);

	oldSetFile(event: Event): void {
		const element = event.currentTarget as HTMLInputElement;
		this.setFile(element.files!);
	}

	setFile(files?: FileList): void {
		if (files) {
			this.selectedFile.set(files.item(0)!);
		}
	}

	removeFile(): void {
		this.selectedFile.set(undefined);
	}

	uploadFile(): void {
		if (this.selectedFile() !== undefined) {
			this.filesApi.uploadFile(this.selectedFile() as File, this.data.type, this.data.id).subscribe({
				next: () => {
					this.snackbar.open('Datoteka uspešno shranjena.', 'OK');
					this.bottomSheetRef.dismiss('true');
				},
				error: (err) => {
					console.error('Error while saving file', err);
					this.snackbar.open('Napaka pri shranjevanju.', 'OK');
				},
			});
		}
	}
}

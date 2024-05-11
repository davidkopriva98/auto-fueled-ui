import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { FileNamePipe } from '../../pipes/file-name.pipe';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { FilesRestApiService } from '../../files-rest-api.service';

@Component({
	selector: 'app-file-card',
	standalone: true,
	imports: [MatCard, FileNamePipe, MatIconButton, MatIcon],
	templateUrl: './file-card.component.html',
	styleUrl: './file-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	providers: [FileNamePipe],
})
export class FileCardComponent {
	fileName = input.required<string>();
	deleted = output();

	private filesApi = inject(FilesRestApiService);
	private fileNamePipe = inject(FileNamePipe);

	protected download(): void {
		this.filesApi.downloadFile(encodeURI(this.fileName())).subscribe((blob) => {
			const url = window.URL.createObjectURL(blob);
			const anchor = document.createElement('a');
			anchor.href = url;
			anchor.download = this.fileNamePipe.transform(this.fileName());
			document.body.appendChild(anchor);
			anchor.click();
			window.URL.revokeObjectURL(url);
			document.body.removeChild(anchor);
		});
	}
}

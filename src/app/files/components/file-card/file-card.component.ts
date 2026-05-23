import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatRipple } from '@angular/material/core';
import { MatIcon } from '@angular/material/icon';

import { AfCardComponent } from '../../../shared/components/af-card/af-card.component';
import { FilesRestApiService } from '../../files-rest-api.service';
import { FileNamePipe } from '../../pipes/file-name.pipe';

@Component({
	selector: 'app-file-card',
	imports: [FileNamePipe, MatIconButton, MatIcon, AfCardComponent, MatRipple],
	templateUrl: './file-card.component.html',
	styleUrl: './file-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
	providers: [FileNamePipe],
})
export class FileCardComponent {
	readonly fileName = input.required<string>();
	readonly disableDelete = input(false);
	readonly deleted = output();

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

import { Component, inject, signal } from '@angular/core';
import packageJson from 'package.json';
import { environment } from '../../../environments/environment';
import { InfoRestApiService } from '../../services/api/info-rest-api.service';

@Component({
	selector: 'app-footer',
	templateUrl: './footer.component.html',
	styleUrls: ['./footer.component.scss'],
	standalone: true,
	imports: [],
})
export class FooterComponent {
	frontVersion = packageJson.version;
	backVersion = signal('');
	production = environment.production;

	private infoApi = inject(InfoRestApiService);

	constructor() {
		this.infoApi.getInfo().subscribe((info) => this.backVersion.set(info));
	}
}

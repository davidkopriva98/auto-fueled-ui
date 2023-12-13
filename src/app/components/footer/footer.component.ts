import { Component } from '@angular/core';
import packageJson from 'package.json';
import { environment } from '../../../environments/environment';

@Component({
	selector: 'app-footer',
	templateUrl: './footer.component.html',
	styleUrls: ['./footer.component.scss'],
	standalone: true,
})
export class FooterComponent {
	version = packageJson.version;
	production = environment.production;
}

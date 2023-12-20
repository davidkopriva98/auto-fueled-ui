import { Component, inject } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AsyncPipe, NgIf } from '@angular/common';
import { DeviceSizeService } from '../../services/device-size.service';
import { redirectUrl } from '../../helpers/redirect-url';

@Component({
	selector: 'app-auth-button',
	templateUrl: './auth-button.component.html',
	styleUrls: ['./auth-button.component.scss'],
	standalone: true,
	imports: [NgIf, MatButtonModule, MatIconModule, AsyncPipe],
})
export class AuthButtonComponent {
	protected auth = inject(AuthService);
	protected deviceSize = inject(DeviceSizeService);
	protected readonly redirectUrl = redirectUrl;
}

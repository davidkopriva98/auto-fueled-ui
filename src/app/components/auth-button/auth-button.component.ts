import { Component } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NgIf, AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-auth-button',
    templateUrl: './auth-button.component.html',
    styleUrls: ['./auth-button.component.scss'],
    standalone: true,
    imports: [
        NgIf,
        MatButtonModule,
        MatIconModule,
        AsyncPipe,
    ],
})
export class AuthButtonComponent {
	redirectUrl = window.location.origin + '/#/logged-out';

	constructor(public auth: AuthService) {}
}

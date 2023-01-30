import {Component} from '@angular/core';
import {AuthService} from "@auth0/auth0-angular";

@Component({
  selector: 'app-auth-button',
  templateUrl: './auth-button.component.html',
  styleUrls: ['./auth-button.component.scss']
})
export class AuthButtonComponent {

	redirectUrl = window.location.origin + '/#/logged-out';

	constructor(public auth: AuthService) {
		console.log(this.redirectUrl)
	}


}

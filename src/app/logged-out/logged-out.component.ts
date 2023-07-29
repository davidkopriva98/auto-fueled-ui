import { Component } from '@angular/core';
import { FooterComponent } from '../components/footer/footer.component';
import { NavBarComponent } from '../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';

@Component({
	selector: 'app-logged-out',
	templateUrl: './logged-out.component.html',
	styleUrls: ['./logged-out.component.scss'],
	standalone: true,
	imports: [NavBarComponent, FooterComponent, MatBottomSheetModule],
})
export class LoggedOutComponent {}

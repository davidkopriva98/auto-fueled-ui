import { ChangeDetectionStrategy, Component, effect } from '@angular/core';
import { FooterComponent } from '../components/footer/footer.component';
import { NavBarComponent } from '../components/nav-bar/nav-bar.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { BaseComponent } from '../helpers/base-component';
import { PageMode } from '../helpers/page-mode.enum';

@Component({
	selector: 'app-logged-out',
	templateUrl: './logged-out.component.html',
	styleUrls: ['./logged-out.component.scss'],
	standalone: true,
	imports: [NavBarComponent, FooterComponent, MatBottomSheetModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoggedOutComponent extends BaseComponent {
	constructor() {
		super();

		effect(
			() => {
				this.pageProperties.set({
					title: this.title(),
					forceHide: false,
					mode: 'all-vehicles',
					vehicleId: -1,
					pageMode: PageMode.LOGGED_OUT,
				});
			},
			{ allowSignalWrites: true },
		);
	}
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { NavigationStart, Router } from '@angular/router';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { AllAppsComponent } from '../all-apps/all-apps.component';

@Component({
	selector: 'app-all-apps-bottom-sheet',
	standalone: true,
	imports: [CommonModule, AllAppsComponent],
	templateUrl: './all-apps-bottom-sheet.component.html',
	styleUrls: ['./all-apps-bottom-sheet.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllAppsBottomSheetComponent {
	protected data = inject<{ mode: string; vehicleId: number }>(MAT_BOTTOM_SHEET_DATA);

	private router = inject(Router);
	private bottomSheet = inject(MatBottomSheetRef);

	constructor() {
		this.router.events
			.pipe(
				takeUntilDestroyed(),
				filter((event) => event instanceof NavigationStart),
				filter(() => !!this.bottomSheet)
			)
			.subscribe(() => this.bottomSheet.dismiss());
	}
}

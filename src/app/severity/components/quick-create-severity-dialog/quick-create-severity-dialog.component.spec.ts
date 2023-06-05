import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuickCreateSeverityDialogComponent } from './quick-create-severity-dialog.component';

describe('ColourSeverityDialogComponent', () => {
	let component: QuickCreateSeverityDialogComponent;
	let fixture: ComponentFixture<QuickCreateSeverityDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [QuickCreateSeverityDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(QuickCreateSeverityDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

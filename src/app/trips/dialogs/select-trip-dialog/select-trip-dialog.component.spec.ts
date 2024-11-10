import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectTripDialogComponent } from './select-trip-dialog.component';

xdescribe('SelectSavedRoutesDialogComponent', () => {
	let component: SelectTripDialogComponent;
	let fixture: ComponentFixture<SelectTripDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectTripDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectTripDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectSavedRoutesDialogComponent } from './select-saved-routes-dialog.component';

xdescribe('SelectSavedRoutesDialogComponent', () => {
	let component: SelectSavedRoutesDialogComponent;
	let fixture: ComponentFixture<SelectSavedRoutesDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectSavedRoutesDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectSavedRoutesDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

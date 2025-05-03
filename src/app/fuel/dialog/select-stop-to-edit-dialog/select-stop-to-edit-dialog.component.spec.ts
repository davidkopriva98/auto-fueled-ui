import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectStopToEditDialogComponent } from './select-stop-to-edit-dialog.component';

describe('SelectStopToEditComponent', () => {
	let component: SelectStopToEditDialogComponent;
	let fixture: ComponentFixture<SelectStopToEditDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SelectStopToEditDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SelectStopToEditDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageDefaultSortBottomSheetComponent } from './manage-default-sort-bottom-sheet.component';

describe('VehicleBottomSheetComponent', () => {
	let component: ManageDefaultSortBottomSheetComponent;
	let fixture: ComponentFixture<ManageDefaultSortBottomSheetComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [ManageDefaultSortBottomSheetComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ManageDefaultSortBottomSheetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

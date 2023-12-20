import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllAppsBottomSheetComponent } from './all-apps-bottom-sheet.component';

xdescribe('AllAppsBottomSheetComponent', () => {
	let component: AllAppsBottomSheetComponent;
	let fixture: ComponentFixture<AllAppsBottomSheetComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [AllAppsBottomSheetComponent],
		});
		fixture = TestBed.createComponent(AllAppsBottomSheetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

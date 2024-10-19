import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllSavedRoutesComponent } from './all-saved-routes.component';

xdescribe('AllSavedRoutesComponent', () => {
	let component: AllSavedRoutesComponent;
	let fixture: ComponentFixture<AllSavedRoutesComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AllSavedRoutesComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AllSavedRoutesComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

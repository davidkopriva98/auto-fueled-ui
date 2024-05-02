import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllCostTypesComponent } from './all-cost-types.component';

xdescribe('AllCostTypesComponent', () => {
	let component: AllCostTypesComponent;
	let fixture: ComponentFixture<AllCostTypesComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AllCostTypesComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AllCostTypesComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

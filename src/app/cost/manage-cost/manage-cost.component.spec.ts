import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCostComponent } from './manage-cost.component';

xdescribe('ManageCostComponent', () => {
	let component: ManageCostComponent;
	let fixture: ComponentFixture<ManageCostComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ManageCostComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ManageCostComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

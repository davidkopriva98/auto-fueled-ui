import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageCostServiceItemCardComponent } from './manage-cost-service-item-card.component';

xdescribe('ManageCostServiceItemCardComponent', () => {
	let component: ManageCostServiceItemCardComponent;
	let fixture: ComponentFixture<ManageCostServiceItemCardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ManageCostServiceItemCardComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ManageCostServiceItemCardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

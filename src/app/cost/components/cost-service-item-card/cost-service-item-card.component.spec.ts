import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostServiceItemCardComponent } from './cost-service-item-card.component';

xdescribe('CostServiceItemCardComponent', () => {
	let component: CostServiceItemCardComponent;
	let fixture: ComponentFixture<CostServiceItemCardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CostServiceItemCardComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CostServiceItemCardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

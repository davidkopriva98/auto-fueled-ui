import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsumptionDetailsViewComponent } from './consumption-details-view.component';

describe('ConsumptionDetailsComponent', () => {
	let component: ConsumptionDetailsViewComponent;
	let fixture: ComponentFixture<ConsumptionDetailsViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ConsumptionDetailsViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ConsumptionDetailsViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

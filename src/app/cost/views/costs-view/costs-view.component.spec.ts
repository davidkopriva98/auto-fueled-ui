import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CostsViewComponent } from './costs-view.component';

describe('AllCostsComponent', () => {
	let component: CostsViewComponent;
	let fixture: ComponentFixture<CostsViewComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [CostsViewComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(CostsViewComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

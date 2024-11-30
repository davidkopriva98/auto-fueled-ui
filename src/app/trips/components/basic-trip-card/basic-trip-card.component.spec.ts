import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicTripCardComponent } from './basic-trip-card.component';

xdescribe('BasicTripCardComponent', () => {
	let component: BasicTripCardComponent;
	let fixture: ComponentFixture<BasicTripCardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [BasicTripCardComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(BasicTripCardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

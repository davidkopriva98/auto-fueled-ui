import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripsOverlayComponent } from './trips-overlay.component';

describe('TripsPopoverComponent', () => {
	let component: TripsOverlayComponent;
	let fixture: ComponentFixture<TripsOverlayComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [TripsOverlayComponent],
		});
		fixture = TestBed.createComponent(TripsOverlayComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

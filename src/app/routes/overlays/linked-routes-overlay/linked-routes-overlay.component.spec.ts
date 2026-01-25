import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkedRoutesOverlayComponent } from './linked-routes-overlay.component';

describe('TripsPopoverComponent', () => {
	let component: LinkedRoutesOverlayComponent;
	let fixture: ComponentFixture<LinkedRoutesOverlayComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [LinkedRoutesOverlayComponent],
		});
		fixture = TestBed.createComponent(LinkedRoutesOverlayComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

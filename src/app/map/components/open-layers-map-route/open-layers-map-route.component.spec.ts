import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenLayersMapRouteComponent } from './open-layers-map-route.component';

describe('OpenLayersMapRouteComponent', () => {
	let component: OpenLayersMapRouteComponent;
	let fixture: ComponentFixture<OpenLayersMapRouteComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [OpenLayersMapRouteComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(OpenLayersMapRouteComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

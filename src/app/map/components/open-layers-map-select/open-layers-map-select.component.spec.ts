import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenLayersMapSelectComponent } from './open-layers-map-select.component';

xdescribe('OpenLayersMapSelectComponent', () => {
	let component: OpenLayersMapSelectComponent;
	let fixture: ComponentFixture<OpenLayersMapSelectComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [OpenLayersMapSelectComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(OpenLayersMapSelectComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

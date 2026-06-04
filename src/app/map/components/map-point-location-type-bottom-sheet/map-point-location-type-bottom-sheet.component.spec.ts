import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapPointLocationTypeBottomSheetComponent } from './map-point-location-type-bottom-sheet.component';

describe.skip('MapPointLocationTypeBottomSheetComponent', () => {
	let component: MapPointLocationTypeBottomSheetComponent;
	let fixture: ComponentFixture<MapPointLocationTypeBottomSheetComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [MapPointLocationTypeBottomSheetComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(MapPointLocationTypeBottomSheetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

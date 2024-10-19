import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SavedRouteCardComponent } from './saved-route-card.component';

xdescribe('SavedRouteCardComponent', () => {
	let component: SavedRouteCardComponent;
	let fixture: ComponentFixture<SavedRouteCardComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SavedRouteCardComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(SavedRouteCardComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

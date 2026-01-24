import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutesGridComponent } from './routes-grid.component';

xdescribe('RoutesGridComponent', () => {
	let component: RoutesGridComponent;
	let fixture: ComponentFixture<RoutesGridComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [RoutesGridComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(RoutesGridComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

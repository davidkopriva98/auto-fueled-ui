import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfSkeletonSpecialGridCardsComponent } from './af-skeleton-special-grid-cards.component';

xdescribe('AfSkeletonSpecialGridCardsComponent', () => {
	let component: AfSkeletonSpecialGridCardsComponent;
	let fixture: ComponentFixture<AfSkeletonSpecialGridCardsComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AfSkeletonSpecialGridCardsComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AfSkeletonSpecialGridCardsComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

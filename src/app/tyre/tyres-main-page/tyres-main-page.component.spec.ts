import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyresMainPageComponent } from './tyres-main-page.component';

describe('TyresMainPageComponent', () => {
	let component: TyresMainPageComponent;
	let fixture: ComponentFixture<TyresMainPageComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [TyresMainPageComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(TyresMainPageComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

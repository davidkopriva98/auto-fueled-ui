import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AfSidenavComponent } from './af-sidenav.component';

describe('AfSidenavComponent', () => {
	let component: AfSidenavComponent;
	let fixture: ComponentFixture<AfSidenavComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AfSidenavComponent],
			providers: [provideRouter([])],
		}).compileComponents();

		fixture = TestBed.createComponent(AfSidenavComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

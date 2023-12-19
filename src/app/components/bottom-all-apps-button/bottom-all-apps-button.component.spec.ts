import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomAllAppsButtonComponent } from './bottom-all-apps-button.component';

xdescribe('BottomAllAppsButtonComponent', () => {
	let component: BottomAllAppsButtonComponent;
	let fixture: ComponentFixture<BottomAllAppsButtonComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [BottomAllAppsButtonComponent],
		});
		fixture = TestBed.createComponent(BottomAllAppsButtonComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

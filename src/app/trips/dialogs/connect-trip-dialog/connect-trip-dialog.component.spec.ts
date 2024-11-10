import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectTripDialogComponent } from './connect-trip-dialog.component';

xdescribe('ConnectTripDialogComponent', () => {
	let component: ConnectTripDialogComponent;
	let fixture: ComponentFixture<ConnectTripDialogComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ConnectTripDialogComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ConnectTripDialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

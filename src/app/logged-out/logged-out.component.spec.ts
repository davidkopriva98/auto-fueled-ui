import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LoggedOut} from './logged-out.component';

describe('LandingComponent', () => {
  let component: LoggedOut;
  let fixture: ComponentFixture<LoggedOut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoggedOut ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoggedOut);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

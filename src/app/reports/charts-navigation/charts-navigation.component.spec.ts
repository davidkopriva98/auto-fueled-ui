import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartsNavigationComponent } from './charts-navigation.component';

describe('ChartsNavigationComponent', () => {
  let component: ChartsNavigationComponent;
  let fixture: ComponentFixture<ChartsNavigationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ChartsNavigationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChartsNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

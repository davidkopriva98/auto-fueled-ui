import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllAppsComponent } from './all-apps.component';

describe('AllAppsComponent', () => {
  let component: AllAppsComponent;
  let fixture: ComponentFixture<AllAppsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AllAppsComponent]
    });
    fixture = TestBed.createComponent(AllAppsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

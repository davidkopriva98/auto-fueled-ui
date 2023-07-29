import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColourCardComponent } from './colour-card.component';

describe('ColourCardComponent', () => {
  let component: ColourCardComponent;
  let fixture: ComponentFixture<ColourCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [ColourCardComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(ColourCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

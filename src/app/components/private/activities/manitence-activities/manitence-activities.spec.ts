import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManitenceActivities } from './manitence-activities';

describe('ManitenceActivities', () => {
  let component: ManitenceActivities;
  let fixture: ComponentFixture<ManitenceActivities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManitenceActivities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManitenceActivities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CleanActivities } from './clean-activities';

describe('CleanActivities', () => {
  let component: CleanActivities;
  let fixture: ComponentFixture<CleanActivities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CleanActivities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CleanActivities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

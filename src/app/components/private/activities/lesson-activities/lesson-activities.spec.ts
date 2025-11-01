import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LessonActivities } from './lesson-activities';

describe('LessonActivities', () => {
  let component: LessonActivities;
  let fixture: ComponentFixture<LessonActivities>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LessonActivities]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LessonActivities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

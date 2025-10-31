import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyLesson } from './my-lesson';

describe('MyLesson', () => {
  let component: MyLesson;
  let fixture: ComponentFixture<MyLesson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MyLesson]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyLesson);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

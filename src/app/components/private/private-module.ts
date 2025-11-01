import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrivateRoutingModule } from './private-routing-module';
import { SidePanel } from './side-panel/side-panel';
import { Private } from './private';
import { MyLesson } from './my-lesson/my-lesson';
import { Activities } from './activities/activities';
import { CleanActivities } from './activities/clean-activities/clean-activities';
import { LessonActivities } from './activities/lesson-activities/lesson-activities';
import { ManitenceActivities } from './activities/manitence-activities/manitence-activities';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    Private,
    SidePanel,
    MyLesson,
    Activities,
    CleanActivities,
    LessonActivities,
    ManitenceActivities
  ],
  imports: [
    CommonModule,
    PrivateRoutingModule,
    FormsModule
  ]
})
export class PrivateModule { }

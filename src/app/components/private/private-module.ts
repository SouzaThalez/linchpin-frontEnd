import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrivateRoutingModule } from './private-routing-module';
import { SidePanel } from './side-panel/side-panel';
import { Private } from './private';
import { MyLesson } from './my-lesson/my-lesson';
import { Activities } from './activities/activities';
import { LessonActivities } from './activities/lesson-activities/lesson-activities';
import { ManitenceActivities } from './activities/manitence-activities/manitence-activities';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CleanSimulatorDialog } from './activities/clean-activities/clean-simulator-dialog/clean-simulator-dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { CleanActivities } from './activities/clean-activities/clean-activities';
import { Events } from './events/events';
import { CleanEvent } from './events/clean-event/clean-event';

@NgModule({
  declarations: [
    Private,
    SidePanel,
    MyLesson,
    Activities,
    LessonActivities,
    ManitenceActivities,
    CleanSimulatorDialog,
    CleanSimulatorDialog,
    CleanActivities,
    Events,
    CleanEvent
  ],
  imports: [
    CommonModule,
    PrivateRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule, 
  

  ]
})
export class PrivateModule { }

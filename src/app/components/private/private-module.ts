import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrivateRoutingModule } from './private-routing-module';
import { SidePanel } from './side-panel/side-panel';
import { Private } from './private';
import { MyLesson } from './my-lesson/my-lesson';
import { Activities } from './activities/activities';


@NgModule({
  declarations: [
    Private,
    SidePanel,
    MyLesson,
    Activities
  ],
  imports: [
    CommonModule,
    PrivateRoutingModule
  ]
})
export class PrivateModule { }

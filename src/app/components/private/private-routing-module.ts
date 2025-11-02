import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Private } from './private';
import { MyLesson } from './my-lesson/my-lesson';
import { Activities } from './activities/activities';
import { CleanActivities } from './activities/clean-activities/clean-activities';
import { LessonActivities } from './activities/lesson-activities/lesson-activities';
import { ManitenceActivities } from './activities/manitence-activities/manitence-activities';
import { Events } from './events/events';
import { CleanEvent } from './events/clean-event/clean-event';

const routes: Routes = [
  {
    path: '',
    component: Private,
    children:[
      {
        path:'minhas-aulas',
        component: MyLesson
      },
      {
        path:'atividades',
        component: Activities,
        children:[
          {
            path:'limpeza-simuladores',
            component:CleanActivities
          },
          {
            path:'registro-aulas',
            component:LessonActivities
          },
          {
            path:'manutencao-simuladores',
            component:ManitenceActivities
          }
        ]
      },
      {
        path: 'eventos',
        component: Events,
        children:[
          {
            path:'evento-limpeza',
            component:CleanEvent
          }
        ]
      }
    ],
  },
 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrivateRoutingModule { }

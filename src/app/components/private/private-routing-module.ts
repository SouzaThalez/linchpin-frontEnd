import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Private } from './private';
import { MyLesson } from './my-lesson/my-lesson';
import { Activities } from './activities/activities';
import { CleanActivities } from './activities/clean-activities/clean-activities';
import { LessonActivities } from './activities/lesson-activities/lesson-activities';
import { ManitenceActivities } from './activities/manitence-activities/manitence-activities';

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
    }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrivateRoutingModule { }

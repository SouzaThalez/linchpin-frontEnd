import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Private } from './private';
import { MyLesson } from './my-lesson/my-lesson';
import { Activities } from './activities/activities';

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
      component: Activities
    }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrivateRoutingModule { }

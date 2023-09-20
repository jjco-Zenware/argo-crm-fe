import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListatareasComponent } from './c-listatareas.component';

const routes: Routes = [
  {
    path:'',
    component: ListatareasComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ListatareasRoutingModule { }

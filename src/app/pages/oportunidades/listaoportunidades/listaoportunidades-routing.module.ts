import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component'

const routes: Routes = [
  {
    path:'',
    component: ListaoportunidadesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ListaoportunidadesRoutingModule { }

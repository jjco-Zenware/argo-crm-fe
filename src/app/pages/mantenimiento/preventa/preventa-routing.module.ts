import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PreventaComponent } from './c-preventa.component'

const routes: Routes = [
  {
    path:'',
    component: PreventaComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PreventaRoutingModule { }

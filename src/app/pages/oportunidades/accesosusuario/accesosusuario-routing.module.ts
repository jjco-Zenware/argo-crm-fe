import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { CAccesoUserComponent } from './c-accesosusuario/c-accesosusuario.component';

const routes: Routes = [
  {
    path:'',
    component: CAccesoUserComponent,
    resolve: {
      dataTareaDias: ResolveTareasDias
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccesoUserRoutingModule { }
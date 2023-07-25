import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CNotificacionesComponent } from './c-notificaciones/c-notificaciones.component';

const routes: Routes = [
  {
    path:'',
    component: CNotificacionesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotificacionesRoutingModule { }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path:'notificaciones',
    loadChildren: () => import('./notificaciones/notificaciones.module').then(m => m.NotificacionesModule),
    data: { breadcrumb: 'Notificaciones' }
  },
  {
    path: 'kanbanestados',
    loadChildren: () => import('./kanbanestados/kanbanestados.module').then(m => m.KanbanestadosModule),
    data: { breadcrumb: 'KanbanEstados' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfiguracionRoutingModule { }

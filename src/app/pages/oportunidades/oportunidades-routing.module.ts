import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
    data: { breadcrumb: 'Dashboard' }
  },
  {
    path: 'kanban',
    loadChildren: () => import('./kanban/kanban.module').then(m => m.KanbanAppModule),
    data: { breadcrumb: 'Oportunidades' }
  },
  {
    path: 'listaoportunidades',
    loadChildren: () => import('./listaoportunidades/listaoportunidades.module').then(m => m.ListaoportunidadesModule),
    data: { breadcrumb: 'Oportunidades' }
  },
  {
    path: 'listatareas',
    loadChildren: () => import('./listatareas/listatareas.module').then(m => m.ListatareasModule),
    data: { breadcrumb: 'Tareas' }
  },
  {
    path: 'reportgerencia',
    loadChildren: () => import('./reportgerencia/reportgerencia.module').then(m => m.ReportGerenciaModule),
    data: { breadcrumb: 'Reportes Gerencia' }
  },
  {
    path: 'agenda',
    loadChildren: () => import('./agenda/agenda.module').then(m => m.AgendaModule),
    data: { breadcrumb: 'Agenda' }
  },
  {
    path: 'accesosusuario',
    loadChildren: () => import('./accesosusuario/accesosusuario.module').then(m => m.AccesoUserModule),
    data: { breadcrumb: 'Acceso Usuario' }
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OportunidadesRoutingModule { }

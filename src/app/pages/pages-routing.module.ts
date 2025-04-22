import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CPagesComponent } from './c-pages.component';

const routes: Routes = [
  {
    path: '',
    component: CPagesComponent,
    children: [
      {
        path: 'oportunidades',
        loadChildren: () => import('./oportunidades/oportunidades.module').then(m => m.OportunidadesModule),
        data: { breadcrumb: 'Oportunidades' }
      },
      {
        path: 'configuracion',
        loadChildren: () => import('./configuracion/configuracion.module').then(m => m.ConfiguracionModule),
        data: { breadcrumb: 'Configuracion' }
      },
      {
        path: 'mantenimiento',
        loadChildren: () => import('./mantenimiento/mantenimiento.module').then(m => m.MantenimientoModule),
        data: { breadcrumb: 'Mantenimiento' }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }

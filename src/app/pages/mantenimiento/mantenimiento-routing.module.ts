import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'clientes',
    loadChildren: () => import('./clientes/clientes.module').then(m => m.ClientesModule),
    data: { breadcrumb: 'Clientes' }
  },
  {
    path: 'contactos',
    loadChildren: () => import('./contactos/contactos.module').then(m => m.ContactosModule),
    data: { breadcrumb: 'Contactos' }
  },
  {
    path: 'preventa',
    loadChildren: () => import('./preventa/preventa.module').then(m => m.PreventaModule),
    data: { breadcrumb: 'PreVenta' }
  },
  {
    path: 'metas',
    loadChildren: () => import('./meta/meta.module').then(m => m.MetaModule),
    data: { breadcrumb: 'Meta' }
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MantenimientoRoutingModule { }

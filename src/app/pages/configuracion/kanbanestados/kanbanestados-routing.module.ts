import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CKanbanestadosComponent } from './c-kanbanestados/c-kanbanestados.component';

const routes: Routes = [
  {
    path:'',
    component: CKanbanestadosComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class KanbanestadosRoutingModule { }

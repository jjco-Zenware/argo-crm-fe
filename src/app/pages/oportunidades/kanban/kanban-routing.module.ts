import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CKanbanAppComponent } from './c-kanban.component';

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', data: { breadcrumb: 'Registro Oportunidades' }, component: CKanbanAppComponent }
    ])],
    exports: [RouterModule]
})
export class KanbanAppRoutingModule { }

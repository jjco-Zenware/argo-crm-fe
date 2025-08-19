import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { CAgendaComponent } from './c-agenda/c-agenda.component';

const routes: Routes = [
  {
    path:'',
    component: CAgendaComponent,
    resolve: {
      dataTareaDias: ResolveTareasDias
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgendaRoutingModule { }

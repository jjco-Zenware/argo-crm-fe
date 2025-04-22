import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { CReportGerenciaComponent } from './c-reportgerencia/c-reportgerencia.component';

const routes: Routes = [
  {
    path:'',
    component: CReportGerenciaComponent,
    resolve: {
      dataTareaDias: ResolveTareasDias
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportGerenciaRoutingModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedprimeNgModule } from '@primeNgModule';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ReportGerenciaService } from './reportgerencia.service';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { MsalModule } from '@azure/msal-angular';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { SharedAppService } from '@sharedAppService';
import { KanbanService } from '../kanban/service/kanban.service';
import { OportunidadService } from '../listaoportunidades/service/oportunidad.service';
import { ListaKanbanService } from '../../configuracion/kanbanestados/service/listakanban.service';
import { TimelineModule } from 'primeng/timeline';
import { FileUploadModule } from 'primeng/fileupload';
import { CReportGerenciaComponent } from './c-reportgerencia/c-reportgerencia.component';
import { ReportGerenciaRoutingModule } from './reportgerencia-routing.module';


@NgModule({
  declarations: [
    CReportGerenciaComponent,
  ],
  imports: [
    CommonModule,
    SharedprimeNgModule,
    ReactiveFormsModule,
    HttpClientModule,
    KnobModule,
    FormsModule,
    MsalModule,
    SharedAppModule,
    TimelineModule,
    FileUploadModule,
    ReportGerenciaRoutingModule
  ],
  providers: [
    ReportGerenciaService,
    ResolveTareasDias,
    SharedAppService,
    KanbanService,
    OportunidadService,
    ListaKanbanService
  ]
})
export class ReportGerenciaModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { CDashboardComponent } from './c-dashboard.component';
import { SharedprimeNgModule } from '@primeNgModule';
import { CTareaComponent } from './c-tarea/c-tarea.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DashboardService } from './dashboard.service';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { MsalModule } from '@azure/msal-angular';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { CEstadisticaComponent } from './c-estadistica/c-estadistica.component';
import { CMetaComponent } from './c-meta/c-meta.component';
import { CTareaDiaComponent } from './c-tarea-dia/c-tarea-dia.component';
import { CReunionComponent } from './c-reunion/c-reunion.component';
import { CDistOportunidadComponent } from './c-dist-oportunidad/c-dist-oportunidad.component';
import { SharedAppService } from '@sharedAppService';
import { CDatoReunionComponent } from './c-dato-reunion/c-dato-reunion.component';
import { KanbanService } from '../kanban/service/kanban.service';
import { CLstOportunidadComponent } from './c-lst-oportunidad/c-lst-oportunidad.component';
import { OportunidadService } from '../listaoportunidades/service/oportunidad.service';
import { ListaKanbanService } from '../../configuracion/kanbanestados/service/listakanban.service';
import { TimelineModule } from 'primeng/timeline';
import { CCabOportunidadComponent } from './c-cab-oportunidad/c-cab-oportunidad.component';
import { ListaoportunidadesModule } from '../listaoportunidades/listaoportunidades.module';
import { FileUploadModule } from 'primeng/fileupload';
import { CKanbanSidebarOportunidadComponent } from './c-kanban-sidebar/c-kanban-sidebar.component';
import { CPorcentajeOpoComponent } from './c-porcentajeopor/c-porecentajeopo.component';


@NgModule({
  declarations: [
    CDashboardComponent,
    CTareaComponent,
    CEstadisticaComponent,
    CMetaComponent,
    CTareaDiaComponent,
    CReunionComponent,
    CDistOportunidadComponent,
    CDatoReunionComponent,
    CLstOportunidadComponent,
    CCabOportunidadComponent,
    CKanbanSidebarOportunidadComponent,
    CPorcentajeOpoComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedprimeNgModule,
    ReactiveFormsModule,
    HttpClientModule,
    KnobModule,
    FormsModule,
    MsalModule,
    SharedAppModule,
    TimelineModule,
    ListaoportunidadesModule,
    FileUploadModule
  ],
  providers: [
    DashboardService,
    ResolveTareasDias,
    SharedAppService,
    KanbanService,
    OportunidadService,
    ListaKanbanService
  ]
})
export class DashboardModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedprimeNgModule } from '@primeNgModule';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { MsalModule } from '@azure/msal-angular';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { SharedAppService } from '@sharedAppService';
import { KanbanService } from '../kanban/service/kanban.service';
import { OportunidadService } from '../listaoportunidades/service/oportunidad.service';
import { TimelineModule } from 'primeng/timeline';
import { FileUploadModule } from 'primeng/fileupload';
import { CAgendaComponent } from './c-agenda/c-agenda.component';
import { AgendaRoutingModule } from './agenda-routing.module';
import { ListatareasService } from '../listatareas/service/listatareas.service';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CModalAgendaComponent } from './modalagenda/c-modalagenda.component';
import { DialogService } from 'primeng/dynamicdialog';


@NgModule({
  declarations: [
    CAgendaComponent,
    CModalAgendaComponent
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
    AgendaRoutingModule,
    FullCalendarModule
  ],
  providers: [
    ResolveTareasDias,
    SharedAppService,
    KanbanService,
    OportunidadService,
    ListatareasService,
    DialogService
  ]
})
export class AgendaModule { }

import { ToastModule } from 'primeng/toast';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KanbanAppRoutingModule } from './kanban-routing.module';
import { CKanbanAppComponent } from './c-kanban.component';
import { CKanbanSidebarComponent } from './c-kanban-sidebar/c-kanban-sidebar.component';
import { CKanbanCardComponent } from './c-kanban-card/c-kanban-card.component';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { KanbanService } from './service/kanban.service';
import { SharedprimeNgModule } from '@primeNgModule';
import { CKanbanListComponent } from './c-kanban-list/c-kanban-list.component';
import { MemberService } from './service/member.service';
import { MessageService } from 'primeng/api';
import { OnlyNumberPipe } from '../../pipes/ruc-case-pipe';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { SharedAppService } from '@sharedAppService';
import { OportunidadService } from '../listaoportunidades/service/oportunidad.service';
import {DragDropModule} from 'primeng/dragdrop';
import { InputNumberModule } from 'primeng/inputnumber';
import { CKanbanSolicitudComponent } from './c-kanban-solicitud/c-kanban-solicitud.component';
import { ListaoportunidadesModule } from '../listaoportunidades/listaoportunidades.module';
import { ListatareasModule } from '../listatareas/listatareas.module';
import { WebSocketService } from './service/WebSocketService.service';
import { AutoFocusModule } from 'primeng/autofocus';


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        KanbanAppRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        SharedAppModule,
        DragDropModule,
        InputNumberModule,
        ListaoportunidadesModule,
        ListatareasModule,
        AutoFocusModule ,
    ],
    declarations: [
        CKanbanAppComponent,
        CKanbanListComponent,
        CKanbanSidebarComponent,
        CKanbanCardComponent,
        OnlyNumberPipe,
        CKanbanSolicitudComponent
    ],
    exports: [
        CKanbanAppComponent,
        CKanbanListComponent,
        CKanbanSidebarComponent

    ],
    providers: [KanbanService, MemberService, MessageService, SharedAppService, OportunidadService, WebSocketService]
})
export class KanbanAppModule { }

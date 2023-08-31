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


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        KanbanAppRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule

    ],
    declarations: [
        CKanbanAppComponent,
        CKanbanListComponent,
        CKanbanSidebarComponent,
        CKanbanCardComponent,
    ],
    exports: [
        CKanbanAppComponent,
        CKanbanListComponent,
        CKanbanSidebarComponent,
        CKanbanCardComponent
    ],
    providers: [KanbanService, MemberService, MessageService]
})
export class KanbanAppModule { }

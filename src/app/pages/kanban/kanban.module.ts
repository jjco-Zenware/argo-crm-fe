import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KanbanAppRoutingModule } from './kanban-routing.module';
import { CKanbanAppComponent } from './c-kanban.component';
import { CKanbanSidebarComponent } from './c-kanban-sidebar/c-kanban-sidebar.component';
import { CKanbanCardComponent } from './c-kanban-card/c-kanban-card.component';
import { FormsModule } from '@angular/forms';
import { KanbanService } from './service/kanban.service';
import { SharedprimeNgModule } from 'src/app/@primeng/sharedprimeng.module';
import { CKanbanListComponent } from './c-kanban-list/c-kanban-list.component';
import { MemberService } from './service/member.service';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        KanbanAppRoutingModule,
        SharedprimeNgModule
    ],
    declarations: [
        CKanbanAppComponent,
        CKanbanListComponent,
        CKanbanSidebarComponent,
        CKanbanCardComponent
    ],
    exports: [
        CKanbanAppComponent,
        CKanbanListComponent,
        CKanbanSidebarComponent,
        CKanbanCardComponent
    ],
    providers: [KanbanService, MemberService]
})
export class KanbanAppModule { }

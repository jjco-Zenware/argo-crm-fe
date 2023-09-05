import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { KanbanestadosRoutingModule } from './kanbanestados-routing.module';
import { CKanbanestadosComponent } from './c-kanbanestados/c-kanbanestados.component';
import { ListaKanbanService } from './service/listakanban.service';


@NgModule({
  declarations: [
    CKanbanestadosComponent
  ],
  imports: [
    CommonModule,
    KanbanestadosRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedprimeNgModule,
    HttpClientModule
  ],
  providers: [ListaKanbanService]
})
export class KanbanestadosModule { }

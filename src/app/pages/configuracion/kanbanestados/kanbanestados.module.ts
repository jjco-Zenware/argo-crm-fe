import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { KanbanestadosRoutingModule } from './kanbanestados-routing.module';
import { CKanbanestadosComponent } from './c-kanbanestados/c-kanbanestados.component';
import { ListaKanbanService } from './service/listakanban.service';
import { SharedAppModule } from 'src/app/shared/shared-App.module';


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
    HttpClientModule,
    SharedAppModule
  ],
  providers: [ListaKanbanService]
})
export class KanbanestadosModule { }

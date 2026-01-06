import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SharedAppService } from '@sharedAppService';
import { EventoRoutingModule } from './evento-routing.module';
import { TagModule } from 'primeng/tag';
import { MarketingService } from '../service/marketingServices';
import { CEventoComponent } from './c-evento/c-evento.component';
import { CEventoDetalleComponent } from './c-evento-detalle/c-evento-detalle.component';
import { CEventoListComponent } from './c-evento-list/c-evento-list.component';
import { CEventoCardComponent } from './c-evento-card/c-evento-card.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CheckboxModule } from 'primeng/checkbox';
import { CModalProveedorComponent } from './modal-proveedor/c-modalproveedor.component';
import { CModalGastosComponent } from './modal-gastos/c-modalgastos.component';
import { CModalPersonaComponent } from './modalPersona/c-modalpersona.component';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { SharedprimeNgModule } from '@primeNgModule';
import { CAdjuntosComponent } from './c-adjuntos/c-adjuntos.component';

@NgModule({
  declarations: [
    CEventoComponent,
    CEventoDetalleComponent,
    CEventoListComponent,
    CEventoCardComponent,
    CModalProveedorComponent,
    CModalGastosComponent,
    CModalPersonaComponent,
    CAdjuntosComponent
  ],
  imports: [
    CommonModule,
    SharedAppModule,
    FormsModule,
    ReactiveFormsModule,
    EventoRoutingModule,
    TagModule, 
    DragDropModule,
    CheckboxModule,
    AutoCompleteModule ,
    SharedprimeNgModule
  ],
  providers: [SharedAppService, DynamicDialogRef, DynamicDialogConfig, MarketingService, DatePipe  ]
})
export class EventoModule { }
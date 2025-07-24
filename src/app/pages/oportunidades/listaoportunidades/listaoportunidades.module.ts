import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TimelineModule } from 'primeng/timeline';


import { ListaoportunidadesRoutingModule } from './listaoportunidades-routing.module';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component';
import { OportunidadService } from './service/oportunidad.service';
import { ClistaOporComponent } from './c-lista-opor/c-lista-opor.component';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { CDetalleOportunidadComponent } from './modal-oportunidad/m-detalle-opor.component';
import { MantenimientoService } from '../../mantenimiento/service/mantenimiento.service';
import { SharedAppService } from '@sharedAppService';
import { PipesAppModule } from '../../@pipes/pipes-app.module';
import { CListadoFileComponent } from './c-listado-file/c-listado-file.component';
import { CBusinessCaseComponent } from './c-business-case/c-business-case.component';
import { CCotizacionComponent } from './c-cotizacion/c-cotizacion.component';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { CDatoCotizacionComponent } from './c-dato-cotizacion/c-dato-cotizacion.component';
import { CItemCotizacionComponent } from './c-item-cotizacion/c-item-cotizacion.component';
import { ListaKanbanService } from '../../configuracion/kanbanestados/service/listakanban.service';
import { KanbanService } from '../kanban/service/kanban.service';
import { DropdownModule } from 'primeng/dropdown';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { CDatoCotizacionViewComponent } from './c-dato-cotizacion-view/c-dato-cotizacion-view.component';
import { CModalExcTransacComponent } from './modal-exc-transac/modal-exc-transac.component';


@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ListaoportunidadesRoutingModule,
    SharedAppModule,
    SharedprimeNgModule,
    PipesAppModule,
    TimelineModule,
    DropdownModule,
    TableModule,
    TagModule
  ],
  declarations: [
    ListaoportunidadesComponent,
    ClistaOporComponent,
    CDetalleOportunidadComponent,
    CListadoFileComponent,
    CBusinessCaseComponent,
    CCotizacionComponent,
    CDatoCotizacionComponent,
    CItemCotizacionComponent,
    CDatoCotizacionViewComponent,
    CModalExcTransacComponent
  ],
  exports:[
    CCotizacionComponent,
    CDatoCotizacionComponent,
    CItemCotizacionComponent,
    CBusinessCaseComponent,
    CListadoFileComponent
  ],
  providers: [SharedAppService, OportunidadService, MantenimientoService, DynamicDialogRef,
    DynamicDialogConfig,ListaKanbanService, KanbanService]
})
export class ListaoportunidadesModule { }

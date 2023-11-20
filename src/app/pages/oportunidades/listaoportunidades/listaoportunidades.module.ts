import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ListaoportunidadesRoutingModule } from './listaoportunidades-routing.module';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component';
import { OportunidadService } from './service/oportunidad.service';
import { ClistaOporComponent } from './lista/c-lista-opor.component';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { CDetalleOportunidadComponent } from './modal-oportunidad/m-detalle-opor.component';
import { CCotizaOportunidadComponent } from './c-ct-opotunidad/c-ct-opor.component';
import { MantenimientoService } from '../../mantenimiento/service/mantenimiento.service';
import { SharedAppService } from '@sharedAppService';
import { PipesAppModule } from '../../@pipes/pipes-app.module';
import { CListadoFileComponent } from './c-listado-file/c-listado-file.component';
import { CUploadFileComponent } from './c-upload-file/c-upload-file.component';
import { CBusinessCaseComponent } from './c-business-case/c-business-case.component';
import { CCotizacionComponent } from './c-cotizacion/c-cotizacion.component';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { CDatoCotizacionComponent } from './c-dato-cotizacion/c-dato-cotizacion.component';
import { CItemCotizacionComponent } from './c-item-cotizacion/c-item-cotizacion.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ListaoportunidadesRoutingModule,
    SharedAppModule,
    SharedprimeNgModule,
    PipesAppModule
  ],
  declarations: [
    ListaoportunidadesComponent,
    ClistaOporComponent,
    CDetalleOportunidadComponent,
    CCotizaOportunidadComponent,
    CListadoFileComponent,
    CUploadFileComponent,
    CBusinessCaseComponent,
    CCotizacionComponent,
    CDatoCotizacionComponent,
    CItemCotizacionComponent
  ],
  providers: [SharedAppService, OportunidadService, MantenimientoService, DynamicDialogRef,
    DynamicDialogConfig,]
})
export class ListaoportunidadesModule { }

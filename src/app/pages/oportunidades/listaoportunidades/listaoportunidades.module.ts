import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { KnobModule } from 'primeng/knob';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';

import { ListaoportunidadesRoutingModule } from './listaoportunidades-routing.module';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component';
import { OportunidadService } from './service/oportunidad.service';
import { ClistaOporComponent} from './lista/c-lista-opor.component';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { CDetalleOportunidadComponent } from './modal-oportunidad/m-detalle-opor.component';
import { CBusinessOportunidadComponent } from './c-bc-oportunidad/c-bc-opor.component';
import { CCotizaOportunidadComponent } from './c-ct-opotunidad/c-ct-opor.component';
import { MantenimientoService } from '../../mantenimiento/service/mantenimiento.service';


@NgModule({
    imports: [
        CommonModule,
        ListaoportunidadesRoutingModule,
        SharedprimeNgModule,
        KnobModule,
        FormsModule,
        InputNumberModule,
        SharedAppModule,
        ReactiveFormsModule,

      ],
    declarations: [
        ListaoportunidadesComponent,
        ClistaOporComponent,
        CDetalleOportunidadComponent,
        CBusinessOportunidadComponent,
        CCotizaOportunidadComponent
    ],
    exports: [
        ListaoportunidadesComponent,
        ClistaOporComponent
    ],
    providers: [OportunidadService, MantenimientoService]
  })
  export class ListaoportunidadesModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';

import { ListaoportunidadesRoutingModule } from './listaoportunidades-routing.module';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component';
import { TaskService } from './service/task.service';
import { ClistaOporComponent} from './lista/c-lista-opor.component';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { CDetalleOportunidadComponent } from './detalle-oportunidad/c-detalle-opor.component';
import { CBusinessOportunidadComponent } from './bc-oportunidad/c-bc-opor.component';


@NgModule({
    imports: [
        CommonModule,
        ListaoportunidadesRoutingModule,
        SharedprimeNgModule,
        KnobModule,
        FormsModule,
        InputNumberModule,
        SharedAppModule,
      ],
    declarations: [
        ListaoportunidadesComponent,
        ClistaOporComponent,
        CDetalleOportunidadComponent,
        CBusinessOportunidadComponent
    ],
    exports: [
        ListaoportunidadesComponent,
        ClistaOporComponent
    ],
    providers: [TaskService]
  })
  export class ListaoportunidadesModule { }

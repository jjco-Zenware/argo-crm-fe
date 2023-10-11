import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';

import { ListaoportunidadesRoutingModule } from './listaoportunidades-routing.module';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component';
import { TaskService } from './service/task.service';
import { ClistaOporComponent} from './lista/c-lista-opor.component';


@NgModule({
    imports: [
        CommonModule,
        ListaoportunidadesRoutingModule,
        SharedprimeNgModule,
        KnobModule,
        FormsModule
      ],
    declarations: [
        ListaoportunidadesComponent,
        ClistaOporComponent
    ],
    exports: [
        ListaoportunidadesComponent,
        ClistaOporComponent
    ],
    providers: [TaskService]
  })
  export class ListaoportunidadesModule { }

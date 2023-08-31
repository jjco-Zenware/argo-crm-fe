import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ListaoportunidadesRoutingModule } from './listaoportunidades-routing.module';
import { ListaoportunidadesComponent } from './c-listaoportunidades.component';
import { TaskService } from './service/task.service';
import { ClistaOporComponent} from './lista/c-lista-opor.component';
import { SharedprimeNgModule } from '@primeNgModule';

@NgModule({
    imports: [
        CommonModule,
        ListaoportunidadesRoutingModule,
        SharedprimeNgModule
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

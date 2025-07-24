import { ListatareasComponent } from './c-listatareas.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ListatareasRoutingModule } from './listatareas-routing.module';
import { ListatareasService } from './service/listatareas.service';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { CTareaConfigComponent } from './tareaconfig/c-tareaconfig.component';
import { SharedAppService } from '@sharedAppService';
import { CModalComentarioComponent } from './modalComentario/c-modalcoment.component';
import { ListaoportunidadesModule } from '../listaoportunidades/listaoportunidades.module';
import { CAdjuntosComponent } from './c-adjuntos/c-adjuntos.component';
import { BadgeModule } from 'primeng/badge';
import { TagModule } from 'primeng/tag';

@NgModule({
    imports: [
        CommonModule,
        ListatareasRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
        SharedAppModule,
        ListaoportunidadesModule,
        BadgeModule ,
        TagModule
      ],
    declarations: [
        ListatareasComponent,
        CTareaConfigComponent,
        CModalComentarioComponent,
        CAdjuntosComponent
    ],
    exports: [
        ListatareasComponent,
        CTareaConfigComponent
    ],
    providers: [ListatareasService, SharedAppService]
  })
  export class ListatareasModule { }

import { ListatareasComponent } from './c-listatareas.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ListatareasRoutingModule } from './listatareas-routing.module';
import { ListatareasService } from './service/listatareas.service';

@NgModule({
    imports: [
        CommonModule,
        ListatareasRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
      ],
    declarations: [
        ListatareasComponent
    ],
    exports: [
        ListatareasComponent
    ],
    providers: [ListatareasService]
  })
  export class ListatareasModule { }

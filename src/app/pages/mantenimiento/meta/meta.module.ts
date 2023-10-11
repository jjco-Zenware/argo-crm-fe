import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MetaRoutingModule } from './meta-routing.module';
import { MetaComponent } from './c-meta.component';
import { MantenimientoService } from '../service/mantenimiento.service';

@NgModule({
    imports: [
        CommonModule,
        MetaRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
      ],
    declarations: [
        MetaComponent
    ],
    exports: [
        MetaComponent
    ],
    providers: [MantenimientoService]
  })
  export class MetaModule { }

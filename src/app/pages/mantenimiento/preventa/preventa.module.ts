import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PreventaRoutingModule } from './preventa-routing.module';
import { PreventaComponent } from './c-preventa.component';
import { MantenimientoService } from '../service/mantenimiento.service';

@NgModule({
    imports: [
        CommonModule,
        PreventaRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
      ],
    declarations: [
        PreventaComponent
    ],
    exports: [
        PreventaComponent
    ],
    providers: [MantenimientoService]
  })
  export class PreventaModule { }

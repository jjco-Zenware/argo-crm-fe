import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PreventaRoutingModule } from './preventa-routing.module';
import { PreventaComponent } from './c-preventa.component';
import { MantenimientoService } from '../service/mantenimiento.service';
import { SharedAppModule } from 'src/app/shared/shared-App.module';

@NgModule({
    imports: [
        CommonModule,
        PreventaRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
        SharedAppModule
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

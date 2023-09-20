import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ContactosRoutingModule } from './contactos-routing.module';
import { ContactosComponent } from './c-contactos.component';
import { MantenimientoService } from '../service/mantenimiento.service';

@NgModule({
    imports: [
        CommonModule,
        ContactosRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
      ],
    declarations: [
        ContactosComponent
    ],
    exports: [
        ContactosComponent
    ],
    providers: [MantenimientoService]
  })
  export class ContactosModule { }

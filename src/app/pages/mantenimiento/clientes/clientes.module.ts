import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ClienteRoutingModule } from './clientes-routing.module';
import { ClientesComponent } from './c-clientes.component';

@NgModule({
    imports: [
        CommonModule,
        ClienteRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
      ],
    declarations: [
        ClientesComponent
    ],
    exports: [
        ClientesComponent
    ],
    providers: []
  })
  export class ClientesModule { }

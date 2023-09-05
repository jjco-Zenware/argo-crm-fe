import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedprimeNgModule } from '@primeNgModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PersonasRoutingModule } from './personas-routing.module';
import { PersonasComponent } from './c-personas.component';

@NgModule({
    imports: [
        CommonModule,
        PersonasRoutingModule,
        SharedprimeNgModule,
        ReactiveFormsModule,
        FormsModule,
      ],
    declarations: [
        PersonasComponent
    ],
    exports: [
        PersonasComponent
    ],
    providers: []
  })
  export class PersonasModule { }

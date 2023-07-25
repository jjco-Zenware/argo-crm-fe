import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificacionesRoutingModule } from './notificaciones-routing.module';
import { CNotificacionesComponent } from './c-notificaciones/c-notificaciones.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedprimeNgModule } from 'src/app/@primeng/sharedprimeng.module';
import { CNotificacionDatoComponent } from './c-notificacion-dato/c-notificacion-dato.component';


@NgModule({
  declarations: [
    CNotificacionesComponent,
    CNotificacionDatoComponent
  ],
  imports: [
    CommonModule,
    NotificacionesRoutingModule,
    ReactiveFormsModule,
    FormsModule,    
    SharedprimeNgModule,
  ]
})
export class NotificacionesModule { }

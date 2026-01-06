

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedprimeNgModule } from '@primeNgModule';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { SharedAppService } from '@sharedAppService';
import { TagModule } from 'primeng/tag';
import { MarketingService } from '../service/marketingServices';
import { CModalParticipanteComponent } from './registroParticipantes/c-modalparticipante.component';
import { ParticipanteRoutingModule } from './registroParticipantes-routing.module';

@NgModule({
  declarations: [
    CModalParticipanteComponent
  ],
  imports: [
    CommonModule,
    SharedAppModule,
    SharedprimeNgModule,
    FormsModule,
    ReactiveFormsModule,
    ParticipanteRoutingModule,
    TagModule,
  ],
  providers: [SharedAppService, DynamicDialogRef, DynamicDialogConfig, MarketingService ]
})
export class ParticipanteModule { }
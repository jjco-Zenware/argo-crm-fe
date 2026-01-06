import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedAppModule } from 'src/app/shared/shared-App.module';
import { ToastModule } from 'primeng/toast';
import { SharedAppService } from '@sharedAppService';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { MarketingRoutingModule } from './marketing-routing.module';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { SharedprimeNgModule } from '@primeNgModule';


@NgModule({
  declarations: [     
       
  ],
  imports: [
    CommonModule,
    SharedAppModule,
    SharedAppModule,
    FormsModule,
    ReactiveFormsModule,
    MarketingRoutingModule,
    ToastModule,
    DragDropModule,
    SharedprimeNgModule
  ],  
  providers : [ SharedAppService, DynamicDialogRef, DynamicDialogConfig]
})
export class MarketingModule { }
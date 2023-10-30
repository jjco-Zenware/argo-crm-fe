import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogService } from 'primeng/dynamicdialog';
import { CProgressSpinnerComponent } from './c-progress-spinner/c-progress-spinner.component';


@NgModule({
  declarations: [
    CProgressSpinnerComponent
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    CProgressSpinnerComponent
  ],
  providers:[
    DialogService
  ]
})
export class SharedAppModule { }

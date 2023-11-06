import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { CDashboardComponent } from './c-dashboard.component';
import { SharedprimeNgModule } from '@primeNgModule';
//mport { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { CTareaComponent } from './c-tarea/c-tarea.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DashboardService } from './dashboard.service';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { MsalModule } from '@azure/msal-angular';
import { ResolveTareasDias } from '../resolver/tareasdia';
import { SharedAppModule } from 'src/app/shared/shared-App.module';


@NgModule({
  declarations: [
    CDashboardComponent,
    CTareaComponent,
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedprimeNgModule,
    //CanvasJSAngularChartsModule,
    ReactiveFormsModule,
    HttpClientModule,
    KnobModule,
    FormsModule,
    MsalModule,
    SharedAppModule
  ],
  providers: [
    DashboardService,
    ResolveTareasDias
  ]
})
export class DashboardModule { }

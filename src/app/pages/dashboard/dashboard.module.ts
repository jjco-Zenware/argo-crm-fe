import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { CDashboardComponent } from './c-dashboard.component';
import { SharedprimeNgModule } from 'src/app/@primeng/sharedprimeng.module';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';

@NgModule({
  declarations: [
    CDashboardComponent,
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedprimeNgModule,
    CanvasJSAngularChartsModule
  ]
})
export class DashboardModule { }

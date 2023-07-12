import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { CFunnelSyncComponent } from './c-funnel-sync/c-funnel-sync.component';
import { ChartAllModule, AccumulationChartAllModule, RangeNavigatorAllModule } from '@syncfusion/ej2-angular-charts';
import { CDashboardComponent } from './c-dashboard.component';
import { KanbanAppModule } from '../kanban/kanban.module';
import { SharedprimeNgModule } from 'src/app/@primeng/sharedprimeng.module';

@NgModule({
  declarations: [
    CDashboardComponent,
    CFunnelSyncComponent,
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedprimeNgModule,
    ChartAllModule, 
    AccumulationChartAllModule, 
    RangeNavigatorAllModule,
    KanbanAppModule
  ]
})
export class DashboardModule { }

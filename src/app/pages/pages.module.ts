import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { CPagesComponent } from './c-pages.component';
import { CoreModule } from '../@core/core.module';
import { AppConfigModule } from '../@core/config/app.config.module';
import { DialogService } from 'primeng/dynamicdialog';


@NgModule({
  declarations: [
    CPagesComponent
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    CoreModule,
    AppConfigModule
  ],
  providers: [
    DialogService
  ]
})
export class PagesModule { }

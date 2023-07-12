import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { CPagesComponent } from './c-pages.component';
import { CoreModule } from '../@core/core.module';
import { AppConfigModule } from '../@core/config/app.config.module';


@NgModule({
  declarations: [
    CPagesComponent
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    CoreModule,
    AppConfigModule
  ]
})
export class PagesModule { }

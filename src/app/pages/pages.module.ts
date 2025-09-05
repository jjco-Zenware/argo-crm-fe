import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { CPagesComponent } from './c-pages.component';
import { CoreModule } from '../@core/core.module';
import { AppConfigModule } from '../@core/config/app.config.module';
import { DialogService } from 'primeng/dynamicdialog';
/*import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { TokenInterceptor } from '../services/token-interceptor';*/
import { MessageService } from 'primeng/api';
import { AuthService } from '../auth/auth.service';
import { ToastModule } from 'primeng/toast';


@NgModule({
  declarations: [
    CPagesComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    CoreModule,
    AppConfigModule,
    ToastModule
  ],
  providers: [
    DialogService,
    /*{
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },*/
    MessageService,
    AuthService,
  ]

})
export class PagesModule { }

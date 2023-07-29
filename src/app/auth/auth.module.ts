import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { CLoginComponent } from './c-login/c-login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { SharedprimeNgModule } from '@primeNgModule';
import { AuthService } from './auth.service';


@NgModule({
  declarations: [
    CLoginComponent
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    AuthRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedprimeNgModule
  ],
  providers:[
    AuthService
  ]
})
export class AuthModule { }

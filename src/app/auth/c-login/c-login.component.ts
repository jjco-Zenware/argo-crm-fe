import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LayoutService } from 'src/app/@core/service/app.layout.service';
import { AuthService } from '../auth.service';
import { MessageService } from 'primeng/api';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { LocalStorageService } from '@localStorage';

@Component({
  selector: 'app-c-login',
  templateUrl: './c-login.component.html',
  styleUrls: ['./c-login.component.scss']
})
export class CLoginComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  frmDatos!: FormGroup;
  rememberMe: boolean = false;

  blockedDocument: boolean = false;
  mensajeSpinner: string = ""

  constructor(
    private fb: FormBuilder,
    protected router: Router,
    private layoutService: LayoutService,
    private messageService: MessageService,
    private authService: AuthService,
    private localStorage: LocalStorageService
  ) {}

  setSpinner(valor: boolean) {
    this.blockedDocument = valor;
  }


  ngOnInit(): void {
    this.createFrm();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  createFrm() {
    this.frmDatos = this.fb.group({
      loginUser: [{value:null, disabled:false}, [Validators.required]],
      claveUser: [{value:null, disabled:false}, [Validators.required]],
    });
  }

  validarLogin(): void {
    //this.router.navigate(['/pages/oportunidades/dashboard'])
    this.setSpinner(true);
    this.mensajeSpinner = 'Validando Credenciales...!';
    /*INICIO -- OPCIONAL USUARIO */
    const paramLogin = {
        loginUser : "demo",
        claveUser: "demo"
    }

    console.log(this.frmDatos.getRawValue());

    switch (this.frmDatos.getRawValue().loginUser) {
        case 'paolo':{
            constantesLocalStorage.idusuario = 3,
            constantesLocalStorage.nombreUsuario = "Paolo Gambini"
            break;
        }
        case 'roberto':{
            constantesLocalStorage.idusuario = 4,
            constantesLocalStorage.nombreUsuario = "Roberto Díaz"
            break;
        }
        case 'ruben':{
            constantesLocalStorage.idusuario = 6,
            constantesLocalStorage.nombreUsuario = "Ruben Wong"
            break;
        }
        case 'hector':{
            constantesLocalStorage.idusuario = 2,
            constantesLocalStorage.nombreUsuario = "Hector Bustamante"
            break;
        }
    }
    console.log('constantesLocalStorage.idusuario : ', constantesLocalStorage.idusuario);

    const userSessionParam = {
        nombreUsuario: constantesLocalStorage.nombreUsuario ,
        login: this.frmDatos.getRawValue().loginUser,
        token:"",
        idusuario: constantesLocalStorage.idusuario
    }
    /*FIN -- OPCIONAL USUARIO */

    const $validausuario = this.authService.validausuario(paramLogin)
    //const $validausuario = this.authService.validausuario(this.frmDatos.getRawValue())
      .subscribe({
        next: (rpta:any) => {
            console.log('validarLogin' ,rpta);
            this.setSpinner(false);

          if(rpta.estado != 1){
            this.messageService.clear();
            this.messageService.add({
              severity: 'error',
              summary: 'Acceso denegado',
              detail: rpta.mensaje
            })
            return;
          };
          this.localStorage.setearLocalStorage(userSessionParam);
          this.router.navigate(['/pages/oportunidades/dashboard'])
        },
        error:(err)=>{
          console.error('error : ',err);
          this.setSpinner(false);

          this.messageService.clear();
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: constantesApp._mensajes.msgErrorGenerico
          })
        },
        complete:() => { }
      });
    this.$listSubcription.push($validausuario)
  }

	get dark(): boolean {
		return this.layoutService.config.colorScheme !== 'light';
	}

}

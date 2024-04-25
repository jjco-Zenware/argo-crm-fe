import { Component, EventEmitter, Inject, OnDestroy, OnInit, Output } from '@angular/core';
import { Validators, FormControl } from '@angular/forms';
import { mensajesQuestion, moduloAPP, tipoAcceso } from '@constantes';
import { I_rptaDataLogin } from '@interfaces';
import { MessageService } from 'primeng/api';
import { Subject, Subscription, filter, takeUntil } from 'rxjs';
import { AuthService } from '../auth.service';
import { AuthenticationResult, InteractionStatus, PopupRequest, EventMessage, EventType } from '@azure/msal-browser';
import { LocalStorageService } from '@localStorage';
import { Router } from '@angular/router';
import { MSAL_GUARD_CONFIG, MsalGuardConfiguration, MsalService, MsalBroadcastService } from '@azure/msal-angular';

@Component({
  selector: 'app-c-auth-usuario',
  templateUrl: './c-auth-usuario.component.html',
  styleUrls: ['./c-auth-usuario.component.scss']
})
export class CAuthUsuarioComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  @Output() OB_pass = new EventEmitter<boolean>();
  @Output() OS_nombreUser = new EventEmitter<string>();
  loginUser: FormControl = new FormControl({ value: null, disabled: false }, [Validators.required]);
  isLoading: boolean = false;
  msalInstance: any;
  _homeAccountId: string = '';

  isIframe = false;
  loginDisplay = false;
  private readonly _destroying$ = new Subject<void>();

  constructor(

    @Inject(MSAL_GUARD_CONFIG) private msalGuardConfig: MsalGuardConfiguration,
    private authService: MsalService,
    private msalBroadcastService: MsalBroadcastService,

    protected router: Router,
    private messageService: MessageService,
    private serviceAuth: AuthService,
    private localStorage: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.isIframe = window !== window.parent && !window.opener; // Remove this line to use Angular Universal
    this.setLoginDisplay();

    this.authService.instance.enableAccountStorageEvents(); // Optional - This will enable ACCOUNT_ADDED and ACCOUNT_REMOVED events emitted when a user logs in or out of another tab or window
    this.msalBroadcastService.msalSubject$
      .pipe(
        filter((msg: EventMessage) => msg.eventType === EventType.ACCOUNT_ADDED || msg.eventType === EventType.ACCOUNT_REMOVED),
      )
      .subscribe((result: EventMessage) => {
        if (this.authService.instance.getAllAccounts().length === 0) {
          window.location.pathname = "/";
        } else {
          this.setLoginDisplay();
        }
      });

    this.msalBroadcastService.inProgress$
      .pipe(
        filter((status: InteractionStatus) => status === InteractionStatus.None),
        takeUntil(this._destroying$)
      )
      .subscribe(() => {
        this.setLoginDisplay();
        this.checkAndSetActiveAccount();
      })
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
    this._destroying$.next(undefined);
    this._destroying$.complete();
  }

  setLoginDisplay() {
    this.loginDisplay = this.authService.instance.getAllAccounts().length > 0;
  }

  checkAndSetActiveAccount() {
    /**
     * If no active account set but there are accounts signed in, sets first account to active account
     * To use active account set here, subscribe to inProgress$ first in your component
     * Note: Basic usage demonstrated. Your app may require more complicated account selection logic
     */
    let activeAccount = this.authService.instance.getActiveAccount();

    if (!activeAccount && this.authService.instance.getAllAccounts().length > 0) {
      let accounts = this.authService.instance.getAllAccounts();
      this.authService.instance.setActiveAccount(accounts[0]);
    }
  }

  loginPopup() {
    if (this.msalGuardConfig.authRequest) {
      this.authService.loginPopup({ ...this.msalGuardConfig.authRequest } as PopupRequest)
        .subscribe((response: AuthenticationResult) => {
          this.authService.instance.setActiveAccount(response.account);
          const { name, username } = response.account
          this.validarloginAzure(name, username);
        });
    } else {
      this.authService.loginPopup()
        .subscribe((response: AuthenticationResult) => {
          this.authService.instance.setActiveAccount(response.account);
          const { name, username } = response.account
          this.validarloginAzure(name, username);
        });
    }
  }

  validaNombreUsuario(): void {
    this.isLoading = true;

    const $validaNombreUsuario = this.serviceAuth.validaNombreUsuario({ loginUser: this.loginUser.value, moduloAPP })
      .subscribe({
        next: (rpta: I_rptaDataLogin) => {
          this.isLoading = false;
          if (rpta.estado != 1) {
            this.messageService.clear();
            this.messageService.add({
              severity: 'error',
              summary: 'Acceso denegado',
              detail: rpta.mensaje
            })
            return;
          };
          if (rpta.tipoacceso == tipoAcceso.azure) {
            //this.loginAzure();
            this.loginPopup()
          } else {
            this.OB_pass.emit(true);
            this.OS_nombreUser.emit(this.loginUser.value)
          }
        },
        error: (err) => {
          this.isLoading = false;
          this.messageService.clear();
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: mensajesQuestion.msgErrorGenerico
          })
        },
        complete: () => { }
      });
    this.$listSubcription.push($validaNombreUsuario)
  }

  validarloginAzure(nombreUser: string | undefined, emailUser: string) {
    const $validarloginAzure = this.serviceAuth.validarloginAzure({ loginUser: this.loginUser.value, nombreUser: nombreUser, emailUser: emailUser })
      .subscribe({
        next: (rpta: I_rptaDataLogin) => {
          this.isLoading = false;
          if (rpta.estado != 1) {
            this.messageService.clear();
            this.messageService.add({
              severity: 'error',
              summary: 'Acceso denegado',
              detail: rpta.mensaje
            })
            this.logout();
            return;
          };
          if (rpta.idusuario == 0) {
            this.messageService.clear();
            this.messageService.add({
              severity: 'error',
              summary: 'Usuario/Email denegado',
              detail: rpta.mensaje
            })
            this.logout();
            return;
          }
          //rpta.nombreUsuario = this.loginUser.value
          console.log('validarloginAzure', rpta);
          this.localStorage.setearLocalStorage(rpta);
          this.isLoading = false;
          this.router.navigate(['/pages/oportunidades/dashboard'])
        },
        error: (err) => {
          this.logout();
          this.isLoading = false;
          this.messageService.clear();
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: mensajesQuestion.msgErrorGenerico
          })
        },
        complete: () => { }
      });
    this.$listSubcription.push($validarloginAzure)
  }

  logout() {
    this.authService.logoutPopup({
      mainWindowRedirectUri: "/"
    });
  }
}

import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Cliente, Contacto } from '@interfaces';
import { MantenimientoService } from '../service/mantenimiento.service';
import { constantesApp, constantesLocalStorage, mensajesSpinner } from '@constantes';

@Component({
  selector: 'app-contactos',
  templateUrl: './c-contactos.component.html'
})

export class ContactosComponent {
    listaContacto: Contacto[] = [];
    position: string = 'top';

    Clientes: Cliente []=[];
    headerTitle: any;
    modalvisible: boolean = false;
    registerForm:any= FormGroup;
    submitted = false;
    data: any;
    idContacto: any;
    idCliente: any;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";


    constructor(
        public dialogService: DialogService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
         private mantenimientoService: MantenimientoService,
        private fb: FormBuilder,
    ) {
        this.listaClientes();
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    ngOnInit(): void {
        //Agregar validaciones de formulario
        this.registerForm = this.fb.group({
            nombrecontacto: ['', [Validators.required]],
            email: ['', [Validators.required, Validators.email]],
            telefono: ['', [Validators.required]],
            cargo: ['', [Validators.required]],
            });
      }

    get f() { return this.registerForm.controls; }

    getRegistro()  {
        if (this.idCliente == undefined) {
            this.messageService.add({severity: 'info', detail: "Debe seleccionar un Cliente" });
            return;
        }
        this.submitted = false;
        this.registerForm.reset();
        this.headerTitle= 'Nuevo Registro' ;
        this.modalvisible = true;
    }

    listaClientes() {
        let tiporol ="CLI";
        this.mantenimientoService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.Clientes = rpta;

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    vigenciaContacto(data:any) {
        console.log(data);

        this.confirmationService.confirm({
          key: 'confirm1',
          message: '¿Está seguro de Activar/Desactivar el contacto ' + '<b>'+ data.nombrecontacto +'</b>' + ' ?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation-triangle',
          accept: () => {
            this.setSpinner(true);
            const objeto = {
                idcontacto: data.idcontacto,
                idusuario: constantesLocalStorage.idusuario,
            }

            this.mantenimientoService.vigenciaContacto(objeto)
                .subscribe({
                next: (rpta:any) => {
                    this.setSpinner(false);
                    console.log("rpta vigenciaContacto : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.getContactos(this.idCliente);
                        this.messageService.add({severity: 'success', detail: "Operación exitosa" });
                        }
                },
                error:(err)=>{
                    this.setSpinner(false);
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => {}
                });
          },
        });
    }

    EditarContacto(data: any)  {
        this.registerForm.reset();
        console.log('EditarKanban...', data);

        this.headerTitle = 'Editar Contacto' ;
        this.idContacto = data.idcontacto;
        this.registerForm.get('nombrecontacto').setValue(data.nombrecontacto);
        this.registerForm.get('cargo').setValue(data.cargo);
        this.registerForm.get('email').setValue(data.email);
        this.registerForm.get('telefono').setValue(data.telefono);

        this.modalvisible = true;
    }

    guardar() {
        this.submitted = true;
        // deténgase aquí si el formulario no es válido
        if (this.registerForm.invalid) {
            return;
        }
        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            const objeto = {
                idcontacto: this.idContacto,
                idpersona: this.idCliente,
                nomcontacto: this.registerForm.get('nombrecontacto')?.value.toString(),
                cargo: this.registerForm.get('cargo')?.value.toString(),
                email1: this.registerForm.get('email')?.value.toString(),
                telf1: this.registerForm.get('telefono')?.value.toString(),
                imagen: "amyelsner.png",
            }

            this.mantenimientoService.updateContacto(objeto)
                .subscribe({
                next: (rpta:any) => {
                    console.log("rpta updateContacto : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.modalvisible = false;
                        this.messageService.add({severity: 'success', detail: "Operación exitosa" });
                        this.getContactos(this.idCliente);
                        }
                },
                error:(err)=>{
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => {}
                });
        }
    }

    getContactos(idcliente: any) {
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista

        this.idCliente = idcliente;
        this.mantenimientoService.ListaContactos(idcliente).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.info('next : ', rpta);
                this.listaContacto = rpta;
            },
            error: (err) => {
                this.setSpinner(false);
                console.info('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => {},
        });
    }
}

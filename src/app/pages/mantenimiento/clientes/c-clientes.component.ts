import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { FormGroup } from '@angular/forms';

import { Cliente } from '@interfaces';
import { MantenimientoService } from '../service/mantenimiento.service';
import { constantesApp, constantesLocalStorage, mensajesSpinner } from '@constantes';

@Component({
  selector: 'app-contactos',
  templateUrl: './c-clientes.component.html'
})

export class ClientesComponent {
    listaClientes: Cliente[] = [];
    position: string = 'top';

    Clientes: Cliente []=[];
    headerTitle: any;
    modalvisible: boolean = false;
    registerForm:any= FormGroup;
    submitted = false;
    data: any;
    idContacto: any;
    idCliente: any;

    cliente!: Cliente;
    selectedNacion: any = null;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";



    constructor(
        public dialogService: DialogService,
        private messageService: MessageService,
         private mantenimientoService: MantenimientoService,
         private confirmationService: ConfirmationService,
    ) {
        this.getClientes();
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    ngOnInit(): void {
      }

    NuevoCliente()  {
        this.cliente = {
            apcasada:'',
            appaterno:'',
            apmaterno:'',
            direcresumen:'',
            email:'',
            facebook:'',
            fechaact: new Date(),
            fechareg: new Date(),
            idcliente: 0,
            idpais:'1',
            idrolpersona:"CLI",
            idtipodoc  :"",
            iduseract : 1,
            iduserreg :  1,
            indestado:  "1",
            indmigrado :  false,
            indnacionalidad :  '',
            indvig :  true,
            nombres :  "",
            nomcomercial :  "",
            nrodocumento : "",
            paginaweb :  "",
            razonsocial: "",
            telefresumen :  "",
            tipoalta : "NOR",
            tipopersona :  "J",
            youtube:   '',
            idpersona: 0,
        };
        this.submitted = false;
        this.headerTitle= 'Nuevo Registro' ;

        this.modalvisible = true;
    }

    vigenciaCliente(data:any) {
        console.log('vigenciaCliente',data);

        this.confirmationService.confirm({
          key: 'confirm1',
          message: '¿Está seguro de Activar/Desactivar el Cliente ' + '<b>'+ data.razonsocial +'</b>' + ' ?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation-triangle',
          accept: () => {
            this.messageService.add({severity: 'success', detail: "Operación exitosa" });
            // this.setSpinner(true);
            // const objeto = {
            //     idcontacto: data.idcontacto,
            //     idusuario: 1,
            // }

            // this.mantenimientoService.vigenciaContacto(objeto)
            //     .subscribe({
            //     next: (rpta:any) => {
            //         this.setSpinner(false);
            //         console.log("rpta vigenciaContacto : ", rpta);
            //         if (rpta.procesoSwitch == 0){
            //             this.getClientes();
            //             this.messageService.add({severity: 'success', detail: "Operación exitosa" });
            //             }
            //     },
            //     error:(err)=>{
            //         this.setSpinner(false);
            //         console.error('error : ',err)
            //         this.messageService.clear();
            //         this.messageService.add({
            //             severity: 'error',
            //             summary: 'Error',
            //             detail: constantesApp._mensajes.msgErrorGenerico
            //         })
            //     },
            //     complete:() => {}
            //     });
          },
        });
    }

    EditarCliente(data: any)  {
        console.log('EditarCliente...', data);
        this.headerTitle = data.razonsocial;
        this.cliente = {...data};
        this.modalvisible = true;
    }

    guardar(data: any) {
        console.log(data);
        this.submitted = true;

        // deténgase aquí si el formulario no es válido
        if (this.validarDatos()) { return; }

        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            this.cliente = data;
            this.cliente.fechaact= new Date(),
            this.cliente.fechareg= new Date(),
            this.cliente.apcasada='',
            this.cliente.iduseract=1,
            this.cliente.idpersona = this.cliente.idcliente

            console.log('this.cliente', this.cliente);

            this.mantenimientoService.prcClientes(this.cliente)
                .subscribe({
                next: (rpta:any) => {
                    console.log("rpta prcClientes : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.modalvisible = false;
                        this.messageService.add({severity: 'success', detail: "Operación exitosa" });
                        this.getClientes();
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

    getClientes() {
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista

        const objeto = {
            idrolpersona: 'CLI',
            idusuario: constantesLocalStorage.idusuario
        }

        this.mantenimientoService.ListaClientes(objeto).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.info('getClientes : ', rpta);
                this.listaClientes = rpta;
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

    dropdownItemsTipPer = [
        { name: 'Jurídica', code: 'J' },
        { name: 'Natural', code: 'N' }
    ];

    dropdownItemsNac = [
        { name: 'Extranjero', code: '0' },
        { name: 'Nacional', code: '1' }
    ];

    dropdownItemsTipNro = [
        { name: 'RUC', code: 'RUC' },
        { name: 'DNI', code: 'DNI' }
    ];

    validarDatos():boolean{
        let _error = false;
        if (this.cliente.tipopersona === null || this.cliente.tipopersona === ""){ _error = true; }
        if (!_error && (this.cliente.indnacionalidad === "" || this.cliente.indnacionalidad === null)) { _error = true;}
        if (!_error && (this.cliente.idtipodoc === "" || this.cliente.idtipodoc === null)){  _error = true; }
        if (!_error && (this.cliente.nrodocumento === "" || this.cliente.nrodocumento === null)){  _error = true;}

        if (this.cliente.tipopersona === 'N') {
            if (!_error && (this.cliente.appaterno === "" || this.cliente.appaterno === null)){  _error = true; }
            if (!_error && (this.cliente.apmaterno === "" || this.cliente.apmaterno === " ")) {  _error = true;  }
            if ( !_error && (this.cliente.nombres === "" || this.cliente.nombres === " ")) { _error = true; }
        }

        if (this.cliente.tipopersona === 'J') {
            if ( !_error && (this.cliente.razonsocial === "" || this.cliente.razonsocial === " ")) {  _error = true; }
        }

        if ( !_error && (this.cliente.direcresumen === "" || this.cliente.direcresumen === " ")) {  _error = true; }
        if ( !_error && (this.cliente.telefresumen === "" || this.cliente.telefresumen === " ")) { _error = true; }
        if ( !_error && (this.cliente.email === "" || this.cliente.email === " ")) {  _error = true; }

        return _error;
    }

    cambioTipoPer(dato: any) {
        if (dato == 'J') {
            this.cliente.tipopersona == 'J';
        }else{
            this.cliente.tipopersona == 'N';
        }
    }

    cambioTipoDoc(dato: any) {
        if (dato == 'RUC') {
            //this.idtipodoc
        }else{
            //this.cliente.tipopersona == 'N';
        }
    }

    nroDoc() {
        console.log('nroDoc');
    }
}

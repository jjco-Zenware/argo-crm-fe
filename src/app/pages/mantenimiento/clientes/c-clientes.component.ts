import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { MantenimientoService } from '../service/mantenimiento.service';
import { constantesApp, constantesLocalStorage, mensajesSpinner } from '@constantes';
import { Cliente } from '@interfaces';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-contactos',
  templateUrl: './c-clientes.component.html'
})

export class ClientesComponent {

    $listSubcription: Subscription[] = [];
    listaClientes: Cliente[] = [];
    cliente!: Cliente;
    headerTitle: any;
    modalvisible: boolean = false;
    registerFormCliente: any= FormGroup;
    submitted = false;
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";
    personaNatural: boolean = false;
    idCliente: number = 0;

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

    constructor(
        public dialogService: DialogService,
        private messageService: MessageService,
         private mantenimientoService: MantenimientoService,
         private confirmationService: ConfirmationService,
         private formBuilder: FormBuilder,
    ) {
        this.getClientes();
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    ngOnInit(): void {
        this.createFormCliente();
        this.cambioTipoPer('J');
      }

    get formCliente() { return this.registerFormCliente.controls; }

    NuevoCliente()  {
        this.registerFormCliente.reset();
        this.registerFormCliente.get('tipopersona').setValue('J');
        this.idCliente = 0;
        this.cambioTipoPer('J');
        this.submitted = false;
        this.headerTitle= 'Nuevo Cliente';
        this.modalvisible = true;
    }

    createFormCliente() {
        //Agregar validaciones de formulario
        this.registerFormCliente = this.formBuilder.group({
        idrolpersona: [{ value: 'CLI', disabled: false }],
        tipopersona :  [{ value: 'J', disabled: false }],
        tipoalta : [{ value: 'NOR', disabled: false }],
        indnacionalidad: [{ value: null, disabled: false }, [Validators.required]],
        idpais: [{ value: '1', disabled: false }],
        idtipodoc: [{ value: null, disabled: false }, [Validators.required]],
        nrodocumento: [{ value: null, disabled: false }, [Validators.required]],
        appaterno: [{ value: null, disabled: false }, [Validators.required]],
        apmaterno: [{ value: null, disabled: false }, [Validators.required]],
        apcasada: [{ value: null, disabled: false }],
        nombres: [{ value: null, disabled: false }, [Validators.required]],
        razonsocial: [{ value: null, disabled: false }, [Validators.required]],
        nomcomercial: [{ value: null, disabled: false }],
        direcresumen: [{ value: null, disabled: false }, [Validators.required]],
        telefresumen: [{ value: null, disabled: false }],
        email: ['', [Validators.required, Validators.email]],
        paginaweb: [{ value: null, disabled: false }],
        facebook: [{ value: null, disabled: false }],
        youtube: [{ value: null, disabled: false }],
        indmigrado :  [{ value: false, disabled: false }],
        indestado:  [{ value: '1', disabled: false }],
        indvig :  [{ value: true, disabled: false }],
        fechareg: [{ value: new Date(), disabled: false }],
        iduserreg : [{ value: 1, disabled: false }],
        fechaact: [{ value: new Date(), disabled: false }],
        iduseract: [{ value: 1, disabled: false }],
        idpersona: [{ value: 0, disabled: false }],
        });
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
          },
        });
    }

    EditarCliente(data: any)  {
        console.log('EditarCliente...', data);
        this.idCliente = data.idcliente;
        this.headerTitle = data.razonsocial;
        this.registerFormCliente.patchValue(data);
        this.personaNatural = data.tipopersona == "N" ? true: false;
        this.modalvisible = true;
    }

    guardar() {
        this.submitted = true;
        console.log('guardar...', this.registerFormCliente.getRawValue());
        this.cliente = this.registerFormCliente.getRawValue();
        console.log('this.cliente...', this.cliente);

        this.cliente.idrolpersona = 'CLI',
        this.cliente.tipoalta = 'NOR',
        this.cliente.indestado = '1',
        this.cliente.idpais = '1',
        this.cliente.indmigrado = false,
        this.cliente.indvig = true,
        this.cliente.fechaact = new Date(),
        this.cliente.iduseract = 1,
        this.cliente.fechareg = new Date(),
        this.cliente.iduserreg = 1

        if (this.idCliente > 0) {
            this.cliente.idpersona = this.idCliente
        }else{
            this.cliente.idpersona = 0;
        }

        // deténgase aquí si el formulario no es válido
        if (this.registerFormCliente.invalid) {
            console.log('invalid...', this.registerFormCliente.invalid);
            return;
        }

        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            console.log('this.cliente', this.cliente);
            const $guardar = this.mantenimientoService.prcClientes(this.cliente)
                .subscribe({
                next: (rpta:any) => {
                    console.log("rpta prcClientes : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.modalvisible = false;
                        this.messageService.add({severity: 'success', detail: "Operación exitosa" });
                        this.getClientes();
                        }else{
                            this.messageService.add({severity: 'error', detail: "Ocurrio un Error" });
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
                this.$listSubcription.push($guardar);

        }
    }

    getClientes() {
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista

        const objeto = {
            idrolpersona: 'CLI',
            idusuario: constantesLocalStorage.idusuario
        }

        const $getClientes =  this.mantenimientoService.ListaClientes(objeto).subscribe({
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
            this.$listSubcription.push($getClientes);

    }

    cambioTipoPer(dato: any) {
       // const marcaPub:string= this.frmNvaPropuesta.get('marcaPublicitar').value;
      if (dato === 'J') {
        this.personaNatural = false;
        this.registerFormCliente.get('razonsocial')?.clearValidators();
        this.registerFormCliente.get('razonsocial')?.setValidators(Validators.required);
        this.registerFormCliente.get('razonsocial')?.updateValueAndValidity();

        this.registerFormCliente.get('nombres')?.clearValidators();
        //this.registerFormCliente.get('nombres')?.setValidators(Validators.required);
        this.registerFormCliente.get('nombres')?.updateValueAndValidity();

        this.registerFormCliente.get('appaterno')?.clearValidators();
        //this.registerFormCliente.get('appaterno')?.setValidators(Validators.required);
        this.registerFormCliente.get('appaterno')?.updateValueAndValidity();

        this.registerFormCliente.get('apmaterno')?.clearValidators();
        //this.registerFormCliente.get('apmaterno')?.setValidators(Validators.required);
        this.registerFormCliente.get('apmaterno')?.updateValueAndValidity();

      }else{
        this.personaNatural = true;

        this.registerFormCliente.get('nombres')?.clearValidators();
        this.registerFormCliente.get('nombres')?.setValidators(Validators.required);
        this.registerFormCliente.get('nombres')?.updateValueAndValidity();

        this.registerFormCliente.get('appaterno')?.clearValidators();
        this.registerFormCliente.get('appaterno')?.setValidators(Validators.required);
        this.registerFormCliente.get('appaterno')?.updateValueAndValidity();

        this.registerFormCliente.get('apmaterno')?.clearValidators();
        this.registerFormCliente.get('apmaterno')?.setValidators(Validators.required);
        this.registerFormCliente.get('apmaterno')?.updateValueAndValidity();

        this.registerFormCliente.get('razonsocial')?.clearValidators();
        //this.registerFormCliente.get('razonsocial')?.setValidators(Validators.required);
        this.registerFormCliente.get('razonsocial')?.updateValueAndValidity();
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

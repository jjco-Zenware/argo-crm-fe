import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
    mensajesQuestion,
    constantesLocalStorage,
    mensajesSpinner,
} from '@constantes';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs/internal/Subscription';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { ListatareasService } from './service/listatareas.service';
import * as FileSaver from 'file-saver';
import { SharedAppService } from '@sharedAppService';
import { CListadoFileComponent } from '../listaoportunidades/c-listado-file/c-listado-file.component';
import { DialogService } from 'primeng/dynamicdialog';
import { ActivatedRoute } from '@angular/router';
import { Users } from '@interfaces';

@Component({
    selector: 'app-listatareas',
    templateUrl: './c-listatareas.component.html',
    styleUrls: ['./c-listatareas.component.scss'],
})
export class ListatareasComponent implements OnInit, OnDestroy {
    @Input() IA_data: any;
    $listSubcription: Subscription[] = [];
    frmDatos!: FormGroup;
    listaTareas: any[] = [];
    btnBuscar: boolean = false;
    cols: any[] = [];

    blockedDocument: boolean = false;
    mensajeSpinner: string = '';
    lstProveedores: any[] = [];
    lstExportar: any[] = [];
    lstExportExcel: any[] = [];
    vistaLista: boolean = true;
    visDetalle: boolean = false;
    tituloDetalle!: string;
    dataPrc: any;
    lstOportunidad: any[] = [];
    idperfil: number = 0;
    Vendedor: Users[] = [];
    idvendedor: number = 0;
    Usuario!: Users;
    verPreventa: boolean = false;
    verComercial: boolean = false;
    promedio: number = 0;

    constructor(
        private fb: FormBuilder,
        private messageService: MessageService,
        private listatareasService: ListatareasService,
        private utilitariosService: UtilitariosService,
        private serviceSharedApp: SharedAppService,
        public dialogService: DialogService
    ) {
        this.idperfil = constantesLocalStorage.idperfil;
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
    }

    ngOnInit(): void {
        if (constantesLocalStorage.idperfil === 3) {
          this.verPreventa = true;
        }
         if (constantesLocalStorage.idperfil === 2 || constantesLocalStorage.idperfil === 4) {
          this.verComercial = true;
        }
        console.log('ngOnInit : ', this.IA_data);

        this.createFrm();
        this.listaClientes();
        this.listaVendedor();
        //this.getBuscar()
        this.cols = [
            { field: 'cliente', header: 'Cliente' },
            { field: 'idoportunidad', header: 'idOportunidad' },
            { field: 'oportunidad', header: 'Oportunidad' },
            { field: 'text', header: 'Tareas' },
            { field: 'fechaini', header: 'Fecha' },
            { field: 'fechafin', header: 'Fecha' },
        ];

        if (this.IA_data !== undefined) {
            this.dataPrc = {
                data: this.IA_data,
                paramReg: 'E',
            };
            this.tituloDetalle = 'Seguimiento de Tarea';
            this.vistaLista = false;
            this.visDetalle = true;
        }
    }

    ngOnDestroy(): void {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    createFrm() {
        this.frmDatos = this.fb.group({
            fechaini: [
                {
                    value: this.utilitariosService.obtenerFechaInicioMes(),
                    disabled: false,
                },
            ],
            fechafin: [
                {
                    value: this.utilitariosService.obtenerFechaFinMes(),
                    disabled: false,
                },
            ],
            idusuario: [
                {
                    value: constantesLocalStorage.idusuario,
                    disabled: false,
                },
            ],
            idcliente: [
                {
                    value: 0,
                    disabled: false,
                },
            ],
            idoportunidad: [
                {
                    value: 0,
                    disabled: false,
                },
            ],
        });
    }

    getBuscar() {
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista;

        let usuario = 0;
        switch (constantesLocalStorage.idperfil) {
            case 4:
                if (this.idvendedor === 0) {
                    usuario = 0;
                } else {
                    usuario = this.idvendedor;
                }
                break;
            default:
                usuario = constantesLocalStorage.idusuario;
                break;
        }
        const objeto = {
            ...this.frmDatos.getRawValue(),
            idusuario: usuario,
        };

        this.btnBuscar = true;
        const $listaTareas = this.listatareasService
            .listaTareas(objeto)
            .subscribe({
                next: (rpta: any) => {
                    this.setSpinner(false);
                    console.log('rpta listaTareas', rpta);
                    this.listaTareas = rpta;
                    this.promedio = Number((this.listaTareas.reduce((acc:any, item:any) => acc + item.progreso, 0) / this.listaTareas.length).toFixed(2));

                },
                error: (err) => {
                    this.setSpinner(false);
                    console.error('error : ', err);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico,
                    });
                },
                complete: () => {
                    this.btnBuscar = false;
                    this.setSpinner(false);
                },
            });
        this.$listSubcription.push($listaTareas);
    }

    listaClientes() {
        const objeto = {
            idrolpersona: 'CLI',
            idusuario: constantesLocalStorage.idusuario,
        };

        const $getClientes = this.listatareasService
            .ListaProveedores(objeto)
            .subscribe({
                next: (rpta: any) => {
                    this.lstProveedores = rpta;
                    const objet = {
                        idcliente: 0,
                        nomcomercial: 'TODOS',
                    };
                    this.lstProveedores.unshift(objet);
                },
                error: (err) => {
                    this.serviceSharedApp.messageToast();
                },
                complete: () => { },
            });
        this.$listSubcription.push($getClientes);
    }

    getBuscarExportar() {
        if (this.listaTareas.length === 0) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Advertencia',
                detail: 'No hay datos para exportar',
            });
            return;
        }
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjExportando;

        let usuario = 0;
        switch (constantesLocalStorage.idperfil) {
            case 4:
                if (this.idvendedor === 0) {
                    usuario = 0;
                } else {
                    usuario = this.idvendedor;
                }
                break;
            default:
                usuario = constantesLocalStorage.idusuario;
                break;
        }
        const objeto = {
            ...this.frmDatos.getRawValue(),
            idusuario: usuario,
        };

        this.btnBuscar = true;
        const $listaTareas = this.listatareasService
            .listaTareasExcel(objeto)
            .subscribe({
                next: (rpta: any) => {
                    this.setSpinner(false);
                    console.log('rpta listaTareas', rpta);
                    this.getExportarExcel(rpta);
                },
                error: (err) => {
                    this.setSpinner(false);
                    console.error('error : ', err);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico,
                    });
                },
                complete: () => {
                    this.btnBuscar = false;
                    this.setSpinner(false);
                },
            });
        this.$listSubcription.push($listaTareas);
    }

    getExportarExcel(data: any) {
        if (this.listaTareas.length === 0) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Advertencia',
                detail: 'No hay datos para exportar',
            });
            return;
        }

        this.lstExportar = [];
        this.lstExportExcel = data;
        // if (data.filteredValue !== undefined) {
        //     this.lstExportExcel = data.filteredValue;
        // } else {
        //     this.lstExportExcel = data._value;
        // }

        for (let i = 0; i < this.lstExportExcel.length; i++) {
            const objeto = {
                'N°': i + 1,
                'CLIENTE': this.lstExportExcel[i].cliente,
                'N° OPORTUNIDAD': this.lstExportExcel[i].idoportunidad,
                'OPORTUNIDAD': this.lstExportExcel[i].oportunidad,
                'TAREA': this.lstExportExcel[i].descripcion,
                'INICIO': this.lstExportExcel[i].fechaini,
                'FINAL': this.lstExportExcel[i].fechafin,
                'PROGRESO': this.lstExportExcel[i].progreso,
                'ID_TAREA': this.lstExportExcel[i].idtarea,
                'ID_TAREA_ORIGEN': this.lstExportExcel[i].idtarea_origen,
            };
            this.lstExportar.push(objeto);
        }

        import('xlsx').then((xlsx) => {
            const worksheet = xlsx.utils.json_to_sheet(this.lstExportar);
            const workbook = {
                Sheets: { data: worksheet },
                SheetNames: ['data'],
            };
            const excelBuffer: any = xlsx.write(workbook, {
                bookType: 'xlsx',
                type: 'array',
            });
            this.saveAsExcelFile(excelBuffer, 'TAREAS');
        });
    }

    saveAsExcelFile(buffer: any, fileName: string): void {
        let EXCEL_TYPE =
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
        let EXCEL_EXTENSION = '.xlsx';
        const data: Blob = new Blob([buffer], {
            type: EXCEL_TYPE,
        });
        FileSaver.saveAs(data, fileName + EXCEL_EXTENSION);
    }

    onVer(data: any) {
        // this.dataPrc = {
        //   idordencompra: data.idordencompra,
        //   paramReg:'V'
        // }
        // this.tituloDetalle = "Ver Factura N° " + data.nrofactura;
        // this.vistaLista = false;
        // this.visDetalle = true;
        // this.visQuote = false;
    }

    onVerDetalle(data: any) {
        //   this.setSpinner(true);
        // this.mensajeSpinner = 'Descargando Detalle...!';
        // const objeto = {
        //   idusuario : constantesLocalStorage.idusuario,
        //   iddocumentoprc: data.idordencompra,
        //   codtipoprc: 6,
        //   idplantilla: 0
        // }
        // const $cargarOrdenC = this.ordencompraService.prcDocumentoDet(objeto).subscribe({
        //   next: (rpta: any) => {
        //     this.setSpinner(false);
        //     const mediaType = 'application/pdf';
        //       const blob = new Blob([rpta.body], { type: mediaType });
        //       const filename = 'DET_FACT_VENTA_'+ data.nrofactura;
        //       const url = window.URL.createObjectURL(blob);
        //       const a = document.createElement('a');
        //       a.href = url;
        //       a.download = filename;
        //       document.body.appendChild(a);
        //       a.target = '_blank';
        //       a.click();
        //       window.open(url);
        //       setTimeout(() => {
        //           document.body.removeChild(a);
        //           window.URL.revokeObjectURL(url);
        //       }, 100);
        //   },
        //       error: (err) => {
        //         this.setSpinner(false);
        //       this.messageService.clear();
        //       this.messageService.add({
        //           severity: 'error',
        //           summary: 'Error',
        //           detail: mensajesQuestion.msgErrorGenerico,
        //       });
        //   },
        //       complete: () => {
        //   },
        // });
        // this.$listSubcription.push($cargarOrdenC)
    }

    onEditar(data: any) {
        this.dataPrc = {
            data: data,
            paramReg: 'E',
        };
        this.tituloDetalle = 'Seguimiento de Tarea';
        this.vistaLista = false;
        this.visDetalle = true;
    }

    getDetalle(dato: any) {
        this.vistaLista = true;
        this.visDetalle = false;
    }

    getBack() {
        this.vistaLista = true;
        this.getBuscar();
        this.visDetalle = false;
    }

    anexos(dato: any, param: string) {
        console.log('anexos : ', dato);
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: {
                idoportunidad: dato.id,
                codtipoproc: 1,
                idnroproceso: 0,
                parametro: param,
            },
            header: dato.title,
            styleClass: 'testDialog',
            closeOnEscape: false,
            closable: true,
        });
        ref.onClose.subscribe(() => {
            //this.actualizarLista();
        });
    }

    listarOportunidades() {
        if (this.frmDatos.value.idcliente > 0) {
            const objeto = {
                idcliente: this.frmDatos.value.idcliente,
            };

            const $getClientes = this.listatareasService
                .listarOportxCliente(objeto)
                .subscribe({
                    next: (rpta: any) => {
                        this.lstOportunidad = rpta;
                        const objet = {
                            id: 0,
                            titulo: 'TODOS',
                        };
                        this.lstOportunidad.unshift(objet);
                    },
                    error: (err) => {
                        this.serviceSharedApp.messageToast();
                    },
                    complete: () => { },
                });
            this.$listSubcription.push($getClientes);
        }
    }

    listaVendedor() {
        this.listatareasService.listarUsuariosxPerfil(2).subscribe({
            next: (rpta: any) => {
                //console.info('next : ', rpta);
                this.Vendedor = rpta;
                this.Vendedor.unshift(
                    (this.Usuario = {
                        idusuario: 0,
                        name: 'TODOS',
                    })
                );
            },
            error: (err) => {
                console.info('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: mensajesQuestion.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }
}

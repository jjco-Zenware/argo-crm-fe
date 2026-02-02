import { Component, OnInit, ViewChild } from '@angular/core';
import { constantesLocalStorage, globalVariable, mensajesQuestion, mensajesSpinner } from '@constantes';
import { ActivatedRoute } from '@angular/router';
import { KanbanService } from '../../kanban/service/kanban.service';
import { MessageService } from 'primeng/api';
import { ListaKanbanService } from '../../../configuracion/kanbanestados/service/listakanban.service';
import { Subscription } from 'rxjs';
import { Users } from '@interfaces';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import esLocale from '@fullcalendar/core/locales/es';
import { ListatareasService } from '../../listatareas/service/listatareas.service';
import { DialogService } from 'primeng/dynamicdialog';

@Component({
    selector: 'app-c-accesousuario',
    templateUrl: './c-accesosusuario.component.html',
    styleUrls: ['./c-accesosusuario.component.scss'],
})

export class CAccesoUserComponent implements OnInit {


    $listSubcription: Subscription[] = [];
    Vendedor: Users[] = [];
    Usuario!: Users;
    idcliente: number = 0;
    events: any;
    idvendedor: number = 0;
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";
    desde: any;
    hasta: any;
    periodo: any = new Date();
    lstTareas: any[] = [];
    verVendedor: boolean = true;
dailyTasks: any[] = [];
totusersession: number = 0;
nommes: any;



    constructor(
        private messageService: MessageService,
        private kanbanService: KanbanService,
        private utilitariosService: UtilitariosService,
        private listatareasService: ListatareasService,
        public dialogService: DialogService,
    ) {
    }

    ngOnInit(): void {
        this.desde = this.utilitariosService.obtenerFechaInicioMes();
        this.hasta = this.utilitariosService.obtenerFechaFinMes();
        this.listaVendedor();
        //this.getBuscar();
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
    }

    listaVendedor() {
        this.kanbanService.listarUsuariosxPerfil(2).subscribe({
            next: (rpta: any) => {
                //console.info('next : ', rpta);
                this.Vendedor = rpta;
                // this.Vendedor.unshift(this.Usuario = {
                //     idusuario: 0,
                //     name: "TODOS"
                // })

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
            complete: () => {
            },
        });
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    getBuscar() {
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista;

        if (constantesLocalStorage.idperfil !== 4) {
            this.verVendedor = false;
            this.idvendedor = constantesLocalStorage.idusuario;
        }

        const objeto = {
            fechaini: this.desde,
            fechafin: this.hasta,
            idusuario: this.idvendedor,
            annio: (this.periodo).getFullYear()
        }

        
                console.info('getBuscar : ', objeto);

        this.kanbanService.getUserSession(objeto).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.info('listaUserSession : ', rpta);
                this.dailyTasks = rpta;
                this.totusersession = this.dailyTasks.reduce((suma, item) => suma + item.total, 0);
                this.nommes = this.periodo.toLocaleString('es-ES', { month: 'long' });

            },
            error: (err) => {
                this.setSpinner(false);
                console.info('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: mensajesQuestion.msgErrorGenerico,
                });
            },
            complete: () => {
            },
        });
    }

    changePeriodo(dato: any) {
        console.log('changePeriodo', dato);

        this.desde = this.utilitariosService.obtenerFechaInicioMesPeriodo(dato);
        this.hasta = this.utilitariosService.obtenerFechaFinMesPeriodo(dato);
        this.getBuscar();

    }

    //  mostrarTarea(data: any) {
    //     console.log('mostrarTarea', data);
    //     let objeto = this.lstTareas.filter((item: any) => item.idtarea === data);
    //     const refMensaje = this.dialogService.open(CModalAgendaComponent, {
    //         data: objeto,
    //         header: objeto[0].descripcion,
    //         styleClass: 'testDialog',
    //         closeOnEscape: false,
    //         closable: true,
    //         width: '25%',
    //     });

    // }




}
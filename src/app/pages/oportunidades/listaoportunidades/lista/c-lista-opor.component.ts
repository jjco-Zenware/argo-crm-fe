import { Component, OnInit, Input, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import {  MenuItem, MessageService } from 'primeng/api';
import {  KanbanCard, Moneda } from '@interfaces';
import { Menu } from 'primeng/menu';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { TaskService } from '../service/task.service';
import { CDetalleOportunidadComponent } from '../detalle-oportunidad/c-detalle-opor.component';
import { DialogService } from 'primeng/dynamicdialog';
import { CBusinessOportunidadComponent } from '../bc-oportunidad/c-bc-opor.component';


interface BcItem {
    idbcitem: number;
    precantidad: number;
    preunitario: number;
    pretotal: number;
    premargen: number;
    prevtaunitario: number;
    prevtatotal: number;
    preprofit: number;

}

@Component({
    selector: 'app-task-list',
    templateUrl: './c-lista-opor.component.html',
    styleUrls: ['./c-lista-opor.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClistaOporComponent implements OnInit {

    @Input() cardList!: KanbanCard[];
    @Input() title!: string;
    @ViewChild('menu') menu!: Menu;
    oportunidad!: KanbanCard;
    headerTitle: any;
    // desOportunidad: any;
    // iniOportunidad: any;
    // finOportunidad: any;
    // nomCliente: any;
    // monto: any;
    // moneda: any;
    // oporvisible: boolean = false;
    // members: any;
    // tareas: any;
    blockedDocument: boolean = false;
    menuItems: MenuItem[] = [];
    menuItem!: MenuItem;
    acciones: any;

    modalvisible: boolean = false;
    headerTitleAccion!: string;
    btnTitleAccion!: string;
    btnIdAccion!: number;
    errorMensaje: string = "";
    descripcion: string = "";
    btnIconAccion!: string;
    btnColor!: string;
    //businessvisible: boolean = false;
    nvoItemvisible: boolean = false;
    cotizaVisible: boolean = false;

    cotizacionvisible: boolean = false;

    //selectedTeam: string = 'Hardware';
    selectedCoti: string = 'cot01';
    selectedCoti_nom: string = 'Cotización 001';
    //selectedTeamColor: string = 'bg-pink-500';
    nomProducto!: string;
    headerTitleProducto!: string;
    headerTitleItem!: string;

    nroCotizacion!: string;
    idProveedor!: string;
    preCantidad: number = 0;
    preUnitario: number = 0;
    preTotal: number = 0;
    preMargen: number = 0;
    preVtaUnitario: any = 0;
    preVtaTotal: any = 0;
    preProfit: any = 0;
    idmonedaItem!: string;

    Monedas: Moneda []=[];


    filteredCotizaItems: any = [];

    bcitems: BcItem[] = [];
    bcitem!: BcItem;

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(
        private messageService: MessageService,
        private taskService: TaskService,
        public dialogService: DialogService,
        ) {
      }

    ngOnInit(): void {
        //this.cargarMenu();
     }

    cargarMenu(data:any){
        this.menuItems = [];
        data.forEach((item:any) => {
            this.menuItems.push({
                label: item.nomtrx,
                icon: 'pi pi-cog',
                command:  () => this.onAccion(item)
            })
        });
    }

    onAccion(item:any) {
        console.log(item);
        this.descripcion = "";
        this.modalvisible = true;

        this.headerTitleAccion = item.nomtrx;
        this.btnTitleAccion = item.nomtrxbtn;
        this.btnIdAccion = item.idtrx;
        this.btnIconAccion = item.icono;
        this.btnColor = item.clasebtn;

    }

    procesarTRX(codigo:number) {
        if (this.validarDatos())
        {
            console.log("errorMensaje : ", this.errorMensaje);
            this.messageService.add({severity: 'info', summary: 'Validación...', detail: this.errorMensaje });
            return;
        }

        const objeto = {
            idtrx: codigo,
            idusuario: constantesLocalStorage.idusuario,
            descripcion: this.descripcion,
            idoportunidad: this.oportunidad.id
        }
        console.log('Accion de oportunidad',objeto);

        this.taskService.procesarTrx(objeto).subscribe({
            next: (rpta: any) => {
                console.log('prcReunion', rpta);
                if (rpta.procesoSwitch == "0") {
                    this.modalvisible = false;
                    this.messageService.add({ severity: 'success', detail: rpta.mensaje });
                    this.cargarOportunidades();
                } else {
                    this.messageService.add({ severity: 'error', detail: rpta.mensaje });
                }
            },
            error: (err) => {
                console.error('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }

    cargarOportunidades(){
        const objeto = {
            idusuario: constantesLocalStorage.idusuario
          }
        this.taskService.OportunidadesLista(objeto)
            .subscribe({
                next: (rpta:any) => {
                    this.cardList = rpta;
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
                complete:() => {
                    this.setSpinner(false);
                 }
            });
    }

    parseDate(dueDate: string) {
        //console.log(dueDate);
        const mes = dueDate.substring(3,5);
        const dia = dueDate.substring(0,2);
        const anio = dueDate.substring(6,10);

        const fecha = mes+'/'+dia+'/'+anio;
        //console.log(fecha);
        return new Date(fecha)
            .toUTCString()
            .split(' ')
            .slice(1, 4)
            .join(' ');
    }

    // onVer(event: Event, data: KanbanCard) {
    //     this.headerTitle =  data.title;
    //     this.desOportunidad = data.description;
    //     this.iniOportunidad = data.startDate;
    //     this.finOportunidad = data.dueDate;
    //     this.nomCliente = data.razonsocial;
    //     this.monto = data.monto;
    //     this.moneda = data.simbmoneda;
    //     this.members = data.assignees;
    //     this.tareas = data.taskList;
    //     this.oporvisible=true;
    // }

    toggleMenu(event: Event, data: KanbanCard) {
        if (data.acciones && data.acciones.length > 0 ){
            this.cargarMenu(data.acciones);
            console.log('toggleMenu', data);
            this.oportunidad = data;
            this.menu.toggle(event);
        }
    }

    validarDatos():boolean{
        let _error = false;
        this.errorMensaje="";

        if (this.descripcion === " " || this.descripcion === "")
        {
            this.errorMensaje="Debe Ingresar Descripción...!";
            _error = true;
        }

        return _error;
    }


    lstCotiza: any = [
        {
            id: "cot01",
            title:'Cotización 001'
        },
        {
            id: "cot02",
            title:'Cotización 002'
        },
        {
            id: "cot03",
            title:'Cotización 003'
        },
        {
            id: "cot04",
            title:'Cotización 004'
        },
        {
            id: "cot05",
            title:'Cotización 005'
        }
    ];

    lstCotizaItems = [
        {
            name: 'Theresa Webb',
            title: 'cotización',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            id: 'cot01'
        },
        {
            name: 'Olivia Johnson',
            title: 'Human Resources Manager',
            taskCount: 54,
            doneCount: 23,
            sprintCount: 29,
            onProjectsCount: 14,
            id: 'cot01'
        },
        {
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            id: 'cot01'
        },
        {
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            id: 'cot01'
        },
        {
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            id: 'cot01'
        },
        {
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            id: 'cot01'
        },
        {
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            id: 'cot01'
        },
        {
            name: 'Madison Davis',
            title: 'Graphic Designer',
            taskCount: 23,
            doneCount: 55,
            sprintCount: 31,
            onProjectsCount: 15,
            id: 'cot01'
        },
        {
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            id: 'cot02'
        },
        {
            name: 'Elizabeth Taylor',
            title: 'Customer Support Representative',
            taskCount: 12,
            doneCount: 32,
            sprintCount: 14,
            onProjectsCount: 16,
            id: 'cot02'
        },
        {
            name: 'Chloe Anderson',
            title: 'Financial Analyst',
            taskCount: 11,
            doneCount: 17,
            sprintCount: 12,
            onProjectsCount: 14,
            id: 'cot02'
        },
        {
            name: 'Sophia Lee',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            id: 'cot03'
        },
        {
            name: 'Aria Jackson',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            id: 'cot04'
        },
        {
            name: 'Aria Jackson',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            id: 'cot04'
        },
        {
            name: 'John Doe',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            id: 'cot05'
        },
    ]

    proveedores: any = [
        {
            idproveedor: 1,
            nomproveedor: 'Ingran'
        },
        {
            idproveedor: 2,
            nomproveedor: 'Adistec'
        },
        {
            idproveedor: 3,
            nomproveedor: 'Dell'
        },
        {
            tidproveedor: 4,
            nomproveedor: 'Redes y Servicos'
        }
    ];

    onVer(data: KanbanCard) {
        const ref = this.dialogService.open(CDetalleOportunidadComponent, {
            data: data,
            header: data.title,
            closeOnEscape: false,
            width:'35%'
        });
      }

    businessCase(event: Event, data: KanbanCard)  {
        const ref = this.dialogService.open(CBusinessOportunidadComponent, {
            data: data,
            header: "Business Case - " + data.title,
            closeOnEscape: false,
            width:'70%'
        });
    }

    cotizacion(event: Event, data: KanbanCard)  {
        this.listaMonedas();
        this.headerTitle = "Cotización - " + data.title;
        this.filteredCotizaItems = this.lstCotizaItems.filter(item => item.id === this.selectedCoti);
        this.cotizacionvisible = true;
    }



    cotizaFilter(team: any) {
        this.selectedCoti = team.id;
        this.selectedCoti_nom = team.title;
        this.filteredCotizaItems = this.lstCotizaItems.filter(item => item.id === team.id)
    }

    nvoCotizacion(){
        this.headerTitleProducto = "Nueva Cotización";
        //this.selectedTeamColor = "";
        this.cotizaVisible = true;
    }

    editCotizacion(team: any){
        console.log('editCotizacion...', team);
        this.headerTitleProducto = team.title + " - Editar Cotización";
        this.cotizaVisible = true;
    }

    nvoItem(){
        this.limpiarItems();
        this.headerTitleItem= "Nueva Item";
        this.nvoItemvisible = true;
    }

    editItem(team: any){
        this.limpiarItems();
        console.log('editItem...', team);
        this.headerTitleItem = team.title + " - Editar Item";
        this.nvoItemvisible = true;
    }

    limpiarItems() {
        this.preCantidad = 0;
        this.preUnitario = 0;
        this.preTotal = 0;
        this.preMargen = 0;
        this.preVtaUnitario = 0;
        this.preVtaTotal = 0;
        this.preProfit = 0;
    }

    listaMonedas() {
        this.taskService.obtenerMonedas().subscribe({
            next: (rpta: any) => {
            this.Monedas = rpta;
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

    calcularBCQ(event: any){
        if (event.value > 0) {
            this.preCantidad = event.value;
            this.preTotal = this.preCantidad * this.preUnitario;
        }
        this.calculoTotal();
    }

    calcularBCPu(event: any){
        if (event.value > 0) {
            this.preUnitario = event.value;
            this.preTotal = this.preCantidad * this.preUnitario;
        }
        this.calculoTotal();
    }

    calcularMargen(event: any){
        this.preMargen = event.value;
        this.calculoTotal();
    }

    calculoTotal(){
        this.preVtaUnitario = (this.preUnitario / (1 - (this.preMargen/100))).toFixed(2);
        this.preVtaTotal = (this.preCantidad  * this.preVtaUnitario).toFixed(2);
        this.preProfit = (this.preVtaTotal - this.preTotal).toFixed(2);
    }
}

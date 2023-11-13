import { Component, OnDestroy, OnInit } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Cotizacion, CotizacionItem, Moneda } from '@interfaces';
import { constantesApp } from '@constantes';
import { MessageService } from 'primeng/api';
import { OportunidadService } from '../service/oportunidad.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-c-ct-opor',
  templateUrl: './c-ct-opor.component.html'
})
export class CCotizaOportunidadComponent implements OnInit,OnDestroy {

    filteredTeamMembers: any = [];
    filteredCotizaItems: any = [];

    selectedCoti: string = 'cot01';
    selectedCoti_nom: string = 'Cotización 001';

    nvoItemvisible: boolean = false;
    cotizaVisible: boolean = false;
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
    descripcionItem: string = "";

    headCliente!: string;
    headDescrip!: string;
    headMoneda!: string;
    headFecha!: string;

    lstMonedas: Moneda [] = [];
    lstCotizacionItem: CotizacionItem[] = [];
    lstCotizacion: Cotizacion[] = [];
    frmDatos!: FormGroup;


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

    productos: any = [
        {
            idproducto: 1,
            nomproducto: 'Hadrware'
        },
        {
            idproducto: 2,
            nomproducto: 'Software'
        },
        {
            idproducto: 3,
            nomproducto: 'Servicios'
        },
        {
            idproducto: 4,
            nomproducto: 'Capacitación'
        },
        {
            idproducto: 5,
            nomproducto: 'Otros'
        }
    ];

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

    constructor(
        private messageService: MessageService,
        public ref: DynamicDialogRef,
        public config: DynamicDialogConfig,
        private oportunidadservice: OportunidadService,
        private fb: FormBuilder
    )
    { }

    ngOnInit(): void {
        this.createFrm();

        this.filteredCotizaItems = this.lstCotizaItems.filter(item => item.id === this.selectedCoti);
        this.cargarCabecera(this.config.data);
        this.listaMonedas();
        //console.log('this.config.data', this.config.data);
    }

    createFrm(){
        this.frmDatos = this.fb.group({
            idprod: [{ value: null, disabled: false }, [Validators.required]],
            idmarca: [{ value: null, disabled: false }, [Validators.required]],
            descripcion: [{ value: null, disabled: false }, [Validators.required]],
        })
      }

    ngOnDestroy() { }

    cotizaFilter(team: any) {
        this.selectedCoti = team.id;
        this.selectedCoti_nom = team.title;
        this.filteredCotizaItems = this.lstCotizaItems.filter(item => item.id === team.id)
    }

    nvoCotizacion(){

        this.headerTitleProducto = "Nueva Cotización";
        this.filteredCotizaItems = [];
        this.cotizaVisible = true;
    }

    editCotizacion(team: any){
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
        this.oportunidadservice.obtenerMonedas().subscribe({
            next: (rpta: any) => {
            this.lstMonedas = rpta;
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

    destroy() {
    this.ref.close();
    }

    cargarCabecera(data: any){
        this.headCliente= data.razonsocial;
        this.headDescrip=data.description;
        this.headMoneda= data.simbmoneda;
        this.headFecha= data.startDate;
    }

}

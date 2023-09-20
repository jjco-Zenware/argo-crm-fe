import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import {  MessageService } from 'primeng/api';
import {  KanbanCard } from '@interfaces';

@Component({
    selector: 'app-task-list',
    templateUrl: './c-lista-opor.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClistaOporComponent implements OnInit {

    @Input() cardList!: KanbanCard[];

    @Input() title!: string;

    clickedTask!: KanbanCard;
    headerTitle: any;
    desOportunidad: any;
    iniOportunidad: any;
    finOportunidad: any;
    nomCliente: any;
    monto: any;
    moneda: any;
    oporvisible: boolean = false;
    members: any;
    tareas: any;

    blockedDocument: boolean = false;

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(private messageService: MessageService) {     }

    ngOnInit(): void {    }

    parseDate(dueDate: string) {
        //console.log(dueDate);
        let mes = dueDate.substring(3,5);
        let dia = dueDate.substring(0,2);
        let anio = dueDate.substring(6,10);

        let fecha = mes+'/'+dia+'/'+anio;
        //console.log(fecha);
        return new Date(fecha)
            .toUTCString()
            .split(' ')
            .slice(1, 3)
            .join(' ');
    }

    //handleDelete() {   }

    onVer(event: Event, data: KanbanCard) {
        console.log('clickedTask', data);
        this.headerTitle =  data.title;
        this.desOportunidad = data.description;
        this.iniOportunidad = data.startDate;
        this.finOportunidad = data.dueDate;
        this.nomCliente = data.razonsocial;
        this.monto = data.monto;
        this.moneda = data.simbmoneda;
        this.members = data.assignees;
        this.tareas = data.taskList;
        this.oporvisible=true;
    }
}

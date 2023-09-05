import { Component, OnInit, Input, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { TaskService } from '../service/task.service';
import { Assignees, KanbanCard } from '@interfaces';

@Component({
    selector: 'app-task-list',
    templateUrl: './c-lista-opor.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClistaOporComponent implements OnInit {

    @Input() cardList!: KanbanCard[];

    @Input() title!: string;

    @ViewChild('menu') menu!: Menu;

    menuItems: MenuItem[] = [];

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

    constructor(private taskService: TaskService, private messageService: MessageService) {

     }

    ngOnInit(): void {
        this.menuItems = [
            { label: 'Ver', icon: 'pi pi-eye', command: () => this.onVer() }
        ];
    }

    // parseDate(dueDate: string) {
    //     let d = new Date(dueDate);
    //     return d.toUTCString().split(' ').slice(1, 3).join(' ');
    // }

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

    handleDelete() {
        //this.taskService.removeTask(this.clickedTask.id);
    }

    toggleMenu(event: Event, task: KanbanCard) {
        this.clickedTask = task;
        this.menu.toggle(event);
    }

    onVer() {
        // this.taskService.onTaskSelect(this.clickedTask);
        // this.taskService.showDialog('Edit Task', false);

        console.log('clickedTask',this.clickedTask);
        this.headerTitle =  this.clickedTask.title;
        this.desOportunidad = this.clickedTask.description;
        this.iniOportunidad = this.clickedTask.dueDate;
        this.finOportunidad = this.clickedTask.startDate;
        this.nomCliente = this.clickedTask.razonsocial;
        this.monto = this.clickedTask.monto;
        this.moneda = this.clickedTask.simbmoneda;
        this.members = this.clickedTask.assignees;
        this.oporvisible=true;
    }

}


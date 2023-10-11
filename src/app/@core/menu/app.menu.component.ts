import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];
    items!: MenuItem[];

    ngOnInit() {
        this.model = [
            {
                label: 'Oportunidades',
                icon: 'pi pi-home',
                items: [
                    {
                        label: 'Dashboard',
                        icon: 'pi pi-check-square',
                        routerLink: ['/pages/oportunidades/dashboard']
                    },
                    {
                        label: 'KanBan',
                        icon: 'pi pi-th-large',
                        routerLink: ['/pages/oportunidades/kanban']
                    },
                    {
                        label: 'Oportunidades',
                        icon: 'pi pi-list',
                        routerLink: ['/pages/oportunidades/listaoportunidades']
                    },
                    {
                        label: 'Tareas',
                        icon: 'pi pi-check-square',
                        routerLink: ['/pages/oportunidades/listatareas']
                    }
                ]
            },
            {
                label: 'Configuración',
                icon: 'pi pi-file',
                items: [
                    {
                        label: 'Notificaciones',
                        icon: 'pi pi-bell',
                        routerLink: ['/pages/configuracion/notificaciones']
                    },
                    {
                        label: 'Kanban Lista',
                        icon: 'pi pi-list',
                        routerLink: ['/pages/configuracion/kanbanestados']
                    }
                ]
            },
            {
                label: 'Mantenimiento',
                icon: 'pi pi-wrench',
                items: [
                    {
                        label: 'Clientes',
                        icon: 'pi pi-users',
                        routerLink: ['/pages/mantenimiento/clientes']
                    },
                    {
                        label: 'Contactos',
                        icon: 'pi pi-user',
                        routerLink: ['/pages/mantenimiento/contactos']
                    },
                    {
                        label: 'PreVenta',
                        icon: 'pi pi-file',
                        routerLink: ['/pages/mantenimiento/preventa']
                    },
                    {
                        label: 'Metas',
                        icon: 'pi pi-chart-line',
                        routerLink: ['/pages/mantenimiento/meta']
                    }
                ]
            }
        ];
    }
}

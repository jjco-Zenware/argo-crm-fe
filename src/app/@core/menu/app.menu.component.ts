import { OnInit } from '@angular/core';
import { Component } from '@angular/core';

@Component({
    selector: 'app-menu',
    templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

    model: any[] = [];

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
                    }
                ]
            },
        ];
    }
}

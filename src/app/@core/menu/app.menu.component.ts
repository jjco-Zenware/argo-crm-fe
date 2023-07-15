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
                label: 'Dashboard',
                icon: 'pi pi-home',
                routerLink: ['/pages/dashboard']
            },
            {
                label: 'KanBan',
                icon: 'pi pi-th-large',
                routerLink: ['/pages/kanban']
            }
        ];
    }
}

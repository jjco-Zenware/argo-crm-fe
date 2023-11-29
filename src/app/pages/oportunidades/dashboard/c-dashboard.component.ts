import { Component, OnInit } from '@angular/core';
import { constantesLocalStorage } from '@constantes';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-c-dashboard',
    templateUrl: './c-dashboard.component.html',
    styleUrls: ['./c-dashboard.component.scss'],
})

export class CDashboardComponent implements OnInit {
    tareasDias:any;
    nomUsuario!: string;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "Cargando...";

    constructor(private route: ActivatedRoute) {

        this.nomUsuario = constantesLocalStorage.nombreUsuario;
        this.route.data.subscribe((data) => {
            this.tareasDias = data['dataTareaDias']
            console.log('dataTareaDias', this.tareasDias);
            //this.getTareasDia(data['dataTareaDias'])
        });
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    ngOnInit(): void {  }

}

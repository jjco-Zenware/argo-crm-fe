import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MessageService, PrimeNGConfig } from 'primeng/api';
import { Subject } from 'rxjs';
import { WebSocketService } from './pages/oportunidades/kanban/service/WebSocketService.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
    loginUser: FormControl = new FormControl({ value: null, disabled: false }, [Validators.required]);
    isIframe = false;
    loginDisplay = false;
    private readonly _destroying$ = new Subject<void>();
    isLoading: boolean = false;

    constructor(
        private primengConfig: PrimeNGConfig,
        private wsService: WebSocketService,
        private messageService: MessageService
    ) { }

    ngOnInit(): void {
        this.primengConfig.ripple = true;
        this.wsService.connect();

        this.primengConfig.setTranslation({
            monthNames: [
              'Enero',
              'Febrero',
              'Marzo',
              'Abril',
              'Mayo',
              'Junio',
              'Julio',
              'Agosto',
              'Septiembre',
              'Octubre',
              'Noviembre',
              'Diciembre',
            ],
            monthNamesShort: [
              'Ene',
              'Feb',
              'Mar',
              'Abr',
              'May',
              'Jun',
              'Jul',
              'Ago',
              'Sep',
              'Oct',
              'Nov',
              'Dic',
            ],
            dayNamesMin: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa']
          });
    }

}
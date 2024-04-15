import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { PrimeNGConfig } from 'primeng/api';
import { Subject } from 'rxjs';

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
        private primengConfig: PrimeNGConfig
    ) { }

    ngOnInit(): void {
        this.primengConfig.ripple = true;
    }

}
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LayoutService } from 'src/app/@core/service/app.layout.service';

@Component({
  selector: 'app-c-login',
  templateUrl: './c-login.component.html',
  styleUrls: ['./c-login.component.scss']
})
export class CLoginComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  frmDatos!: FormGroup;
  isLoading: boolean = false;
  rememberMe: boolean = false;

  constructor(
    private fb: FormBuilder,
    protected router: Router,
    private layoutService: LayoutService
  ) {}

  ngOnInit(): void {
    this.createFrm();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  createFrm() {
    this.frmDatos = this.fb.group({
      nombreUsuario: [{value:null, disabled:false}, [Validators.required]],
      clave: [{value:null, disabled:false}, [Validators.required]],
    });
  }

  validarLogin(): void {
    this.router.navigate(['/pages/oportunidades/dashboard'])
  }

	get dark(): boolean {
		return this.layoutService.config.colorScheme !== 'light';
	}

}

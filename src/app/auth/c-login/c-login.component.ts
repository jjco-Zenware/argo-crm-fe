import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-c-login',
  templateUrl: './c-login.component.html',
  styleUrls: ['./c-login.component.scss']
})
export class CLoginComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  frmDatos!: FormGroup;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    protected router: Router,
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
    this.router.navigate(['/pages/dashboard'])
  }


}

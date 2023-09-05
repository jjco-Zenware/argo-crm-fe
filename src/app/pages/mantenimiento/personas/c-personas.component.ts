import { Component } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { Customer, Representative } from '@interfaces';

@Component({
  selector: 'app-personas',
  templateUrl: './c-personas.component.html'
})
export class PersonasComponent {
    customers1: Customer[] = [];
    representatives: Representative[] = [];
    statuses: any[] = [];
    activityValues: number[] = [0, 100];

    constructor(
      public dialogService: DialogService,
      /*private customerService: CustomerService,
      private productService: ProductService*/
    ) { }

    getRegistro(codigo: any)  {

    }

}

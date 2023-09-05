import { Component } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { Customer, Representative } from '@interfaces';

@Component({
  selector: 'app-clientes',
  templateUrl: './c-clientes.component.html'
})
export class ClientesComponent {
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

import { Component } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { Customer, Representative } from 'src/app/pages/models/interfaces/customer';
import { CNotificacionDatoComponent } from '../c-notificacion-dato/c-notificacion-dato.component';

@Component({
  selector: 'app-c-notificaciones',
  templateUrl: './c-notificaciones.component.html',
  styleUrls: ['./c-notificaciones.component.scss']
})
export class CNotificacionesComponent {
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
    const ref = this.dialogService.open(CNotificacionDatoComponent, {
      data: {  },
      header: codigo == 0 ? 'Nuevo Registro' : 'Editar Registro',
      width: '35%',
      //closable:false,
      //closeOnEscape:false
    });
    ref.onClose.subscribe((rpta: any) => { });
  }
}

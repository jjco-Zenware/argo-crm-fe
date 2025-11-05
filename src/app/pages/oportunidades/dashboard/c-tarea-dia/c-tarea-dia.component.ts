import { Component, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { constantesLocalStorage } from '@constantes';
import { DailyTask } from '@interfaces';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { SharedAppService } from '@sharedAppService';
import { UtilitariosService } from 'src/app/services/utilitarios.service';

@Component({
  selector: 'app-c-tarea-dia',
  templateUrl: './c-tarea-dia.component.html',
  styleUrls: ['./c-tarea-dia.component.scss']
})
export class CTareaDiaComponent implements OnDestroy {
  //@Input() tareasDias: any;
  $listSubcription: Subscription[] = [];
  totalTask: number = 0;
  completeTask: number = 0;
  dailyTasks: DailyTask[] = [];

  constructor(private serviceDashboard: DashboardService,
    private utilitariosService: UtilitariosService,
    private serviceSharedApp: SharedAppService) {
    
  }

  ngOnInit(): void { 
    this.listaTareasDia();
  }

//   ngOnChanges(changes: SimpleChanges): void {
//     if (changes['dataTareaDias']) {
//       this.getTareasDia(changes['dataTareaDias'].currentValue)
//     }
//   }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  listaTareasDia() {
    const objeto = {
        idusuario: constantesLocalStorage.idusuario,
        fechaini: new Date(), // this.utilitariosService.obtenerFechaInicioMes(),
        fechafin: new Date() //this.utilitariosService.obtenerFechaFinMes()
      }

    const $listaTareasDia = this.serviceDashboard.listaTareasDia(objeto).subscribe({
      next: (rpta: any) => {
        console.log('listaTareasDia...',rpta);
        this.dailyTasks = rpta;
       this.getTareasDia(this.dailyTasks);
      },
      error: (err) => {
        this.serviceSharedApp.messageToast();
      },
      complete: () => { },
    });
    this.$listSubcription.push($listaTareasDia)
  }

  getTareasDia(data: any) {
    const dTask: any[] = data
    this.totalTask = dTask.length;
    this.dailyTasks = dTask;
    this.completeTask = this.dailyTasks.filter((task) => task.estado).length
  }

  changeChecked(id: any) {
    const objeto = {
      idusuario: constantesLocalStorage.idusuario,
      idtarea: id
    }
    const $updateTareasDia = this.serviceDashboard.updateTareasDia(objeto).subscribe({
      next: (rpta: any) => {
        if (rpta.procesoSwitch == "0") {
          this.completeTask = this.dailyTasks.filter((task) => task.estado).length
        } else {
          this.serviceSharedApp.messageToast({ severity: 'error', detail: "No se puede completar la Tarea" });
        }
      },
      error: (err) => {
        this.serviceSharedApp.messageToast();
      },
      complete: () => { },
    });
    this.$listSubcription.push($updateTareasDia)
  }
}

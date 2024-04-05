import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Users } from '@interfaces';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { MessageService } from 'primeng/api';
import { KanbanService } from '../../kanban/service/kanban.service';
import { constantesLocalStorage, mensajesQuestion } from '@constantes';
import { ListaKanbanService } from 'src/app/pages/configuracion/kanbanestados/service/listakanban.service';
import { CLstOportunidadComponent } from '../c-lst-oportunidad/c-lst-oportunidad.component';
import { CDistOportunidadComponent } from '../c-dist-oportunidad/c-dist-oportunidad.component';

@Component({
  selector: 'app-c-cab-oportunidad',
  templateUrl: './c-cab-oportunidad.component.html',
  styleUrls: ['./c-cab-oportunidad.component.scss']
})
export class CCabOportunidadComponent implements OnInit, OnDestroy {
    //@ViewChild(CLstOportunidadComponent) tablaOportunidad: CLstOportunidadComponent;
    //@ViewChild(CDistOportunidadComponent) charOportunidad!: CDistOportunidadComponent;
    $listSubcription: Subscription[] = [];
    Usuarios: Users []=[];
    Usuario!: Users;
    Clientes: any;
    Proveedores: any;
    idproveedor: number = 0;
    idcliente: number = 0;
    events: any;
    idestado: number = 0;
    idpreventa: number = 0;
    idvendedor: number = 0;
    Cliente: any;
    Proveedor: any;
    event: any;

  constructor(
  private serviceDashboard: DashboardService,
  private messageService: MessageService,
  private listaKanbanService: ListaKanbanService,
  private kanbanService: KanbanService
  ) { }

  ngOnInit(): void {
    this.listaClientes();
    this.listaProveedor();
    this.listaUsuarios();
    this.getListakanban();
    this.consultarData();
  }

  listaUsuarios() {
    this.kanbanService.listarUsuarios().subscribe({
        next: (rpta: any) => {
        //console.info('next : ', rpta);
        this.Usuarios = rpta;
        this.Usuarios.unshift(this.Usuario ={
            idusuario: 0,
            name:"TODOS"
        })

        },
        error: (err) => {
        console.info('error : ', err);
        this.messageService.clear();
        this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: mensajesQuestion.msgErrorGenerico,
        });
        },
        complete: () => {
        },
    });
  }

    listaClientes() {
        let tiporol ="CLI";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            this.Clientes = rpta;
            this.Clientes.unshift(this.Cliente ={
                idcliente: 0,
                nomcomercial:"TODOS"
            })
            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    listaProveedor() {
        let tiporol ="PRO";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            this.Proveedores = rpta;
            this.Proveedores.unshift(this.Proveedor ={
                idcliente: 0,
                razonsocial:"TODOS"
            })
            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  getListakanban(){
    const $getListakanban = this.listaKanbanService.ListaKanban()
        .subscribe({
            next: (rpta:any) => {
                this.events = rpta;
                this.events.unshift(this.event ={
                    listId: 0,
                    title:"TODOS"
                })
            },
            error:(err)=>{
                console.error('error : ',err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: mensajesQuestion.msgErrorGenerico
                })
            },
            complete:() => { }
        });
        this.$listSubcription.push($getListakanban);
    }

    consultarData(): void{
        const objeto = {
            idusuario: constantesLocalStorage.idusuario,
            idvendedor: this.idvendedor,
            idpreventa: this.idpreventa,
            idtipoprod: this.idproveedor,
            idcliente: this.idcliente,
            idlista: this.idestado
        }
        console.log('consultarData', objeto);

        //this.tablaOportunidad.cargarOportunidades(objeto);
        //this.charOportunidad.getDataFunnel(objeto);

        // const $obtenerData = this.serviceDashboard.obtenerDataDasboard(objeto)
        // .subscribe({
        //   next: (rpta: any) => {
        //     console.log('consultarData', rpta);
        //   },
        //   error: (err) => {
        //     console.error('error : ', err);
        //     this.messageService.clear();
        //     this.messageService.add({
        //       severity: 'error',
        //       summary: 'Error',
        //       detail: mensajesQuestion.msgErrorGenerico,
        //     });
        //   },
        //   complete: () => { },
        // });
        // this.$listSubcription.push($obtenerData);
    }

}

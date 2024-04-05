import { Component, OnInit } from '@angular/core';
import { constantesLocalStorage, globalVariable, mensajesQuestion } from '@constantes';
import { ActivatedRoute } from '@angular/router';
import { KanbanService } from '../kanban/service/kanban.service';
import { MessageService } from 'primeng/api';
import { ListaKanbanService } from '../../configuracion/kanbanestados/service/listakanban.service';
import { Subscription } from 'rxjs';
import { Users } from '@interfaces';

@Component({
    selector: 'app-c-dashboard',
    templateUrl: './c-dashboard.component.html',
    styleUrls: ['./c-dashboard.component.scss'],
})

export class CDashboardComponent implements OnInit {


    //tareasDias:any;
    nomUsuario!: string;
    nomPerfil!: string;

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
dataCT: any;


    constructor(private route: ActivatedRoute,
        private messageService: MessageService,
        private listaKanbanService: ListaKanbanService,
        private kanbanService: KanbanService
        ) {

        console.log('constantesLocalStorage', constantesLocalStorage);

        this.nomUsuario = constantesLocalStorage.nombreUsuario;
        constantesLocalStorage.nomperfil = globalVariable.nomPerfil;
        this.nomPerfil = constantesLocalStorage.nomperfil; //constantesLocalStorage.nomperfil;

        // this.route.data.subscribe((data) => {
        //     this.tareasDias = data['dataTareaDias']
        //     console.log('dataTareaDias', this.tareasDias);
        // });
    }


    ngOnInit(): void {
        this.nomPerfil = globalVariable.nomPerfil;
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

            const {idusuario, idvendedor, idpreventa, idtipoprod, idcliente, idlista} = objeto;
            this.dataCT = {idusuario, idvendedor, idpreventa, idtipoprod, idcliente, idlista};
        }

}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject, map, tap } from 'rxjs';
import { KanbanList } from '@interfaces';
import { constantesApiWeb } from '@apiVariables';

@Injectable()
export class ListaKanbanService {

    private _lists: KanbanList[] = [];
    private lists = new BehaviorSubject<KanbanList[]>(this._lists);
    private listNames = new Subject<any[]>();
    lists$ = this.lists.asObservable();
    //private selectedCard = new Subject<KanbanCard>();
    private selectedListId = new Subject<string>();
    //selectedCard$ = this.selectedCard.asObservable();
    selectedListId$ = this.selectedListId.asObservable();
    listNames$ = this.listNames.asObservable();

    constructor(private http: HttpClient) {

        // this.http.get<any>('assets/demo/data/kanban.json')
        // .toPromise()
        // .then(res => res.data as KanbanList[])
        // .then(data => {
        //     this.updateLists(data);
        // });
    }

    private updateLists(data: any[]) {
        console.log("updateLists : ", data);

        this._lists = data;
        let small = data.map(l => ({listId:l.listId, title: l.title, cards: l.cards}));
        //console.log("small : ", small);
        this.listNames.next(small)
        this.lists.next(data);
    }

    ListaKanban() {
        const url = `${constantesApiWeb.Listakanban}`;
        return this.http.get<any>(url)
    }

    updateKanban(objeto: any) {
        //console.log('Registrando...', objectParam, 'IdLista', listId);
        const url = `${constantesApiWeb.ListakanbanEdit}`;
        console.log("updateKanban : ", url);
        return this.http.post<any>(url, objeto)
    }

    TraerUnokanban(idlistakanban: any) {
        const url = `${constantesApiWeb.TraerUnokanban}${idlistakanban}`;
        return this.http.get<any>(url)
    }
}

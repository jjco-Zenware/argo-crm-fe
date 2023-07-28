import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
//import { KanbanCard } from 'src/app/demo/api/kanban';
import { KanbanService } from '../service/kanban.service';
import { Subscription } from 'rxjs';
import { KanbanCard } from '@interfaces';

@Component({
    selector: 'c-kanban-card',
    templateUrl: './c-kanban-card.component.html'
})
export class CKanbanCardComponent implements OnInit, OnDestroy {
    $listSubcription: Subscription[] = [];
    @Input() card!: KanbanCard;

    @Input() listId!: string;

    menuItems: MenuItem[] = [];

    //subscription: Subscription;

    constructor(private kanbanService: KanbanService) {
        /*this.subscription = this.kanbanService.lists$.subscribe(data => {
            let subMenu = data.map(d => ({ id: d.listId, label: d.title, command: () => this.onMove(d.listId) }));
            this.generateMenu(subMenu);
        })*/
    }

    
    ngOnInit() { }

    ngOnDestroy() {
        //this.subscription.unsubscribe();
        if (this.$listSubcription != null) {
            this.$listSubcription.forEach((sub) => {
            sub.unsubscribe();
        });
    }
    }

    parseDate(dueDate: string) {
        return new Date(dueDate).toDateString().split(' ').slice(1, 3).join(' ');
    }

    onDelete() {
        console.log('Eliminar Oportunidad...', this.card.id, this.listId);
        //this.kanbanService.deleteCard(this.card.id, this.listId);
    }

    onCopy() {
        console.log('Copiar Oportunidad...', this.card.id, this.listId);
        //this.kanbanService.copyCard(this.card, this.listId);
    }

    onMove(listId: string) {
        console.log('Mover Oportunidad...', this.card, listId, this.listId);
        //this.kanbanService.moveCard(this.card, listId, this.listId);
    }

    generateMenu(subMenu: any[]) {
        this.menuItems = [
            { label: 'Copiar Oportunidad', command: () => this.onCopy() },
            { label: 'Mover Oportunidad', items: subMenu },
            { label: 'Eliminar Oportunidad', command: () => this.onDelete() }
        ];
    }

    generateTaskInfo() {
        let total = this.card.taskList.tasks.length;
        let completed = this.card.taskList.tasks.filter(t => t.completed).length;
        return `${completed} / ${total}`;
    }


}

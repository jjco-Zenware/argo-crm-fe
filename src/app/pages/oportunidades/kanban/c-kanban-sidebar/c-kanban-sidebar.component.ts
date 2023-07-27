import { Component, OnDestroy, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { KanbanCard, Comment, ListName, Task } from 'src/app/pages/models/interfaces/kanban-interface';
//import { Member } from 'src/app/demo/api/member';
import { CKanbanAppComponent } from '../c-kanban.component';
//import { MemberService } from 'src/app/demo/service/member.service';
import { Subscription } from 'rxjs';
import { MenuItem } from 'primeng/api';
import { KanbanService } from '../service/kanban.service';
//import { KanbanCard, ListName, Task } from '../../models/interfaces/kanban-interface';
import { Member } from 'src/app/pages/models/interfaces/member-interface';
import { MemberService } from '../service/member.service';

@Component({
    selector: 'c-kanban-sidebar',
    templateUrl: './c-kanban-sidebar.component.html',
    styleUrls: ['./c-kanban-sidebar.component.scss'],
})
export class CKanbanSidebarComponent implements OnDestroy {
    card: KanbanCard = {id:'' ,taskList: {title: 'Lista de tareas sin título', tasks: []}};

    formValue!: any; //KanbanCard;

    listId: string = '';

    filteredAssignees: Member[] = [];

    assignees: Member[] = [];

    newComment: Comment = { id: '123', name: 'Jane Cooper', text: '' };

    newTask: Task = { text: '', completed: false };

    comment: string = '';

    taskContent: string = '';

    timeout: any = null;

    showTaskContainer: boolean = false;

    menuItems: MenuItem[] = [];

    listNames: ListName[] = [];

    cardSubscription: Subscription;

    listSubscription: Subscription;

    listNameSubscription: Subscription;

    @ViewChild('inputTitle') inputTitle!: ElementRef;

    @ViewChild('inputTaskListTitle') inputTaskListTitle!: ElementRef;

    @ViewChild('inputTaskList') inputTaskList!: ElementRef;

    @Output() TaskList = new EventEmitter<any>();

    constructor(
        public parent: CKanbanAppComponent,
        private memberService: MemberService,
        private kanbanService: KanbanService
    ) {
        this.memberService
            .getMembers()
            .then((members) => (this.assignees = members));

        this.cardSubscription = this.kanbanService.selectedCard$.subscribe(
            (data) => {
                this.card = data;
                this.formValue = { ...data };
            }
        );
        this.listSubscription = this.kanbanService.selectedListId$.subscribe(
            (data) => (this.listId = data)
        );
        this.listNameSubscription = this.kanbanService.listNames$.subscribe(
            (data) => (this.listNames = data)
        );
    }

    ngOnDestroy() {
        this.cardSubscription.unsubscribe();
        this.listSubscription.unsubscribe();
        this.listNameSubscription.unsubscribe();
        clearTimeout(this.timeout);
    }

    close() {
        this.parent.sidebarVisible = false;
        this.resetForm();
    }

    filterAssignees(event: any) {
        let filtered: any[]=[]; //Member[] = [];
        let query = event.query;

        for (let i = 0; i < this.assignees.length; i++) {
            let assignee = this.assignees[i];
            if (
                assignee.name &&
                assignee.name.toLowerCase().indexOf(query.toLowerCase()) == 0
            ) {
                filtered.push(assignee);
            }
        }

        this.filteredAssignees = filtered;
    }

    onComment(event: Event) {
        event.preventDefault();
        if (this.comment.trim().length > 0) {
            this.newComment = { ...this.newComment, text: this.comment };
            this.formValue?.comments?.unshift(this.newComment);
            this.comment = '';
        }
    }

    onSave(event: any) {
        event.preventDefault();
        this.card = { ...this.formValue };
        this.kanbanService.updateCard(this.card, this.listId);
        this.close();
    }

    onMove(listId: string) {
        this.kanbanService.moveCard(this.formValue, listId, this.listId);
    }

    onDelete() {
        this.kanbanService.deleteCard(this.formValue?.id || '', this.listId);
        this.parent.sidebarVisible = false;
        this.resetForm();
    }

    resetForm() {
        this.formValue = {
            id: '',
            taskList: { title: 'Lista de tareas sin título', tasks: [] },
        };
    }

    addTaskList() {
        this.showTaskContainer = !this.showTaskContainer;

        if (!this.showTaskContainer) {
            return;
        } else if (!this.formValue.taskList) {
            let id = this.kanbanService.generateId();
            this.formValue = {
                ...this.formValue,
                taskList: { id: id, title: 'Lista de tareas sin título', tasks: [] },
            };
        }
    }

    addTask(event: Event) {
        event.preventDefault();

        if (this.taskContent.trim().length > 0) {
            //console.log('Agregar Tarea...', this.taskContent.trim().length);
            this.newTask = { text: this.taskContent, completed: false };
            this.formValue.taskList?.tasks.unshift(this.newTask);
            this.taskContent = '';
            console.log('Nueva Tarea...', this.formValue.taskList);
            this.calculateProgress();
        }
    }

    removeTask(index:number) {
        console.log('Eliminar Tarea...', index);

        this.formValue.taskList[index];
        this.TaskList.emit(this.formValue.taskList);

        this.calculateProgress();


    }

    //  RemoveElementFromArray(element: number) {
    //     this.formValue.taskList.forEach((value,index)=>{
    //         if(value==element) this.formValue.taskList.splice(index,1);
    //     });
    // }

    focus(arg: number) {
        if (arg == 1) {
            this.timeout = setTimeout(
                () => this.inputTitle.nativeElement.focus(),
                1
            );
        }
        if (arg == 2) {
            this.timeout = setTimeout(
                () => this.inputTaskListTitle.nativeElement.focus(),
                1
            );
        }
        if (arg == 3) {
            this.timeout = setTimeout(
                () => this.inputTaskList.nativeElement.focus(),
                1
            );
        }
    }

    calculateProgress() {
        console.log('Cálculo...');
        if (this.formValue.taskList) {
            let completed = this.formValue.taskList.tasks.filter(
                (t: { completed: any; }) => t.completed
            ).length;
            this.formValue.progress = Math.round(
                100 * (completed / this.formValue.taskList.tasks.length)
            );
        }
    }
}

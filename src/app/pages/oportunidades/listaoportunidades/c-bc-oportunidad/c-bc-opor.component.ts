import { Component, OnDestroy, OnInit } from '@angular/core';
import { Moneda } from '@interfaces';
import { MessageService } from 'primeng/api';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { TaskService } from '../service/task.service';

@Component({
  selector: 'app-c-bc-opor',
  templateUrl: './c-bc-opor.component.html'

})
export class CBusinessOportunidadComponent implements OnInit,OnDestroy {

    //Monedas: Moneda []=[];
    filteredTeamMembers: any = [];

    selectedTeam: string = 'Hardware';
    selectedTeamColor: string = 'bg-pink-500';
    constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private messageService: MessageService,
        private taskService: TaskService,
    ){

    }

    ngOnInit(): void {
        this.filteredTeamMembers = this.teamMembers.filter(item => item.team === this.selectedTeam);
    //this.cargarData(this.config.data);
    }

    ngOnDestroy() { }

    teams: any = [
        {
            title: "Hardware",
            badgeClass: 'bg-pink-500'
        },
        {
            title: "Software",
            badgeClass: 'bg-blue-500'
        },
        {
            title: "Servicios",
            avatarText: '+1',
            badgeClass: 'bg-green-500'
        },
        {
            title: "Capacitación",
            badgeClass: 'bg-yellow-500'
        },
        {
            title: "Otros",
            badgeClass: 'bg-yellow-900'
        }
    ];

    teamMembers = [
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-1.png',
            name: 'Theresa Webb',
            title: 'Hardware',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-4.png',
            name: 'Diana Ross',
            title: 'Project Manager',
            taskCount: 34,
            doneCount: 11,
            sprintCount: 45,
            onProjectsCount: 23,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-5.png',
            name: 'Emily Smith',
            title: 'Software Engineer',
            taskCount: 22,
            doneCount: 3,
            sprintCount: 12,
            onProjectsCount: 1,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-6.png',
            name: 'Olivia Johnson',
            title: 'Human Resources Manager',
            taskCount: 54,
            doneCount: 23,
            sprintCount: 29,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Sarah Williams',
            title: 'Marketing Specialist',
            taskCount: 46,
            doneCount: 33,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Hardware'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-8.png',
            name: 'Madison Davis',
            title: 'Graphic Designer',
            taskCount: 23,
            doneCount: 55,
            sprintCount: 31,
            onProjectsCount: 15,
            team: 'Hardware'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Software'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-10.png',
            name: 'Elizabeth Taylor',
            title: 'Customer Support Representative',
            taskCount: 12,
            doneCount: 32,
            sprintCount: 14,
            onProjectsCount: 16,
            team: 'Software'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-11.png',
            name: 'Chloe Anderson',
            title: 'Financial Analyst',
            taskCount: 11,
            doneCount: 17,
            sprintCount: 12,
            onProjectsCount: 14,
            team: 'Servicios'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-12.png',
            name: 'Sophia Lee',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Capacitación'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-3.png',
            name: 'Aria Jackson',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Otros'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
            name: 'Aria Jackson',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Otros'
        },

        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'John Doe',
            title: 'Product Manager',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Back-End Developers'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Software'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Software'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Software'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Software'
        },
        {
            avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
            name: 'Abigail Rodriguez',
            title: 'Content Writer',
            taskCount: 79,
            doneCount: 15,
            sprintCount: 72,
            onProjectsCount: 33,
            team: 'Software'
        }
    ]

    teamFilter(team: any) {
        this.selectedTeam = team.title;
        this.selectedTeamColor = team.badgeClass;
        this.filteredTeamMembers = this.teamMembers.filter(item => item.team === team.title)
    }

    // listaMonedas() {
    //     this.taskService.obtenerMonedas().subscribe({
    //         next: (rpta: any) => {
    //         this.Monedas = rpta;
    //         },
    //         error: (err) => {
    //         console.info('error : ', err);
    //         this.messageService.clear();
    //         this.messageService.add({
    //             severity: 'error',
    //             summary: 'Error',
    //             detail: constantesApp._mensajes.msgErrorGenerico,
    //         });
    //         },
    //         complete: () => {
    //         },
    //     });
    // }

    destroy() {
    this.ref.close();
    }

}

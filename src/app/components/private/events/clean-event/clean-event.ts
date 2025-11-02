import { Component } from '@angular/core';

@Component({
  selector: 'app-clean-event',
  standalone: false,
  templateUrl: './clean-event.html',
  styleUrl: './clean-event.scss',
})
export class CleanEvent {
  
  days = [
    { label: 'Todas', value: 'todas' },
    { label: 'Pendencias', value: 'mon' },
    { label: 'Concluidas', value: 'tue' },
  ];
  
   selectedDay: string = 'todas';

  cleanItems = [
    {
      month: 'OUT',
      day: '31',
      title: 'Limpeza de simulador – Adulto',
      type: 'Limpeza primária',
      responsable: {
        name: 'Tammy Williams',
        avatar: 'https://ui-avatars.com/api/?name=Tammy+Williams&background=CE0058&color=fff',
      },
      simulator: {
        name: 'Manequim adulto full-body',
      },
    },
    {
      month: 'OUT',
      day: '31',
      title: 'Limpeza de simulador – Parto',
      type: 'Limpeza secundária',
      responsable: {
        name: 'Jennifer Thorter',
        avatar: 'https://ui-avatars.com/api/?name=Jennifer+Thorter&background=0057B8&color=fff',
      },
      simulator: {
        name: 'Simulador de parto – OB-07',
      },
    },
    {
      month: 'OUT',
      day: '31',
      title: 'Limpeza de simulador – RCP',
      type: 'Limpeza primária',
      responsable: {
        name: 'Jason Smith',
        avatar: 'https://ui-avatars.com/api/?name=Jason+Smith&background=333333&color=fff',
      },
      simulator: {
        name: 'Torso RCP básico',
      },
    },
  ];

  constructor(){}



  ngOnInit() {}

  onSelectDay(value: string) {
    this.selectedDay = value;
    // aqui você pode filtrar a listagem, abrir outro tab, etc
  }

}

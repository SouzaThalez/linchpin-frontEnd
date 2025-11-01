export const SimulatorData = {

  category:[
     {
      id: 'low',
      name: 'Simuladores de baixa fidelidade',
      short: 'BF',
      desc: 'Modelos básicos, baixa complexidade.',
      color: '#0057B8',
    },
    {
      id: 'medium',
      name: 'Simuladores de média fidelidade',
      short: 'MF',
      desc: 'Recursos intermediários e sensores.',
      color: '#CE0058',
    },
    {
      id: 'high',
      name: 'Simuladores de alta fidelidade',
      short: 'AF',
      desc: 'Alta complexidade, monitorização.',
      color: '#333333',
    },
  ],

  info:[
    {
      id: 1,
      classId: 'low',
      name: 'Membro superior p/ punção',
      code: 'MS-01',
      quantity: 4,
      shortDescription: 'Braço para treino venoso.',
      status: 'ok',
    },
    {
      id: 2,
      classId: 'low',
      name: 'Torso RCP básico',
      code: 'RCP-02',
      quantity: 2,
      shortDescription: 'Torso de reanimação cardiorrespiratória.',
      status: 'ok',
    },
    {
      id: 3,
      classId: 'medium',
      name: 'Torso trauma',
      code: 'TRM-10',
      quantity: 1,
      shortDescription: 'Lesões e ferimentos para simulação.',
      status: 'alert',
    },
    {
      id: 4,
      classId: 'medium',
      name: 'Simulador parto',
      code: 'OB-07',
      quantity: 1,
      shortDescription: 'Parto e assistência obstétrica.',
      status: 'ok',
    },
    {
      id: 5,
      classId: 'high',
      name: 'Simulador adulto full-body',
      code: 'HIG-01',
      quantity: 1,
      shortDescription: 'Monitorização, via aérea, fármacos.',
      status: 'ok',
    },
  ],
}
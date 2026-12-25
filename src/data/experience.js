export const areas = {
  desarrollo: 'Desarrollo',
  soporte: 'Análisis y soporte',
  hardware: 'Hardware',
}

// "spans" son los períodos [inicio, fin] en AAAA-MM que dibuja el gráfico de
// trayectoria; null significa que sigue vigente.
export const jobs = [
  {
    role: 'Soporte Analista',
    company: 'COELSA',
    url: 'https://www.coelsa.com.ar/',
    period: 'Oct. 2024 – PRESENTE',
    area: 'soporte',
    spans: [['2024-10', null]],
    description: [
      'Fomentamos la interoperabilidad a través de la inclusión financiera de los distintos usuarios, conectando el ecosistema de pagos argentino.',
    ],
  },
  {
    role: 'Fullstack Developer JR',
    company: 'Trikom',
    url: 'https://www.trikom.com.ar/es/',
    period: 'Jun. 2022 – Oct. 2024',
    area: 'desarrollo',
    spans: [['2022-06', '2024-10']],
    description: [
      'Especialistas en desarrollo de sistemas de control industrial, enfocados en la optimización de procesos, maximizando la producción de máquinas y líneas de producción sin descuidar la calidad y seguridad de las mismas.',
    ],
  },
  {
    role: 'Soporte IT Nivel 2',
    company: 'Seven IT',
    url: 'https://www.sevenitsolutions.com/',
    period: 'Mar. 2022 – Jun. 2022',
    area: 'soporte',
    spans: [['2022-03', '2022-06']],
    description: [
      'Seven IT Solutions brinda el servicio de gerenciamiento externo del área de tecnología informática, permitiéndole optimizar los recursos y enfocarse en su negocio.',
    ],
  },
  {
    role: 'Líder Service Desk',
    company: 'Emergencias',
    url: 'https://www.emergencias.com.ar/',
    period: 'Sep. 2021 – Mar. 2022',
    area: 'soporte',
    spans: [['2021-09', '2022-03']],
    description: [
      'Emergencias es la empresa líder del mercado de emergencias médicas extrahospitalarias de la Argentina.',
      'El cargo de Líder en Service Desk es gestionar las demandas de los usuarios y capacitar a los técnicos del departamento.',
    ],
  },
  {
    role: 'Soporte IT Nivel 1',
    company: 'Juana Bonita',
    url: 'http://www.juanabonita.com/',
    period: 'Jun. 2020 – Jul. 2021',
    area: 'soporte',
    spans: [['2020-06', '2021-07']],
    description: [
      'Juana Bonita era una empresa textil que se dedicaba a la venta de vestimenta femenina por catálogo a todo el país.',
      'Mi posición en la misma era dar soporte técnico a 300 usuarios en la misma planta.',
    ],
  },
  {
    role: 'Gestión de la Demanda / Soporte Online',
    company: 'Time Solution',
    url: 'https://www.timesolution.com.ar/',
    period: 'Nov. 2018 – Abr. 2019',
    area: 'soporte',
    spans: [['2018-11', '2019-04']],
    description: [
      'Time Solution es una empresa argentina de software con historial comprobado y excepcional calidad en el desarrollo de software a medida, soporte y consultoría.',
      'Mi posición en la misma era dar soporte online a los clientes que utilizan el software.',
    ],
  },
  {
    role: 'Técnico Armado y Reparación PC',
    company: 'Computerzone SRL',
    url: 'https://goo.gl/maps/j4qvMLhsMsSDCpkh7',
    period: 'Jul. 2013 – Oct. 2017 | Abr. 2019 – Jul. 2020',
    area: 'hardware',
    spans: [
      ['2013-07', '2017-10'],
      ['2019-04', '2020-07'],
    ],
    description: [
      'ComputerZone es un local de computación a la calle donde no solo se brinda asistencia técnica a clientes, sino que también a empresas.',
      'Mi posición en la misma, aparte de atender en el local, era asistir a las diferentes empresas que teníamos como clientes.',
    ],
  },
]

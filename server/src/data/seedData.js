export const seedShops = [
  {
    name: 'AHANA CHICKENS',
    area: 'Main Road',
    manager: 'Ramesh',
    status: 'Open',
    items: [
      { name: 'BROILER LIVE', rate: 185 },
      { name: 'BROILER CURRY CUT', rate: 240 },
      { name: 'BROILER SKINLESS', rate: 285 },
      { name: 'CHICKEN BONELESS', rate: 360 },
      { name: 'COUNTRY CHICKEN', rate: 420 },
      { name: 'CHICKEN LOLLIPOP', rate: 310 },
      { name: 'EGGS 30 PIECES', rate: 180 },
      { name: 'CHICKEN KHEEMA', rate: 330 }
    ],
    sales: [
      { date: '09/06/2026', time: '06:18 PM', name: 'BROILER CURRY CUT', qty: 2.5, rate: 240, total: 600 },
      { date: '09/06/2026', time: '05:42 PM', name: 'CHICKEN BONELESS', qty: 1.25, rate: 360, total: 450 },
      { date: '09/06/2026', time: '04:55 PM', name: 'COUNTRY CHICKEN', qty: 1.8, rate: 420, total: 756 },
      { date: '08/06/2026', time: '03:21 PM', name: 'BROILER LIVE', qty: 3.2, rate: 185, total: 592 },
      { date: '07/06/2026', time: '01:48 PM', name: 'EGGS 30 PIECES', qty: 1, rate: 180, total: 180 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: 118.5, unit: 'KGS' },
      { date: '09-06-26', name: 'COUNTRY CHICKEN', qty: 12.2, unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER LIVE', qty: 104.75, unit: 'KGS' },
      { date: '08-06-26', name: 'EGGS 30 PIECES', qty: 24, unit: 'TRAYS' }
    ],
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: 4.85, loss: 897, unit: 'KGS' },
      { date: '09-06-26', name: 'COUNTRY CHICKEN', missing: 1.2, loss: 504, unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER LIVE', missing: 3.64, loss: 673, unit: 'KGS' }
    ]
  },
  {
    name: 'UDUPI CHICKENS',
    area: 'Central Market',
    manager: 'Naveen',
    status: 'Open',
    items: [
      { name: 'BROILER LIVE', rate: 188 },
      { name: 'BROILER CURRY CUT', rate: 245 },
      { name: 'BROILER SKINLESS', rate: 290 },
      { name: 'CHICKEN BONELESS', rate: 365 },
      { name: 'COUNTRY CHICKEN', rate: 430 },
      { name: 'CHICKEN KHEEMA', rate: 335 },
      { name: 'EGGS 30 PIECES', rate: 175 }
    ],
    sales: [
      { date: '09/06/2026', time: '06:30 PM', name: 'BROILER SKINLESS', qty: 3, rate: 290, total: 870 },
      { date: '09/06/2026', time: '05:58 PM', name: 'BROILER CURRY CUT', qty: 2.75, rate: 245, total: 674 },
      { date: '08/06/2026', time: '04:40 PM', name: 'CHICKEN BONELESS', qty: 1.8, rate: 365, total: 657 },
      { date: '07/06/2026', time: '03:15 PM', name: 'EGGS 30 PIECES', qty: 2, rate: 175, total: 350 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: 145.3, unit: 'KGS' },
      { date: '09-06-26', name: 'CHICKEN BONELESS', qty: 22, unit: 'KGS' },
      { date: '08-06-26', name: 'EGGS 30 PIECES', qty: 30, unit: 'TRAYS' }
    ],
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: 3.42, loss: 642, unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER SKINLESS', missing: 1.3, loss: 377, unit: 'KGS' }
    ]
  },
  {
    name: 'AVIVA CHICKENS',
    area: 'Green Layout',
    manager: 'Farhan',
    status: 'Closing soon',
    items: [
      { name: 'BROILER LIVE', rate: 182 },
      { name: 'BROILER CURRY CUT', rate: 238 },
      { name: 'BROILER SKINLESS', rate: 282 },
      { name: 'CHICKEN BONELESS', rate: 355 },
      { name: 'COUNTRY CHICKEN', rate: 415 },
      { name: 'EGGS 30 PIECES', rate: 178 }
    ],
    sales: [
      { date: '09/06/2026', time: '06:05 PM', name: 'BROILER LIVE', qty: 4, rate: 182, total: 728 },
      { date: '09/06/2026', time: '05:10 PM', name: 'BROILER CURRY CUT', qty: 2.2, rate: 238, total: 524 },
      { date: '08/06/2026', time: '03:50 PM', name: 'COUNTRY CHICKEN', qty: 1.3, rate: 415, total: 540 },
      { date: '07/06/2026', time: '02:12 PM', name: 'EGGS 30 PIECES', qty: 1, rate: 178, total: 178 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: 92, unit: 'KGS' },
      { date: '09-06-26', name: 'COUNTRY CHICKEN', qty: 8.4, unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER LIVE', qty: 100.5, unit: 'KGS' }
    ],
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: 2.25, loss: 410, unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER CURRY CUT', missing: 1.1, loss: 262, unit: 'KGS' }
    ]
  },
  {
    name: 'ARUN POULTRY FARM',
    area: 'Farm Gate',
    manager: 'Arun',
    status: 'Open',
    items: [
      { name: 'BROILER LIVE', rate: 180 },
      { name: 'BROILER CURRY CUT', rate: 235 },
      { name: 'BROILER SKINLESS', rate: 278 },
      { name: 'CHICKEN BONELESS', rate: 350 },
      { name: 'COUNTRY CHICKEN', rate: 410 },
      { name: 'EGGS 30 PIECES', rate: 176 }
    ],
    sales: [
      { date: '09/06/2026', time: '06:25 PM', name: 'BROILER LIVE', qty: 5.5, rate: 180, total: 990 },
      { date: '09/06/2026', time: '05:36 PM', name: 'BROILER CURRY CUT', qty: 3, rate: 235, total: 705 },
      { date: '08/06/2026', time: '04:28 PM', name: 'COUNTRY CHICKEN', qty: 2.1, rate: 410, total: 861 },
      { date: '07/06/2026', time: '03:05 PM', name: 'CHICKEN BONELESS', qty: 1.7, rate: 350, total: 595 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: 160, unit: 'KGS' },
      { date: '09-06-26', name: 'COUNTRY CHICKEN', qty: 15, unit: 'KGS' },
      { date: '08-06-26', name: 'EGGS 30 PIECES', qty: 28, unit: 'TRAYS' }
    ],
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: 6.25, loss: 1125, unit: 'KGS' },
      { date: '08-06-26', name: 'COUNTRY CHICKEN', missing: 1.5, loss: 615, unit: 'KGS' }
    ]
  }
];

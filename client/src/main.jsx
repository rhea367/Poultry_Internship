import RestockPredictions from "./components/RestockPredictions";
import MissingStockInsights from "./components/MissingStockInsights";
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft,
  BarChart3,
  Boxes,
  ChevronDown,
  ChevronUp,
  CirclePlus,
  IndianRupee,
  LayoutDashboard,
  Menu,
  PackagePlus,
  ReceiptText,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingDown,
  TriangleAlert,
  Warehouse,
  Wheat
} from 'lucide-react';
import avivaLogo from './assets/aviva-logo.png';
import { api } from './api.js';
import MLInsights from './components/MLInsights';
import './styles.css';

const dates = ['09/06/2026', '08/06/2026', '07/06/2026', '06/06/2026'];

const allSales = [
  { time: '06:18 PM', name: 'BROILER CURRY CUT', qty: '2.50', rate: '240.0', total: '600' },
  { time: '05:42 PM', name: 'CHICKEN BONELESS', qty: '1.25', rate: '360.0', total: '450' },
  { time: '04:55 PM', name: 'COUNTRY CHICKEN', qty: '1.80', rate: '420.0', total: '756' },
  { time: '03:21 PM', name: 'BROILER LIVE', qty: '3.20', rate: '185.0', total: '592' },
  { time: '01:48 PM', name: 'EGGS 30 PIECES', qty: '1.00', rate: '180.0', total: '180' },
  { time: '12:35 PM', name: 'CHICKEN LOLLIPOP', qty: '1.50', rate: '310.0', total: '465' }
];

const salesSummary = [
  {
    date: '09-06-26',
    amount: '24,860',
    categories: [
      { name: 'BROILER CUTS', amount: '15420' },
      { name: 'BONELESS', amount: '4320' },
      { name: 'COUNTRY CHICKEN', amount: '3024' },
      { name: 'EGGS', amount: '720' },
      { name: 'READY ITEMS', amount: '1376' }
    ]
  },
  { date: '08-06-26', amount: '27,430', categories: [] },
  { date: '07-06-26', amount: '31,980', categories: [] },
  { date: '06-06-26', amount: '22,760', categories: [] },
  { date: '05-06-26', amount: '20,145', categories: [] },
  { date: '04-06-26', amount: '18,920', categories: [] },
  { date: '03-06-26', amount: '26,505', categories: [] },
  { date: '02-06-26', amount: '23,118', categories: [] }
];

const initialItems = [
  { name: 'BROILER LIVE', rate: 185 },
  { name: 'BROILER CURRY CUT', rate: 240 },
  { name: 'BROILER SKINLESS', rate: 285 },
  { name: 'CHICKEN BONELESS', rate: 360 },
  { name: 'COUNTRY CHICKEN', rate: 420 },
  { name: 'CHICKEN LOLLIPOP', rate: 310 },
  { name: 'EGGS 30 PIECES', rate: 180 },
  { name: 'CHICKEN KHEEMA', rate: 330 }
];

const purchases = [
  { date: '09-06-26', name: 'BROILER LIVE', qty: '118.500', unit: 'KGS' },
  { date: '09-06-26', name: 'COUNTRY CHICKEN', qty: '12.200', unit: 'KGS' },
  { date: '08-06-26', name: 'BROILER LIVE', qty: '104.750', unit: 'KGS' },
  { date: '08-06-26', name: 'EGGS 30 PIECES', qty: '24.000', unit: 'TRAYS' },
  { date: '07-06-26', name: 'BROILER LIVE', qty: '132.000', unit: 'KGS' },
  { date: '07-06-26', name: 'CHICKEN LOLLIPOP', qty: '18.000', unit: 'KGS' },
  { date: '06-06-26', name: 'COUNTRY CHICKEN', qty: '10.800', unit: 'KGS' },
  { date: '06-06-26', name: 'CHICKEN BONELESS', qty: '16.500', unit: 'KGS' }
];

const dailySalesByDate = {
  '09/06/2026': [
    { name: 'BROILER CURRY CUT', qty: '38.750', total: '9,300', count: 24 },
    { name: 'BROILER SKINLESS', qty: '16.200', total: '4,617', count: 11 },
    { name: 'CHICKEN BONELESS', qty: '12.000', total: '4,320', count: 8 },
    { name: 'COUNTRY CHICKEN', qty: '7.200', total: '3,024', count: 5 },
    { name: 'EGGS 30 PIECES', qty: '4.000', total: '720', count: 4 },
    { name: 'CHICKEN LOLLIPOP', qty: '4.000', total: '1,240', count: 3 }
  ],
  '08/06/2026': [
    { name: 'BROILER LIVE', qty: '44.500', total: '8,232', count: 20 },
    { name: 'BROILER CURRY CUT', qty: '28.250', total: '6,780', count: 18 },
    { name: 'CHICKEN KHEEMA', qty: '6.000', total: '1,980', count: 5 },
    { name: 'EGGS 30 PIECES', qty: '6.000', total: '1,080', count: 6 },
    { name: 'CHICKEN BONELESS', qty: '8.200', total: '2,952', count: 7 }
  ],
  '07/06/2026': [
    { name: 'BROILER SKINLESS', qty: '21.400', total: '6,099', count: 15 },
    { name: 'COUNTRY CHICKEN', qty: '10.500', total: '4,410', count: 7 },
    { name: 'BROILER CURRY CUT', qty: '45.000', total: '10,800', count: 31 },
    { name: 'CHICKEN LOLLIPOP', qty: '7.500', total: '2,325', count: 6 },
    { name: 'EGGS 30 PIECES', qty: '3.000', total: '540', count: 3 }
  ],
  '06/06/2026': [
    { name: 'CHICKEN BONELESS', qty: '9.500', total: '3,420', count: 8 },
    { name: 'BROILER LIVE', qty: '35.200', total: '6,512', count: 17 },
    { name: 'BROILER CURRY CUT', qty: '24.600', total: '5,904', count: 16 },
    { name: 'COUNTRY CHICKEN', qty: '4.800', total: '2,016', count: 4 },
    { name: 'CHICKEN KHEEMA', qty: '4.000', total: '1,320', count: 4 }
  ]
};

const missingStock = [
  { date: '09-06-26', name: 'BROILER LIVE', missing: '4.850', loss: '897', unit: 'KGS' },
  { date: '09-06-26', name: 'COUNTRY CHICKEN', missing: '1.200', loss: '504', unit: 'KGS' },
  { date: '08-06-26', name: 'BROILER LIVE', missing: '3.640', loss: '673', unit: 'KGS' },
  { date: '07-06-26', name: 'CHICKEN LOLLIPOP', missing: '1.750', loss: '543', unit: 'KGS' },
  { date: '06-06-26', name: 'BROILER SKINLESS', missing: '2.100', loss: '599', unit: 'KGS' },
  { date: '05-06-26', name: 'CHICKEN BONELESS', missing: '1.400', loss: '504', unit: 'KGS' },
  { date: '04-06-26', name: 'EGGS 30 PIECES', missing: '1.000', loss: '180', unit: 'TRAY' }
];

const navGroups = [
  {
    id: 'dashboard-group',
    label: 'Dashboard',
    icon: LayoutDashboard,
    defaultPage: 'dashboard',
    items: [{ id: 'dashboard', label: 'Overview', icon: LayoutDashboard }]
  },
  {
    id: 'sales-group',
    label: 'Sales',
    icon: ReceiptText,
    defaultPage: 'add-sale',
    items: [
      { id: 'add-sale', label: 'Add Sale', icon: CirclePlus },
      { id: 'all-sales', label: 'All Sales', icon: ReceiptText },
      { id: 'daily-sales', label: 'Daily Sales', icon: ShoppingCart },
      { id: 'summary', label: 'Summary', icon: BarChart3 }
    ]
  },
  {
    id: 'purchases-group',
    label: 'Purchases',
    icon: PackagePlus,
    defaultPage: 'add-purchase',
    items: [
      { id: 'add-purchase', label: 'Add Purchase', icon: PackagePlus },
      { id: 'purchases', label: 'History', icon: PackagePlus }
    ]
  },
  {
    id: 'stock-group',
    label: 'Stock',
    icon: Warehouse,
    defaultPage: 'stock-balance',
    items: [
      { id: 'stock-balance', label: 'Balance', icon: Warehouse },
      { id: 'low-stock', label: 'Low Stock', icon: TriangleAlert },
      { id: 'missing-stock', label: 'Missing Stock', icon: TrendingDown }
    ]
  },
  {
    id: 'items-group',
    label: 'Items',
    icon: Boxes,
    defaultPage: 'items',
    items: [{ id: 'items', label: 'Rate List', icon: Boxes }]
  }
];

const getActiveNavGroup = (pageId) =>
  navGroups.find((group) => group.items.some((item) => item.id === pageId)) || navGroups[0];

const shopBranches = [
  {
    id: 'ahana-chickens',
    name: 'AHANA CHICKENS',
    area: 'Main Road',
    manager: 'Ramesh',
    status: 'Open',
    todaySales: 'Rs. 24,860',
    bills: '55',
    topItem: 'Curry cut',
    stockLoss: 'Rs. 897',
    allSales,
    salesSummary,
    items: initialItems,
    purchases,
    dailySalesByDate,
    missingStock
  },
  {
    id: 'udupi-chickens',
    name: 'UDUPI CHICKENS',
    area: 'Central Market',
    manager: 'Naveen',
    status: 'Open',
    todaySales: 'Rs. 31,420',
    bills: '68',
    topItem: 'Skinless',
    stockLoss: 'Rs. 642',
    allSales: [
      { time: '06:30 PM', name: 'BROILER SKINLESS', qty: '3.00', rate: '290.0', total: '870' },
      { time: '05:58 PM', name: 'BROILER CURRY CUT', qty: '2.75', rate: '245.0', total: '674' },
      { time: '04:40 PM', name: 'CHICKEN BONELESS', qty: '1.80', rate: '365.0', total: '657' },
      { time: '03:15 PM', name: 'EGGS 30 PIECES', qty: '2.00', rate: '175.0', total: '350' },
      { time: '01:20 PM', name: 'CHICKEN KHEEMA', qty: '1.25', rate: '335.0', total: '419' }
    ],
    salesSummary: [
      {
        date: '09-06-26',
        amount: '31,420',
        categories: [
          { name: 'SKINLESS', amount: '12470' },
          { name: 'CURRY CUT', amount: '9820' },
          { name: 'BONELESS', amount: '5840' },
          { name: 'EGGS', amount: '1400' },
          { name: 'KHEEMA', amount: '1890' }
        ]
      },
      { date: '08-06-26', amount: '28,110', categories: [] },
      { date: '07-06-26', amount: '34,250', categories: [] },
      { date: '06-06-26', amount: '26,900', categories: [] },
      { date: '05-06-26', amount: '22,780', categories: [] }
    ],
    items: [
      { name: 'BROILER LIVE', rate: 188 },
      { name: 'BROILER CURRY CUT', rate: 245 },
      { name: 'BROILER SKINLESS', rate: 290 },
      { name: 'CHICKEN BONELESS', rate: 365 },
      { name: 'COUNTRY CHICKEN', rate: 430 },
      { name: 'CHICKEN KHEEMA', rate: 335 },
      { name: 'EGGS 30 PIECES', rate: 175 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: '145.300', unit: 'KGS' },
      { date: '09-06-26', name: 'CHICKEN BONELESS', qty: '22.000', unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER LIVE', qty: '126.700', unit: 'KGS' },
      { date: '08-06-26', name: 'EGGS 30 PIECES', qty: '30.000', unit: 'TRAYS' },
      { date: '07-06-26', name: 'CHICKEN KHEEMA', qty: '16.000', unit: 'KGS' }
    ],
    dailySalesByDate: {
      '09/06/2026': [
        { name: 'BROILER SKINLESS', qty: '43.000', total: '12,470', count: 30 },
        { name: 'BROILER CURRY CUT', qty: '40.080', total: '9,820', count: 26 },
        { name: 'CHICKEN BONELESS', qty: '16.000', total: '5,840', count: 10 },
        { name: 'EGGS 30 PIECES', qty: '8.000', total: '1,400', count: 8 },
        { name: 'CHICKEN KHEEMA', qty: '5.640', total: '1,890', count: 5 }
      ],
      '08/06/2026': [
        { name: 'BROILER CURRY CUT', qty: '35.500', total: '8,698', count: 22 },
        { name: 'BROILER LIVE', qty: '39.000', total: '7,332', count: 18 },
        { name: 'CHICKEN BONELESS', qty: '12.200', total: '4,453', count: 8 },
        { name: 'EGGS 30 PIECES', qty: '6.000', total: '1,050', count: 6 }
      ],
      '07/06/2026': [
        { name: 'BROILER SKINLESS', qty: '52.000', total: '15,080', count: 36 },
        { name: 'BROILER CURRY CUT', qty: '42.200', total: '10,339', count: 29 },
        { name: 'COUNTRY CHICKEN', qty: '6.800', total: '2,924', count: 5 }
      ],
      '06/06/2026': [
        { name: 'BROILER LIVE', qty: '48.500', total: '9,118', count: 22 },
        { name: 'CHICKEN KHEEMA', qty: '10.000', total: '3,350', count: 8 },
        { name: 'BROILER CURRY CUT', qty: '30.000', total: '7,350', count: 20 }
      ]
    },
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: '3.420', loss: '642', unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER SKINLESS', missing: '1.300', loss: '377', unit: 'KGS' },
      { date: '07-06-26', name: 'CHICKEN BONELESS', missing: '0.900', loss: '329', unit: 'KGS' }
    ]
  },
  {
    id: 'aviva-chickens',
    name: 'AVIVA CHICKENS',
    area: 'Green Layout',
    manager: 'Farhan',
    status: 'Closing soon',
    todaySales: 'Rs. 18,775',
    bills: '42',
    topItem: 'Live broiler',
    stockLoss: 'Rs. 410',
    allSales: [
      { time: '06:05 PM', name: 'BROILER LIVE', qty: '4.00', rate: '182.0', total: '728' },
      { time: '05:10 PM', name: 'BROILER CURRY CUT', qty: '2.20', rate: '238.0', total: '524' },
      { time: '03:50 PM', name: 'COUNTRY CHICKEN', qty: '1.30', rate: '415.0', total: '540' },
      { time: '02:12 PM', name: 'EGGS 30 PIECES', qty: '1.00', rate: '178.0', total: '178' }
    ],
    salesSummary: [
      {
        date: '09-06-26',
        amount: '18,775',
        categories: [
          { name: 'BROILER LIVE', amount: '8320' },
          { name: 'CURRY CUT', amount: '5712' },
          { name: 'COUNTRY CHICKEN', amount: '2490' },
          { name: 'EGGS', amount: '712' },
          { name: 'BONELESS', amount: '1541' }
        ]
      },
      { date: '08-06-26', amount: '21,240', categories: [] },
      { date: '07-06-26', amount: '19,560', categories: [] },
      { date: '06-06-26', amount: '17,880', categories: [] },
      { date: '05-06-26', amount: '16,450', categories: [] }
    ],
    items: [
      { name: 'BROILER LIVE', rate: 182 },
      { name: 'BROILER CURRY CUT', rate: 238 },
      { name: 'BROILER SKINLESS', rate: 282 },
      { name: 'CHICKEN BONELESS', rate: 355 },
      { name: 'COUNTRY CHICKEN', rate: 415 },
      { name: 'EGGS 30 PIECES', rate: 178 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: '92.000', unit: 'KGS' },
      { date: '09-06-26', name: 'COUNTRY CHICKEN', qty: '8.400', unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER LIVE', qty: '100.500', unit: 'KGS' },
      { date: '07-06-26', name: 'EGGS 30 PIECES', qty: '18.000', unit: 'TRAYS' }
    ],
    dailySalesByDate: {
      '09/06/2026': [
        { name: 'BROILER LIVE', qty: '45.700', total: '8,320', count: 20 },
        { name: 'BROILER CURRY CUT', qty: '24.000', total: '5,712', count: 15 },
        { name: 'COUNTRY CHICKEN', qty: '6.000', total: '2,490', count: 4 },
        { name: 'CHICKEN BONELESS', qty: '4.340', total: '1,541', count: 3 },
        { name: 'EGGS 30 PIECES', qty: '4.000', total: '712', count: 4 }
      ],
      '08/06/2026': [
        { name: 'BROILER LIVE', qty: '52.000', total: '9,464', count: 24 },
        { name: 'BROILER SKINLESS', qty: '18.500', total: '5,217', count: 12 },
        { name: 'BROILER CURRY CUT', qty: '20.000', total: '4,760', count: 13 }
      ],
      '07/06/2026': [
        { name: 'BROILER CURRY CUT', qty: '26.000', total: '6,188', count: 17 },
        { name: 'COUNTRY CHICKEN', qty: '8.000', total: '3,320', count: 6 },
        { name: 'BROILER LIVE', qty: '42.000', total: '7,644', count: 18 }
      ],
      '06/06/2026': [
        { name: 'BROILER LIVE', qty: '38.000', total: '6,916', count: 16 },
        { name: 'CHICKEN BONELESS', qty: '7.500', total: '2,663', count: 5 },
        { name: 'EGGS 30 PIECES', qty: '5.000', total: '890', count: 5 }
      ]
    },
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: '2.250', loss: '410', unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER CURRY CUT', missing: '1.100', loss: '262', unit: 'KGS' },
      { date: '07-06-26', name: 'EGGS 30 PIECES', missing: '1.000', loss: '178', unit: 'TRAY' }
    ]
  },
  {
    id: 'arun-poultry-farm',
    name: 'ARUN POULTRY FARM',
    area: 'Farm Gate',
    manager: 'Arun',
    status: 'Open',
    todaySales: 'Rs. 29,650',
    bills: '61',
    topItem: 'Live broiler',
    stockLoss: 'Rs. 1,125',
    allSales: [
      { time: '06:25 PM', name: 'BROILER LIVE', qty: '5.50', rate: '180.0', total: '990' },
      { time: '05:36 PM', name: 'BROILER CURRY CUT', qty: '3.00', rate: '235.0', total: '705' },
      { time: '04:28 PM', name: 'COUNTRY CHICKEN', qty: '2.10', rate: '410.0', total: '861' },
      { time: '03:05 PM', name: 'CHICKEN BONELESS', qty: '1.70', rate: '350.0', total: '595' },
      { time: '12:50 PM', name: 'EGGS 30 PIECES', qty: '2.00', rate: '176.0', total: '352' }
    ],
    salesSummary: [
      {
        date: '09-06-26',
        amount: '29,650',
        categories: [
          { name: 'BROILER LIVE', amount: '12600' },
          { name: 'CURRY CUT', amount: '7755' },
          { name: 'COUNTRY CHICKEN', amount: '3690' },
          { name: 'BONELESS', amount: '3150' },
          { name: 'EGGS', amount: '2455' }
        ]
      },
      { date: '08-06-26', amount: '25,880', categories: [] },
      { date: '07-06-26', amount: '32,440', categories: [] },
      { date: '06-06-26', amount: '24,720', categories: [] },
      { date: '05-06-26', amount: '21,980', categories: [] }
    ],
    items: [
      { name: 'BROILER LIVE', rate: 180 },
      { name: 'BROILER CURRY CUT', rate: 235 },
      { name: 'BROILER SKINLESS', rate: 278 },
      { name: 'CHICKEN BONELESS', rate: 350 },
      { name: 'COUNTRY CHICKEN', rate: 410 },
      { name: 'EGGS 30 PIECES', rate: 176 }
    ],
    purchases: [
      { date: '09-06-26', name: 'BROILER LIVE', qty: '160.000', unit: 'KGS' },
      { date: '09-06-26', name: 'COUNTRY CHICKEN', qty: '15.000', unit: 'KGS' },
      { date: '08-06-26', name: 'BROILER LIVE', qty: '138.400', unit: 'KGS' },
      { date: '08-06-26', name: 'EGGS 30 PIECES', qty: '28.000', unit: 'TRAYS' },
      { date: '07-06-26', name: 'CHICKEN BONELESS', qty: '20.000', unit: 'KGS' }
    ],
    dailySalesByDate: {
      '09/06/2026': [
        { name: 'BROILER LIVE', qty: '70.000', total: '12,600', count: 26 },
        { name: 'BROILER CURRY CUT', qty: '33.000', total: '7,755', count: 22 },
        { name: 'COUNTRY CHICKEN', qty: '9.000', total: '3,690', count: 6 },
        { name: 'CHICKEN BONELESS', qty: '9.000', total: '3,150', count: 5 },
        { name: 'EGGS 30 PIECES', qty: '13.950', total: '2,455', count: 12 }
      ],
      '08/06/2026': [
        { name: 'BROILER LIVE', qty: '58.000', total: '10,440', count: 21 },
        { name: 'BROILER SKINLESS', qty: '25.000', total: '6,950', count: 16 },
        { name: 'BROILER CURRY CUT', qty: '28.000', total: '6,580', count: 18 }
      ],
      '07/06/2026': [
        { name: 'BROILER LIVE', qty: '76.000', total: '13,680', count: 28 },
        { name: 'COUNTRY CHICKEN', qty: '12.000', total: '4,920', count: 8 },
        { name: 'CHICKEN BONELESS', qty: '11.000', total: '3,850', count: 7 }
      ],
      '06/06/2026': [
        { name: 'BROILER CURRY CUT', qty: '36.000', total: '8,460', count: 24 },
        { name: 'BROILER LIVE', qty: '50.000', total: '9,000', count: 19 },
        { name: 'EGGS 30 PIECES', qty: '8.000', total: '1,408', count: 8 }
      ]
    },
    missingStock: [
      { date: '09-06-26', name: 'BROILER LIVE', missing: '6.250', loss: '1,125', unit: 'KGS' },
      { date: '08-06-26', name: 'COUNTRY CHICKEN', missing: '1.500', loss: '615', unit: 'KGS' },
      { date: '07-06-26', name: 'CHICKEN BONELESS', missing: '0.800', loss: '280', unit: 'KGS' }
    ]
  }
];

const formatMoney = (value) =>
  `Rs. ${Number(value || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 0
  })}`;

const formatNumber = (value) =>
  Number(value || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 3
  });

const parseNumber = (value) => Number(String(value || 0).replaceAll(',', '')) || 0;

const formatStockRows = (rows = []) =>
  rows.map((row) => ({
    ...row,
    purchased: formatNumber(row.purchased),
    sold: formatNumber(row.sold),
    missing: formatNumber(row.missing),
    available: formatNumber(row.available),
    reorderLevel: formatNumber(row.reorderLevel),
    suggestedPurchase: formatNumber(row.suggestedPurchase),
    stockValue: formatMoney(row.stockValue)
  }));

const filterRows = (rows = [], { search = '', date = '', status = '' } = {}) => {
  const normalizedSearch = search.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesSearch = !normalizedSearch || String(row.name || '').toLowerCase().includes(normalizedSearch);
    const matchesDate = !date || row.date === date;
    const matchesStatus = !status || row.status === status;
    return matchesSearch && matchesDate && matchesStatus;
  });
};

const uniqueValues = (rows = [], key) => [...new Set(rows.map((row) => row[key]).filter(Boolean))];

const exportCsv = (filename, columns, rows) => {
  const csvRows = [
    columns.map((column) => column.label).join(','),
    ...rows.map((row) =>
      columns
        .map((column) => {
          const rawValue = row[column.key] ?? '';
          return `"${String(rawValue).replaceAll('"', '""')}"`;
        })
        .join(',')
    )
  ];
  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

const dateSortValue = (date = '') => {
  const separator = date.includes('/') ? '/' : '-';
  const [day, month, year] = date.split(separator);
  const fullYear = year?.length === 2 ? `20${year}` : year;
  return Number(`${fullYear || '0000'}${month || '00'}${day || '00'}`);
};

const toShortDate = (date = '') => {
  const separator = date.includes('/') ? '/' : '-';
  const [day, month, year] = date.split(separator);
  return `${day}-${month}-${String(year || '').slice(-2)}`;
};

const toDisplayDate = (inputDate = '') => {
  if (!inputDate) {
    return '';
  }

  if (inputDate.includes('-') && inputDate.length === 10) {
    const [year, month, day] = inputDate.split('-');
    return `${day}/${month}/${year}`;
  }

  return inputDate;
};

const getTodayInputValue = () => new Date().toISOString().slice(0, 10);

const formatTimeValue = (timeValue = '') => {
  if (!timeValue) {
    return new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  const [hours, minutes] = timeValue.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${String(displayHours).padStart(2, '0')}:${String(minutes || 0).padStart(2, '0')} ${suffix}`;
};

const sortSalesByDate = (sales = []) =>
  [...sales].sort((a, b) => dateSortValue(b.date) - dateSortValue(a.date) || String(b.time).localeCompare(String(a.time)));

const buildDailySalesByDate = (sales = []) =>
  sales.reduce((days, sale) => {
    const date = sale.date;
    const currentRows = days[date] || {};
    const currentItem = currentRows[sale.name] || { name: sale.name, qty: 0, total: 0, count: 0 };

    currentRows[sale.name] = {
      ...currentItem,
      qty: currentItem.qty + Number(sale.qty || 0),
      total: currentItem.total + Number(sale.total || 0),
      count: currentItem.count + 1
    };
    days[date] = currentRows;
    return days;
  }, {});

const formatDailySalesByDate = (sales = []) => {
  const groupedSales = buildDailySalesByDate(sales);

  return Object.fromEntries(
    Object.entries(groupedSales).map(([date, rows]) => [
      date,
      Object.values(rows).map((row) => ({
        ...row,
        qty: formatNumber(row.qty),
        total: formatNumber(row.total)
      }))
    ])
  );
};

const buildSalesSummary = (sales = []) => {
  const groupedSales = buildDailySalesByDate(sales);

  return Object.entries(groupedSales)
    .sort(([dateA], [dateB]) => dateSortValue(dateB) - dateSortValue(dateA))
    .map(([date, rows]) => {
      const categories = Object.values(rows)
        .sort((a, b) => b.total - a.total)
        .map((row) => ({ name: row.name, amount: formatNumber(row.total) }));

      return {
        date: toShortDate(date),
        amount: formatNumber(categories.reduce((sum, category) => sum + Number(String(category.amount).replaceAll(',', '')), 0)),
        categories
      };
    });
};

const getLocalReorderLevel = (unit = 'KGS') => {
  if (unit === 'TRAYS') {
    return 8;
  }

  if (unit === 'NOS') {
    return 20;
  }

  return 15;
};

const buildFallbackStockBalance = (shop = {}) => {
  const rowsByName = new Map();

  const ensureRow = (name, defaults = {}) => {
    if (!rowsByName.has(name)) {
      rowsByName.set(name, {
        name,
        unit: defaults.unit || 'KGS',
        rate: parseNumber(defaults.rate),
        purchased: 0,
        sold: 0,
        missing: 0
      });
    }

    const row = rowsByName.get(name);

    if (defaults.unit && row.unit === 'KGS') {
      row.unit = defaults.unit;
    }

    if (defaults.rate && !row.rate) {
      row.rate = parseNumber(defaults.rate);
    }

    return row;
  };

  (shop.items || []).forEach((item) => ensureRow(item.name, { unit: item.unit || 'KGS', rate: item.rate }));
  (shop.purchases || []).forEach((purchase) => {
    ensureRow(purchase.name, { unit: purchase.unit || 'KGS' }).purchased += parseNumber(purchase.qty);
  });
  (shop.allSales || []).forEach((sale) => {
    ensureRow(sale.name, { rate: sale.rate }).sold += parseNumber(sale.qty);
  });
  (shop.missingStock || []).forEach((stock) => {
    ensureRow(stock.name, { unit: stock.unit || 'KGS' }).missing += parseNumber(stock.missing);
  });

  return [...rowsByName.values()]
    .map((row) => {
      const available = row.purchased - row.sold - row.missing;
      const reorderLevel = getLocalReorderLevel(row.unit);
      const suggestedPurchase = available < reorderLevel ? reorderLevel - available + reorderLevel * 0.5 : 0;
      const status = available <= 0 ? 'Critical' : available < reorderLevel ? 'Low' : 'Good';

      return {
        ...row,
        available,
        reorderLevel,
        suggestedPurchase,
        stockValue: Math.round(available * row.rate),
        status
      };
    })
    .sort((a, b) => {
      const priority = { Critical: 0, Low: 1, Good: 2 };
      return priority[a.status] - priority[b.status] || a.name.localeCompare(b.name);
    });
};

const getStockRows = (shop = {}) => shop.stockBalance || formatStockRows(buildFallbackStockBalance(shop));
const getLowStockRows = (shop = {}) => shop.lowStock || getStockRows(shop).filter((row) => row.status !== 'Good');

const toDisplayShop = (shop, details = {}) => {
  const hasLoadedDetails = Object.keys(details).length > 0;
  const sales = sortSalesByDate(details.sales || []);
  const latestDate = sales[0]?.date;
  const latestSales = latestDate ? sales.filter((sale) => sale.date === latestDate) : [];
  const latestSalesTotal = latestSales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);

  return {
    id: shop._id || shop.id,
    mongoId: shop._id || shop.mongoId,
    name: shop.name,
    area: shop.area,
    manager: shop.manager,
    status: shop.status,
    todaySales: formatMoney(latestSalesTotal || details.summary?.todaySales),
    bills: String(latestSales.length || details.summary?.bills || 0),
    metricsReady: hasLoadedDetails || Boolean(shop.todaySales),
    topItem: details.summary?.topItem || 'No sales',
    stockLoss: formatMoney(details.summary?.stockLoss),
    allSales: sales.map((sale) => ({
      ...sale,
      qty: formatNumber(sale.qty),
      rate: formatNumber(sale.rate),
      total: formatNumber(sale.total)
    })),
    salesSummary: buildSalesSummary(sales),
    items: details.items || [],
    purchases: (details.purchases || []).map((purchase) => ({
      ...purchase,
      qty: formatNumber(purchase.qty)
    })),
    dailySalesByDate: formatDailySalesByDate(sales),
    missingStock: (details.missingStock || []).map((stock) => ({
      ...stock,
      missing: formatNumber(stock.missing),
      loss: formatNumber(stock.loss)
    })),
    stockBalance: formatStockRows(details.stockBalance || []),
    lowStock: formatStockRows(details.lowStock || [])
  };
};

const pageDetails = {
  shops: {
    eyebrow: 'Company shops',
    description: 'Select a shop to open its branch-wise dashboard.'
  },
  dashboard: {
    eyebrow: 'Owner overview',
    description: 'Sales highlights, product movement, and stock health for this shop.'
  },
  'add-sale': {
    eyebrow: 'Billing entry',
    description: 'Record a new counter sale and save it directly to MongoDB.'
  },
  'add-purchase': {
    eyebrow: 'Stock inward',
    description: 'Record incoming shop stock and update purchase history.'
  },
  'all-sales': {
    eyebrow: 'Transaction log',
    description: 'Every counter bill recorded for the selected business day.'
  },
  summary: {
    eyebrow: 'Revenue overview',
    description: 'Date-wise sales totals grouped for owner review.'
  },
  items: {
    eyebrow: 'Rate management',
    description: 'Maintain item rates used for billing and daily reports.'
  },
  purchases: {
    eyebrow: 'Stock inward',
    description: 'Purchase entries used to track incoming stock quantity.'
  },
  'stock-balance': {
    eyebrow: 'Inventory position',
    description: 'Available stock calculated from purchases, sales, and missing stock.'
  },
  'low-stock': {
    eyebrow: 'Restock alerts',
    description: 'Items below reorder level with suggested purchase quantity.'
  },
  'daily-sales': {
    eyebrow: 'Counter performance',
    description: 'Product-wise sales quantity, total value, and bill count.'
  },
  'missing-stock': {
    eyebrow: 'Variance tracking',
    description: 'Missing stock quantity and estimated loss for owner follow-up.'
  }
};

function Header({ currentPage, onNavigate, selectedShop }) {
  const [open, setOpen] = useState(false);
  const activeGroup = getActiveNavGroup(currentPage);
  const navigateGroup = (group) => onNavigate(group.defaultPage);

  return (
    <header className="app-header">
      <button className="brand-button" onClick={() => onNavigate('shops')} aria-label="Home">
        <span className="brand-mark">
          <img src={avivaLogo} alt="" />
        </span>
        <span className="brand-name">AVIVA CHICKENS</span>
      </button>

      <div className="header-summary" aria-label="Today summary">
        <span>09 Jun</span>
        <strong>{selectedShop.todaySales}</strong>
      </div>

      <button className="icon-button" onClick={() => setOpen((value) => !value)} aria-label="Open menu">
        <Menu size={34} strokeWidth={2} />
      </button>

      {open && (
        <nav className="menu-panel" aria-label="Main navigation">
          {navGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div className="menu-group" key={group.id}>
                <button
                  className={`menu-group-main ${activeGroup.id === group.id ? 'active' : ''}`}
                  onClick={() => {
                    navigateGroup(group);
                    setOpen(false);
                  }}
                >
                  <GroupIcon size={20} />
                  {group.label}
                </button>
                {group.items.length > 1 && (
                  <div className="menu-subitems">
                    {group.items.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <button
                          className={currentPage === item.id ? 'active' : ''}
                          key={item.id}
                          onClick={() => {
                            onNavigate(item.id);
                            setOpen(false);
                          }}
                        >
                          <ItemIcon size={17} />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      )}

      <nav className="quick-nav" aria-label="Main shortcuts">
        {navGroups.map((group) => {
          const Icon = group.icon;
          return (
            <button
              className={activeGroup.id === group.id ? 'active' : ''}
              key={group.id}
              onClick={() => navigateGroup(group)}
            >
              <Icon size={18} />
              <span>{group.label}</span>
            </button>
          );
        })}
      </nav>

      {activeGroup.items.length > 1 && (
        <nav className="sub-nav" aria-label={`${activeGroup.label} shortcuts`}>
          {activeGroup.items.map((item) => {
            const Icon = item.icon;
            return (
              <button className={currentPage === item.id ? 'active' : ''} key={item.id} onClick={() => onNavigate(item.id)}>
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}

function DateSelect({ value, onChange, options = dates }) {
  const selectedValue = value || options[0] || dates[0];
  const selectProps = onChange
    ? { value: selectedValue, onChange: (event) => onChange(event.target.value) }
    : { defaultValue: selectedValue };

  return (
    <select className="date-select" {...selectProps}>
      {options.map((date) => (
        <option key={date}>{date}</option>
      ))}
    </select>
  );
}

function DataTable({ columns, rows, variant = 'default' }) {
  const [selectedRow, setSelectedRow] = useState('');

  return (
    <div className={`table table-${variant}`}>
      <div className="table-row table-head">
        {columns.map((column) => (
          <span key={column.key}>{column.label}</span>
        ))}
      </div>
      {rows.map((row, index) => (
        <div
          className={`table-row row-button ${selectedRow === `${row.name}-${index}` ? 'selected' : ''}`}
          key={`${row.name}-${row.date || row.time || index}`}
          onClick={() => setSelectedRow(`${row.name}-${index}`)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              setSelectedRow(`${row.name}-${index}`);
            }
          }}
        >
          {columns.map((column) => (
            <span key={column.key}>{column.render ? column.render(row, index) : row[column.key]}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

function ReportToolbar({
  search,
  onSearchChange,
  date,
  onDateChange,
  dateOptions = [],
  status,
  onStatusChange,
  statusOptions = [],
  onExport
}) {
  return (
    <div className="report-toolbar">
      {onSearchChange && (
        <label className="toolbar-field">
          <span>Search</span>
          <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Product name" />
        </label>
      )}

      {onDateChange && (
        <label className="toolbar-field">
          <span>Date</span>
          <select value={date} onChange={(event) => onDateChange(event.target.value)}>
            <option value="">All dates</option>
            {dateOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      )}

      {onStatusChange && (
        <label className="toolbar-field">
          <span>Status</span>
          <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
            <option value="">All status</option>
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      )}

      <button className="export-button" onClick={onExport} type="button">
        Export CSV
      </button>
    </div>
  );
}

function ShopDirectoryPage({ shops, onOpenShop, apiError, isLoading }) {
  return (
    <section className="landing-page" aria-label="Shop branch selector">
      <div className="landing-brand">
        <span className="landing-logo">
          <img src={avivaLogo} alt="" />
        </span>
        <h1>AVIVA CHICKENS</h1>
        <p>Select a shop to open its sales, rate list, purchases, and stock tracking page.</p>
      </div>

      <div className="shop-selector">
        <div className="shop-selector-head">
          <div>
            <span className="eyebrow">
              <Store size={15} />
              Company shops
            </span>
            <h2>Shop</h2>
            <p>Choose a branch to view only that shop's billing, purchase, item rate, and stock reports.</p>
          </div>

        <select className="shop-select" defaultValue="" onChange={(event) => event.target.value && onOpenShop(event.target.value)}>
          <option value="">Open shop dashboard</option>
          {shops.map((shop) => (
            <option key={shop.id} value={shop.id}>
              {shop.name}
            </option>
          ))}
        </select>
        </div>

        {apiError && <div className="api-message">{apiError}</div>}
        {isLoading && <div className="api-message">Loading selected shop data...</div>}

        <div className="shop-grid">
          {shops.map((shop) => (
            <button className="shop-card" key={shop.id} onClick={() => onOpenShop(shop.id)}>
              <span className="shop-status">{shop.status}</span>
              <strong>{shop.name}</strong>
              <div className="shop-card-footer">
                {shop.metricsReady === false ? (
                  <>
                    <span>Open dashboard</span>
                    <span>View reports</span>
                  </>
                ) : (
                  <>
                    <span>{shop.todaySales}</span>
                    <span>{Number(shop.bills) === 1 ? '1 bill' : `${shop.bills} bills`}</span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopDetailBar({ shop, onBack }) {
  return (
    <section className="shop-detail-bar">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        Shops
      </button>
      <div>
        <span className="eyebrow">
          <Store size={15} />
          Selected shop
        </span>
        <h2>{shop.name}</h2>
        <p>
          {shop.area} branch managed by {shop.manager}. Showing sales, purchases, rates, and stock variance for this shop.
        </p>
      </div>
      <div className="shop-detail-status">
        <span>{shop.status}</span>
        <strong>{shop.bills} bills</strong>
      </div>
    </section>
  );
}

function AddSalePage({ shop, itemRows, onSaleCreated }) {
  const firstItemKey = itemRows[0]?._id || itemRows[0]?.name || '';
  const [selectedItemKey, setSelectedItemKey] = useState(firstItemKey);
  const [qty, setQty] = useState('1');
  const [saleDate, setSaleDate] = useState(getTodayInputValue());
  const [saleTime, setSaleTime] = useState('');
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const hasSelectedItem = itemRows.some((item) => (item._id || item.name) === selectedItemKey);

    if (!hasSelectedItem) {
      setSelectedItemKey(itemRows[0]?._id || itemRows[0]?.name || '');
    }
  }, [itemRows, selectedItemKey]);

  const selectedItem = itemRows.find((item) => (item._id || item.name) === selectedItemKey) || itemRows[0];
  const estimatedTotal = Number(qty || 0) * Number(selectedItem?.rate || 0);

  const saveSale = async (event) => {
    event.preventDefault();

    if (!shop.mongoId) {
      setMessage('Backend is offline. Start the server and open a MongoDB shop to save sales.');
      return;
    }

    if (!selectedItem) {
      setMessage('Select an item before saving.');
      return;
    }

    setIsSaving(true);
    setMessage('');

    try {
      await api.createSale(shop.mongoId, {
        itemId: selectedItem._id,
        name: selectedItem.name,
        qty: Number(qty),
        date: toDisplayDate(saleDate),
        time: formatTimeValue(saleTime)
      });
      setQty('1');
      setMessage('Sale saved to MongoDB. Dashboard updated.');
      await onSaleCreated();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Page title="Add Sale" pageId="add-sale">
      <form className="entry-form" onSubmit={saveSale}>
        <div className="form-grid">
          <label className="form-field">
            <span>Product</span>
            <select value={selectedItemKey} onChange={(event) => setSelectedItemKey(event.target.value)} required>
              {itemRows.map((item) => (
                <option key={item._id || item.name} value={item._id || item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Quantity</span>
            <input
              min="0.001"
              step="0.001"
              type="number"
              value={qty}
              onChange={(event) => setQty(event.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Date</span>
            <input type="date" value={saleDate} onChange={(event) => setSaleDate(event.target.value)} required />
          </label>

          <label className="form-field">
            <span>Time</span>
            <input type="time" value={saleTime} onChange={(event) => setSaleTime(event.target.value)} />
          </label>
        </div>

        <div className="sale-preview">
          <div>
            <span>Rate</span>
            <strong>{formatMoney(selectedItem?.rate)}</strong>
          </div>
          <div>
            <span>Calculated total</span>
            <strong>{formatMoney(estimatedTotal)}</strong>
          </div>
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Sale'}
          </button>
          {message && <span className="status-message">{message}</span>}
        </div>
      </form>
    </Page>
  );
}

function AddPurchasePage({ shop, itemRows, onPurchaseCreated }) {
  const firstItemKey = itemRows[0]?._id || itemRows[0]?.name || '';
  const [selectedItemKey, setSelectedItemKey] = useState(firstItemKey);
  const [qty, setQty] = useState('10');
  const [purchaseDate, setPurchaseDate] = useState(getTodayInputValue());
  const [unit, setUnit] = useState(itemRows[0]?.unit || 'KGS');
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const nextItem = itemRows.find((item) => (item._id || item.name) === selectedItemKey);

    if (!nextItem) {
      setSelectedItemKey(itemRows[0]?._id || itemRows[0]?.name || '');
      setUnit(itemRows[0]?.unit || 'KGS');
      return;
    }

    setUnit(nextItem.unit || 'KGS');
  }, [itemRows, selectedItemKey]);

  const selectedItem = itemRows.find((item) => (item._id || item.name) === selectedItemKey) || itemRows[0];
  const estimatedValue = Number(qty || 0) * Number(selectedItem?.rate || 0);

  const savePurchase = async (event) => {
    event.preventDefault();

    if (!shop.mongoId) {
      setMessage('Backend is offline. Start the server and open a MongoDB shop to save purchases.');
      return;
    }

    if (!selectedItem) {
      setMessage('Select an item before saving.');
      return;
    }

    setIsSaving(true);
    setMessage('');

    try {
      await api.createPurchase(shop.mongoId, {
        itemId: selectedItem._id,
        name: selectedItem.name,
        qty: Number(qty),
        date: toDisplayDate(purchaseDate),
        unit
      });
      setQty('10');
      setMessage('Purchase saved to MongoDB. Stock balance updated.');
      await onPurchaseCreated();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Page title="Add Purchase" pageId="add-purchase">
      <form className="entry-form" onSubmit={savePurchase}>
        <div className="form-grid">
          <label className="form-field">
            <span>Product</span>
            <select value={selectedItemKey} onChange={(event) => setSelectedItemKey(event.target.value)} required>
              {itemRows.map((item) => (
                <option key={item._id || item.name} value={item._id || item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Quantity</span>
            <input
              min="0.001"
              step="0.001"
              type="number"
              value={qty}
              onChange={(event) => setQty(event.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Date</span>
            <input type="date" value={purchaseDate} onChange={(event) => setPurchaseDate(event.target.value)} required />
          </label>

          <label className="form-field">
            <span>Unit</span>
            <select value={unit} onChange={(event) => setUnit(event.target.value)} required>
              <option>KGS</option>
              <option>TRAYS</option>
              <option>NOS</option>
              <option>PCS</option>
            </select>
          </label>
        </div>

        <div className="sale-preview">
          <div>
            <span>Current rate</span>
            <strong>{formatMoney(selectedItem?.rate)}</strong>
          </div>
          <div>
            <span>Estimated stock value</span>
            <strong>{formatMoney(estimatedValue)}</strong>
          </div>
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Purchase'}
          </button>
          {message && <span className="status-message">{message}</span>}
        </div>
      </form>
    </Page>
  );
}

function AllSalesPage({ shop, itemRows, onDataChanged }) {
  const availableDates = uniqueValues(shop.allSales, 'date').sort((a, b) => dateSortValue(b) - dateSortValue(a));
  const [selectedDate, setSelectedDate] = useState('');
  const [search, setSearch] = useState('');
  const [editingSaleId, setEditingSaleId] = useState('');
  const [draftSale, setDraftSale] = useState({});
  const [message, setMessage] = useState('');
  const filteredSales = filterRows(shop.allSales, { search, date: selectedDate });
  const salesColumns = [
    { key: 'date', label: 'Date' },
    { key: 'time', label: 'Time' },
    { key: 'name', label: 'Name' },
    { key: 'qty', label: 'Qty' },
    { key: 'rate', label: 'Rate' },
    { key: 'total', label: 'Total' }
  ];

  const startEdit = (sale) => {
    const item = itemRows.find((currentItem) => currentItem.name === sale.name);
    setEditingSaleId(sale._id || '');
    setDraftSale({
      itemKey: item?._id || item?.name || sale.name,
      qty: parseNumber(sale.qty),
      date: sale.date,
      time: sale.time || ''
    });
    setMessage('');
  };

  const saveSale = async () => {
    const item = itemRows.find((currentItem) => (currentItem._id || currentItem.name) === draftSale.itemKey);

    if (!shop.mongoId || !editingSaleId || !item) {
      setMessage('This row can be edited only after loading MongoDB data.');
      return;
    }

    await api.updateSale(shop.mongoId, editingSaleId, {
      itemId: item._id,
      name: item.name,
      qty: Number(draftSale.qty),
      date: draftSale.date,
      time: draftSale.time
    });
    setEditingSaleId('');
    setDraftSale({});
    setMessage('Sale updated.');
    await onDataChanged();
  };

  const deleteSale = async (sale) => {
    if (!shop.mongoId || !sale._id) {
      setMessage('This row can be deleted only after loading MongoDB data.');
      return;
    }

    if (!window.confirm(`Delete sale for ${sale.name}?`)) {
      return;
    }

    await api.deleteSale(shop.mongoId, sale._id);
    setMessage('Sale deleted.');
    await onDataChanged();
  };

  return (
    <Page title="All Sales" pageId="all-sales">
      <ReportToolbar
        search={search}
        onSearchChange={setSearch}
        date={selectedDate}
        onDateChange={setSelectedDate}
        dateOptions={availableDates}
        onExport={() => exportCsv(`${shop.name}-sales.csv`, salesColumns, filteredSales)}
      />
      {message && <div className="inline-message">{message}</div>}
      <DataTable
        variant="all-sales"
        columns={[
          {
            key: 'date',
            label: 'Date',
            render: (row) =>
              editingSaleId === row._id ? (
                <input
                  className="table-input"
                  value={draftSale.date}
                  onChange={(event) => setDraftSale((current) => ({ ...current, date: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                />
              ) : (
                row.date
              )
          },
          {
            key: 'time',
            label: 'Time',
            render: (row) =>
              editingSaleId === row._id ? (
                <input
                  className="table-input"
                  value={draftSale.time}
                  onChange={(event) => setDraftSale((current) => ({ ...current, time: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                />
              ) : (
                row.time
              )
          },
          {
            key: 'name',
            label: 'Name',
            render: (row) =>
              editingSaleId === row._id ? (
                <select
                  className="table-input"
                  value={draftSale.itemKey}
                  onChange={(event) => setDraftSale((current) => ({ ...current, itemKey: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                >
                  {itemRows.map((item) => (
                    <option key={item._id || item.name} value={item._id || item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              ) : (
                row.name
              )
          },
          {
            key: 'qty',
            label: 'Qty',
            render: (row) =>
              editingSaleId === row._id ? (
                <input
                  className="table-input small"
                  min="0.001"
                  step="0.001"
                  type="number"
                  value={draftSale.qty}
                  onChange={(event) => setDraftSale((current) => ({ ...current, qty: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                />
              ) : (
                row.qty
              )
          },
          { key: 'rate', label: 'Rate' },
          { key: 'total', label: 'Total' },
          {
            key: 'actions',
            label: '',
            render: (row) =>
              editingSaleId === row._id ? (
                <div className="edit-actions" onClick={(event) => event.stopPropagation()}>
                  <button className="save-button" onClick={saveSale}>
                    Save
                  </button>
                  <button className="cancel-button" onClick={() => setEditingSaleId('')}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="edit-actions" onClick={(event) => event.stopPropagation()}>
                  <button className="edit-button compact" onClick={() => startEdit(row)}>
                    Edit
                  </button>
                  <button className="delete-button" onClick={() => deleteSale(row)}>
                    Delete
                  </button>
                </div>
              )
          }
        ]}
        rows={filteredSales}
      />
    </Page>
  );
}

function SalesSummaryPage({ shop }) {
  const [openDate, setOpenDate] = useState(shop.salesSummary[0]?.date || '09-06-26');

  useEffect(() => {
    if (shop.salesSummary.length && !shop.salesSummary.some((day) => day.date === openDate)) {
      setOpenDate(shop.salesSummary[0].date);
    }
  }, [shop.salesSummary, openDate]);

  return (
    <Page title="Sales Summary" pageId="summary">
      <div className="summary-table">
        <div className="summary-head">
          <span></span>
          <span>Date</span>
          <span>Amount</span>
        </div>
        {shop.salesSummary.map((day) => {
          const isOpen = openDate === day.date;
          return (
            <React.Fragment key={day.date}>
              <button className="summary-row" onClick={() => setOpenDate(isOpen ? '' : day.date)}>
                {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                <span>{day.date}</span>
                <strong>{day.amount}</strong>
              </button>
              {isOpen &&
                day.categories.map((category) => (
                  <div className="category-row" key={category.name}>
                    <span>{category.name}</span>
                    <span>{category.amount}</span>
                  </div>
                ))}
            </React.Fragment>
          );
        })}
      </div>
    </Page>
  );
}

function ItemsPage({ shop, itemRows, setItemRows }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [draftRate, setDraftRate] = useState('');

  const startEdit = (index) => {
    setEditingIndex(index);
    setDraftRate(String(itemRows[index].rate));
  };

  const saveRate = async (index) => {
    const nextRate = Number(draftRate);

    if (!Number.isFinite(nextRate) || nextRate <= 0) {
      return;
    }

    const currentItem = itemRows[index];
    let updatedItem = { ...currentItem, rate: nextRate };

    if (shop.mongoId && currentItem._id) {
      updatedItem = await api.updateItemRate(shop.mongoId, currentItem._id, nextRate);
    }

    setItemRows((currentItems) =>
      currentItems.map((item, itemIndex) => (itemIndex === index ? updatedItem : item))
    );
    setEditingIndex(null);
    setDraftRate('');
  };

  return (
    <Page title="Rate List" pageId="items">
      <DataTable
        variant="items"
        columns={[
          { key: 'name', label: 'Name' },
          {
            key: 'rate',
            label: 'Rate',
            render: (row, index) =>
              editingIndex === index ? (
                <input
                  className="rate-input"
                  min="1"
                  type="number"
                  value={draftRate}
                  onChange={(event) => setDraftRate(event.target.value)}
                  onClick={(event) => event.stopPropagation()}
                />
              ) : (
                row.rate
              )
          },
          {
            key: 'action',
            label: '',
            render: (row, index) =>
              editingIndex === index ? (
                <div className="edit-actions" onClick={(event) => event.stopPropagation()}>
                  <button className="save-button" onClick={() => saveRate(index)}>
                    Save
                  </button>
                  <button
                    className="cancel-button"
                    onClick={() => {
                      setEditingIndex(null);
                      setDraftRate('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  className="edit-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    startEdit(index);
                  }}
                >
                  Edit
                </button>
              )
          }
        ]}
        rows={itemRows}
      />
    </Page>
  );
}

function PurchasesPage({ shop, itemRows, onDataChanged }) {
  const [search, setSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [editingPurchaseId, setEditingPurchaseId] = useState('');
  const [draftPurchase, setDraftPurchase] = useState({});
  const [message, setMessage] = useState('');
  const availableDates = uniqueValues(shop.purchases, 'date').sort((a, b) => dateSortValue(b) - dateSortValue(a));
  const filteredPurchases = filterRows(shop.purchases, { search, date: selectedDate });
  const purchaseColumns = [
    { key: 'date', label: 'Date' },
    { key: 'name', label: 'Name' },
    { key: 'qty', label: 'Qty' },
    { key: 'unit', label: 'Unit' }
  ];

  const startEdit = (purchase) => {
    const item = itemRows.find((currentItem) => currentItem.name === purchase.name);
    setEditingPurchaseId(purchase._id || '');
    setDraftPurchase({
      itemKey: item?._id || item?.name || purchase.name,
      qty: parseNumber(purchase.qty),
      date: purchase.date,
      unit: purchase.unit || item?.unit || 'KGS'
    });
    setMessage('');
  };

  const savePurchase = async () => {
    const item = itemRows.find((currentItem) => (currentItem._id || currentItem.name) === draftPurchase.itemKey);

    if (!shop.mongoId || !editingPurchaseId || !item) {
      setMessage('This row can be edited only after loading MongoDB data.');
      return;
    }

    await api.updatePurchase(shop.mongoId, editingPurchaseId, {
      itemId: item._id,
      name: item.name,
      qty: Number(draftPurchase.qty),
      date: draftPurchase.date,
      unit: draftPurchase.unit
    });
    setEditingPurchaseId('');
    setDraftPurchase({});
    setMessage('Purchase updated.');
    await onDataChanged();
  };

  const deletePurchase = async (purchase) => {
    if (!shop.mongoId || !purchase._id) {
      setMessage('This row can be deleted only after loading MongoDB data.');
      return;
    }

    if (!window.confirm(`Delete purchase for ${purchase.name}?`)) {
      return;
    }

    await api.deletePurchase(shop.mongoId, purchase._id);
    setMessage('Purchase deleted.');
    await onDataChanged();
  };

  return (
    <Page title="Purchases" pageId="purchases">
      <ReportToolbar
        search={search}
        onSearchChange={setSearch}
        date={selectedDate}
        onDateChange={setSelectedDate}
        dateOptions={availableDates}
        onExport={() => exportCsv(`${shop.name}-purchases.csv`, purchaseColumns, filteredPurchases)}
      />
      {message && <div className="inline-message">{message}</div>}
      <DataTable
        variant="purchases"
        columns={[
          {
            key: 'date',
            label: 'Date',
            render: (row) =>
              editingPurchaseId === row._id ? (
                <input
                  className="table-input"
                  value={draftPurchase.date}
                  onChange={(event) => setDraftPurchase((current) => ({ ...current, date: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                />
              ) : (
                row.date
              )
          },
          {
            key: 'name',
            label: 'Name',
            render: (row) =>
              editingPurchaseId === row._id ? (
                <select
                  className="table-input"
                  value={draftPurchase.itemKey}
                  onChange={(event) => setDraftPurchase((current) => ({ ...current, itemKey: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                >
                  {itemRows.map((item) => (
                    <option key={item._id || item.name} value={item._id || item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              ) : (
                row.name
              )
          },
          {
            key: 'qty',
            label: 'Qty',
            render: (row) =>
              editingPurchaseId === row._id ? (
                <input
                  className="table-input small"
                  min="0.001"
                  step="0.001"
                  type="number"
                  value={draftPurchase.qty}
                  onChange={(event) => setDraftPurchase((current) => ({ ...current, qty: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                />
              ) : (
                row.qty
              )
          },
          {
            key: 'unit',
            label: 'Unit',
            render: (row) =>
              editingPurchaseId === row._id ? (
                <select
                  className="table-input small"
                  value={draftPurchase.unit}
                  onChange={(event) => setDraftPurchase((current) => ({ ...current, unit: event.target.value }))}
                  onClick={(event) => event.stopPropagation()}
                >
                  <option>KGS</option>
                  <option>TRAYS</option>
                  <option>NOS</option>
                  <option>PCS</option>
                </select>
              ) : (
                row.unit
              )
          },
          {
            key: 'actions',
            label: '',
            render: (row) =>
              editingPurchaseId === row._id ? (
                <div className="edit-actions" onClick={(event) => event.stopPropagation()}>
                  <button className="save-button" onClick={savePurchase}>
                    Save
                  </button>
                  <button className="cancel-button" onClick={() => setEditingPurchaseId('')}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="edit-actions" onClick={(event) => event.stopPropagation()}>
                  <button className="edit-button compact" onClick={() => startEdit(row)}>
                    Edit
                  </button>
                  <button className="delete-button" onClick={() => deletePurchase(row)}>
                    Delete
                  </button>
                </div>
              )
          }
        ]}
        rows={filteredPurchases}
      />
    </Page>
  );
}

function StockStatusBadge({ status }) {
  return <span className={`stock-status ${String(status).toLowerCase()}`}>{status}</span>;
}

function StockBalancePage({ shop }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const stockRows = getStockRows(shop);
  const filteredStockRows = filterRows(stockRows, { search, status });
  const stockColumns = [
    { key: 'name', label: 'Name' },
    { key: 'purchased', label: 'Purchased' },
    { key: 'sold', label: 'Sold' },
    { key: 'missing', label: 'Missing' },
    { key: 'available', label: 'Available' },
    { key: 'unit', label: 'Unit' },
    { key: 'stockValue', label: 'Value' },
    { key: 'status', label: 'Status' }
  ];

  return (
    <Page title="Stock Balance" pageId="stock-balance">
      <ReportToolbar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        statusOptions={['Critical', 'Low', 'Good']}
        onExport={() => exportCsv(`${shop.name}-stock-balance.csv`, stockColumns, filteredStockRows)}
      />
      <DataTable
        variant="stock-balance"
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'purchased', label: 'Purchased' },
          { key: 'sold', label: 'Sold' },
          { key: 'missing', label: 'Missing' },
          { key: 'available', label: 'Available' },
          { key: 'unit', label: 'Unit' },
          { key: 'stockValue', label: 'Value' },
          { key: 'status', label: 'Status', render: (row) => <StockStatusBadge status={row.status} /> }
        ]}
        rows={filteredStockRows}
      />
    </Page>
  );
}

function LowStockPage({ shop }) {
  const lowStockRows = getLowStockRows(shop);

  return (
    <Page title="Low Stock Alerts" pageId="low-stock">
      {lowStockRows.length ? (
        <div className="stock-alert-grid">
          {lowStockRows.map((row) => (
            <article className={`stock-alert-card ${String(row.status).toLowerCase()}`} key={row.name}>
              <div className="stock-alert-head">
                <strong>{row.name}</strong>
                <StockStatusBadge status={row.status} />
              </div>
              <div className="stock-alert-metrics">
                <span>
                  Available
                  <strong>
                    {row.available} {row.unit}
                  </strong>
                </span>
                <span>
                  Reorder level
                  <strong>
                    {row.reorderLevel} {row.unit}
                  </strong>
                </span>
                <span>
                  Suggested purchase
                  <strong>
                    {row.suggestedPurchase} {row.unit}
                  </strong>
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>All items are above reorder level.</strong>
          <span>No low stock alerts for this shop right now.</span>
        </div>
      )}
    </Page>
  );
}

function DailySalesPage({ shop }) {
  const availableDates = Object.keys(shop.dailySalesByDate || {}).sort((a, b) => dateSortValue(b) - dateSortValue(a));
  const [selectedDate, setSelectedDate] = useState(availableDates[0] || dates[0]);

  useEffect(() => {
    if (availableDates.length && !availableDates.includes(selectedDate)) {
      setSelectedDate(availableDates[0]);
    }
  }, [availableDates, selectedDate]);

  return (
    <Page title="Daily Sales" pageId="daily-sales">
      <DateSelect value={selectedDate} onChange={setSelectedDate} options={availableDates.length ? availableDates : dates} />
      <DataTable
        variant="daily-sales"
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'qty', label: 'Qty' },
          { key: 'total', label: 'Total' },
          { key: 'count', label: 'Count' }
        ]}
        rows={shop.dailySalesByDate[selectedDate] || []}
      />
    </Page>
  );
}

function MissingStockPage({ shop }) {
  const [search, setSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const availableDates = uniqueValues(shop.missingStock, 'date').sort((a, b) => dateSortValue(b) - dateSortValue(a));
  const filteredMissingStock = filterRows(shop.missingStock, { search, date: selectedDate });
  const missingColumns = [
    { key: 'date', label: 'Date' },
    { key: 'name', label: 'Name' },
    { key: 'missing', label: 'Missing' },
    { key: 'loss', label: 'Loss' },
    { key: 'unit', label: 'Unit' }
  ];

  return (
    <Page title="Missing Stock" pageId="missing-stock">
      <ReportToolbar
        search={search}
        onSearchChange={setSearch}
        date={selectedDate}
        onDateChange={setSelectedDate}
        dateOptions={availableDates}
        onExport={() => exportCsv(`${shop.name}-missing-stock.csv`, missingColumns, filteredMissingStock)}
      />
      <DataTable
        variant="missing-stock"
        columns={[
          { key: 'date', label: 'Date' },
          { key: 'name', label: 'Name' },
          { key: 'missing', label: 'Missing' },
          { key: 'loss', label: 'Loss' },
          { key: 'unit', label: 'Unit' }
        ]}
        rows={filteredMissingStock}
      />
    </Page>
  );
}

function Page({ title, pageId, children }) {
  const detail = pageDetails[pageId] || {};

  return (
    <section className="page-section" key={pageId}>
      <div className="page-title-row">
        <div>
          <span className="eyebrow">
            <Wheat size={15} />
            {detail.eyebrow}
          </span>
          <h1>{title}</h1>
          <p>{detail.description}</p>
        </div>
        <div className="mini-card">
          <span>Owner view</span>
          <strong>June 2026</strong>
        </div>
      </div>
      {children}
    </section>
  );
}

function StatsPanel({ selectedShop }) {
  const stats = [
    { label: 'Today sales', value: selectedShop.todaySales, tone: 'green', icon: IndianRupee },
    { label: 'Bills recorded', value: selectedShop.bills, tone: 'amber', icon: ReceiptText },
    { label: 'Top item', value: selectedShop.topItem, tone: 'coral', icon: Sparkles },
    { label: 'Stock loss', value: selectedShop.stockLoss, tone: 'blue', icon: TrendingDown }
  ];

  return (
    <section className="stats-grid" aria-label="Dashboard highlights">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <article className={`stat-card ${stat.tone}`} key={stat.label}>
            <div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
            <Icon size={24} />
          </article>
        );
      })}
    </section>
  );
}

function DashboardCharts({ selectedShop }) {
  const salesRows = [...(selectedShop.salesSummary || [])].slice(0, 7).reverse();
  const latestDate = Object.keys(selectedShop.dailySalesByDate || {}).sort((a, b) => dateSortValue(b) - dateSortValue(a))[0];
  const productRows = [...(selectedShop.dailySalesByDate?.[latestDate] || [])]
    .sort((a, b) => parseNumber(b.total) - parseNumber(a.total))
    .slice(0, 5);
  const stockRows = getStockRows(selectedShop);
  const stockCounts = stockRows.reduce(
    (counts, row) => ({
      ...counts,
      [row.status]: (counts[row.status] || 0) + 1
    }),
    { Critical: 0, Low: 0, Good: 0 }
  );
  const maxSale = Math.max(...salesRows.map((row) => parseNumber(row.amount)), 1);
  const maxProduct = Math.max(...productRows.map((row) => parseNumber(row.total)), 1);
  const maxStockCount = Math.max(...Object.values(stockCounts), 1);

  return (
    <section className="chart-grid" aria-label="Dashboard charts">
      <article className="chart-card">
        <div className="chart-head">
          <span>Sales trend</span>
          <strong>Last 7 days</strong>
        </div>
        <div className="bar-chart">
          {salesRows.map((row) => (
            <div className="bar-row" key={row.date}>
              <span>{row.date}</span>
              <div className="bar-track">
                <i style={{ width: `${Math.max((parseNumber(row.amount) / maxSale) * 100, 8)}%` }} />
              </div>
              <strong>{row.amount}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="chart-card">
        <div className="chart-head">
          <span>Top products</span>
          <strong>{latestDate || 'Current'}</strong>
        </div>
        <div className="bar-chart">
          {productRows.map((row) => (
            <div className="bar-row" key={row.name}>
              <span>{row.name}</span>
              <div className="bar-track coral">
                <i style={{ width: `${Math.max((parseNumber(row.total) / maxProduct) * 100, 8)}%` }} />
              </div>
              <strong>{row.total}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="chart-card compact-chart">
        <div className="chart-head">
          <span>Stock status</span>
          <strong>{stockRows.length} items</strong>
        </div>
        <div className="status-chart">
          {Object.entries(stockCounts).map(([status, count]) => (
            <div className="status-row" key={status}>
              <StockStatusBadge status={status} />
              <div className="bar-track status">
                <i style={{ width: `${Math.max((count / maxStockCount) * 100, count ? 12 : 0)}%` }} />
              </div>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function DashboardPage({ selectedShop }) {
  const detail = pageDetails.dashboard;
  const formattedShopId = selectedShop.mongoId || selectedShop.id.replace('-', '_').toUpperCase();

  return (
    <section className="dashboard-overview">
      <div className="page-title-row">
        <div>
          <span className="eyebrow">
            <LayoutDashboard size={15} />
            {detail.eyebrow}
          </span>
          <h1>Dashboard</h1>
          <p>{detail.description}</p>
        </div>
        <div className="mini-card">
          <span>Owner view</span>
          <strong>June 2026</strong>
        </div>
      </div>
      <StatsPanel selectedShop={selectedShop} />
      <DashboardCharts selectedShop={selectedShop} />

      {/* --- AI Analytics Layout --- */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '32px' }}>

        {/* 1. High-Priority Stock Alerts at the top (Full Width) */}
        <div style={{ width: '100%' }}>
          <MissingStockInsights shopId={formattedShopId} />
        </div>

        {/* 2. Side-by-side Grid for Weekly Summary & Restock Predictions */}
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'stretch' }}>

          <div style={{ flex: '1 1 500px', minWidth: '350px' }}>
            <MLInsights shopId={formattedShopId} />
          </div>

          <div style={{ flex: '1 1 350px', minWidth: '300px' }}>
            <RestockPredictions shopId={formattedShopId} />
          </div>

        </div>
      </div>
      {/* --- End AI Analytics Layout --- */}

    </section>
  );
}
function App() {
  const [currentPage, setCurrentPage] = useState('shops');
  const [selectedShopId, setSelectedShopId] = useState('aviva-chickens');
  const [shops, setShops] = useState(shopBranches);
  const [shopDataById, setShopDataById] = useState(() =>
    Object.fromEntries(shopBranches.map((shop) => [shop.id, shop]))
  );
  const [itemRowsByShop, setItemRowsByShop] = useState(() =>
    Object.fromEntries(shopBranches.map((shop) => [shop.id, shop.items]))
  );
  const [isLoadingShop, setIsLoadingShop] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    api
      .getShops()
      .then((apiShops) => {
        if (!apiShops.length) {
          return;
        }

        const displayShops = apiShops.map((shop) => toDisplayShop(shop));

        setShops(displayShops);
        setSelectedShopId(displayShops.find((shop) => shop.name === 'AVIVA CHICKENS')?.id || displayShops[0].id);
        setApiError('');
      })
      .catch(() => {
        setApiError('Backend is offline, showing sample data.');
      });
  }, []);

  const selectedShop = shopDataById[selectedShopId] || shops.find((shop) => shop.id === selectedShopId) || shops[0];
  const itemRows = itemRowsByShop[selectedShop.id] || selectedShop.items;
  const setCurrentShopItems = (updater) => {
    setItemRowsByShop((currentRows) => ({
      ...currentRows,
      [selectedShop.id]: typeof updater === 'function' ? updater(currentRows[selectedShop.id]) : updater
    }));
  };

  const loadShopDetails = async (shop) => {
    if (shop?.mongoId) {
      const [items, sales, purchases, missingStock, summary, stockBalance, lowStock] = await Promise.all([
        api.getItems(shop.mongoId),
        api.getSales(shop.mongoId),
        api.getPurchases(shop.mongoId),
        api.getMissingStock(shop.mongoId),
        api.getSummary(shop.mongoId),
        api.getStockBalance(shop.mongoId),
        api.getLowStock(shop.mongoId)
      ]);
      const displayShop = toDisplayShop(shop, { items, sales, purchases, missingStock, summary, stockBalance, lowStock });

      setShopDataById((currentData) => ({
        ...currentData,
        [displayShop.id]: displayShop
      }));
      setItemRowsByShop((currentRows) => ({
        ...currentRows,
        [displayShop.id]: displayShop.items
      }));
      setApiError('');
      return displayShop;
    }

    return shop;
  };

  const openShop = async (shopId) => {
    setSelectedShopId(shopId);
    setIsLoadingShop(true);

    const shop = shops.find((currentShop) => currentShop.id === shopId);

    try {
      await loadShopDetails(shop);
    } catch (error) {
      setApiError(error.message);
    }

    setCurrentPage('dashboard');
    setIsLoadingShop(false);
  };

  const refreshSelectedShop = async () => {
    const shop = shops.find((currentShop) => currentShop.id === selectedShop.id) || selectedShop;
    await loadShopDetails(shop);
  };

  const page = useMemo(
    () =>
      ({
        shops: <ShopDirectoryPage shops={shops} onOpenShop={openShop} apiError={apiError} isLoading={isLoadingShop} />,
        dashboard: <DashboardPage selectedShop={selectedShop} />,
        'add-sale': <AddSalePage shop={selectedShop} itemRows={itemRows} onSaleCreated={refreshSelectedShop} />,
        'add-purchase': <AddPurchasePage shop={selectedShop} itemRows={itemRows} onPurchaseCreated={refreshSelectedShop} />,
        'all-sales': <AllSalesPage shop={selectedShop} itemRows={itemRows} onDataChanged={refreshSelectedShop} />,
        summary: <SalesSummaryPage shop={selectedShop} />,
        items: <ItemsPage shop={selectedShop} itemRows={itemRows} setItemRows={setCurrentShopItems} />,
        purchases: <PurchasesPage shop={selectedShop} itemRows={itemRows} onDataChanged={refreshSelectedShop} />,
        'stock-balance': <StockBalancePage shop={selectedShop} />,
        'low-stock': <LowStockPage shop={selectedShop} />,
        'daily-sales': <DailySalesPage shop={selectedShop} />,
        'missing-stock': <MissingStockPage shop={selectedShop} />
      })[currentPage],
    [currentPage, selectedShop, itemRows]
  );

  return (
    <main className="app-shell">
      {currentPage === 'shops' ? (
        page
      ) : (
        <>
          <Header currentPage={currentPage} onNavigate={setCurrentPage} selectedShop={selectedShop} />
          <ShopDetailBar shop={selectedShop} onBack={() => setCurrentPage('shops')} />
          {page}
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
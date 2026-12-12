export type QuoteDocType = 'Tax Invoice' | 'Quotation';

export interface QuoteLineItem {
  id: string;
  itemName: string;
  hsnSac: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  cgstRate: number;
  sgstRate: number;
}

export interface QuoteRecord {
  id: string;
  docType: QuoteDocType;
  copyLabel: string;
  billNo: string;
  date: string;
  time: string;
  // Company details
  companyName: string;
  companyTagline: string;
  companyAddress: string;
  companyPhone: string;
  companyGstin: string;
  companyEmail: string;
  // Customer details
  customerName: string;
  customerAddress: string;
  customerMobile: string;
  customerGstin: string;
  // Transportation details
  transportName: string;
  vehicleNumber: string;
  deliveryDate: string;
  deliveryLocation: string;
  // Line items
  items: QuoteLineItem[];
  // Summary & payment
  advance: number;
  previousBalance: number;
  paymentMode: string;
  // Bank details
  bankName: string;
  accountNo: string;
  accountHolderName: string;
  ifscCode: string;
  branch: string;
  // Terms
  terms: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CalculatedLineItem extends QuoteLineItem {
  taxableAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  amount: number;
}

export interface QuoteTotals {
  items: CalculatedLineItem[];
  totalTaxable: number;
  totalCgst: number;
  totalSgst: number;
  subTotal: number;
  grandTotal: number;
  balance: number;
  currentBalance: number;
  avgCgstRate: number;
  avgSgstRate: number;
  amountInWords: string;
}

const QUOTES_STORAGE_KEY = 's4s_quotes_v1';
const SAMPLE_RESTORED_KEY = 's4s_sample_restored_v2';

export const DEFAULT_TERMS: string[] = [
  'Goods once sold will not be taken back or exchanged.',
  'Subject to Coimbatore jurisdiction only.',
  'Our responsibility ceases after the goods leave our premise.',
  'Interest @18% will be charged on the bill not paid within stipulated time.',
];

export const DEFAULT_COMPANY_INFO = {
  companyName: 'S FOUR S ENGINEERING',
  companyTagline: 'CRANES & HOISTS',
  companyAddress: '43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru, Coimbatore - 641 029.',
  companyPhone: '+91 99448 24727, 97902 61637',
  companyGstin: '33JNXPK8507B1ZN',
  companyEmail: 'info@s4sengineering.com',
  bankName: 'STATE BANK OF INDIA',
  accountNo: '44678207054',
  accountHolderName: 'S FOUR S ENGINEERING',
  ifscCode: 'SBIN0011061',
  branch: 'SARAVANAMPATTY',
};

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `q_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function round2(n: number): number {
  return Math.round((Number.isFinite(n) ? n : 0) * 100) / 100;
}

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seven' + 'ty', 'Eighty', 'Ninety'];

function twoDigitsToWords(n: number): string {
  if (n < 20) return ONES[n];
  const tensDigit = Math.floor(n / 10);
  const onesDigit = n % 10;
  return onesDigit ? `${TENS[tensDigit]} ${ONES[onesDigit]}` : TENS[tensDigit];
}

function threeDigitsToWords(n: number): string {
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  const parts: string[] = [];
  if (hundreds > 0) parts.push(`${ONES[hundreds]} Hundred`);
  if (rem > 0) parts.push(twoDigitsToWords(rem));
  return parts.join(' ');
}

export function numberToIndianWords(amount: number): string {
  const rounded = Math.round(Math.max(0, amount));
  if (rounded === 0) return 'Zero Rupees Only';

  let num = rounded;
  const parts: string[] = [];

  const crore = Math.floor(num / 10000000);
  if (crore > 0) {
    parts.push(`${threeDigitsToWords(crore)} Crore`);
    num %= 10000000;
  }

  const lakh = Math.floor(num / 100000);
  if (lakh > 0) {
    parts.push(`${twoDigitsToWords(lakh)} Lakh`);
    num %= 100000;
  }

  const thousand = Math.floor(num / 1000);
  if (thousand > 0) {
    parts.push(`${twoDigitsToWords(thousand)} Thousand`);
    num %= 1000;
  }

  if (num > 0) {
    parts.push(threeDigitsToWords(num));
  }

  return `${parts.join(' ')} Rupees Only`;
}

export function calculateQuoteTotals(quote: QuoteRecord): QuoteTotals {
  const calculatedItems: CalculatedLineItem[] = quote.items.map((item) => {
    const qty = Number(item.quantity) || 0;
    const rate = Number(item.pricePerUnit) || 0;
    const cgstRate = Number(item.cgstRate) || 0;
    const sgstRate = Number(item.sgstRate) || 0;

    const taxableAmount = round2(qty * rate);
    const cgstAmount = round2((taxableAmount * cgstRate) / 100);
    const sgstAmount = round2((taxableAmount * sgstRate) / 100);
    const amount = round2(taxableAmount + cgstAmount + sgstAmount);

    return {
      ...item,
      taxableAmount,
      cgstAmount,
      sgstAmount,
      amount,
    };
  });

  const totalTaxable = round2(calculatedItems.reduce((sum, i) => sum + i.taxableAmount, 0));
  const totalCgst = round2(calculatedItems.reduce((sum, i) => sum + i.cgstAmount, 0));
  const totalSgst = round2(calculatedItems.reduce((sum, i) => sum + i.sgstAmount, 0));
  const subTotal = round2(calculatedItems.reduce((sum, i) => sum + i.amount, 0));
  const grandTotal = subTotal;
  const advance = round2(Number(quote.advance) || 0);
  const previousBalance = round2(Number(quote.previousBalance) || 0);
  const balance = round2(grandTotal - advance);
  const currentBalance = round2(previousBalance + balance);

  const avgCgstRate = totalTaxable > 0 ? round2((totalCgst / totalTaxable) * 100) : 9;
  const avgSgstRate = totalTaxable > 0 ? round2((totalSgst / totalTaxable) * 100) : 9;

  return {
    items: calculatedItems,
    totalTaxable,
    totalCgst,
    totalSgst,
    subTotal,
    grandTotal,
    balance,
    currentBalance,
    avgCgstRate,
    avgSgstRate,
    amountInWords: numberToIndianWords(grandTotal),
  };
}

export function formatCurrency(value: number): string {
  return (Number.isFinite(value) ? value : 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatTodayDate(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export function createEmptyQuote(billNo = '1'): QuoteRecord {
  const now = new Date().toISOString();
  return {
    id: createId(),
    docType: 'Tax Invoice',
    copyLabel: 'ORIGINAL FOR RECIPIENT',
    billNo,
    date: formatTodayDate(),
    time: '',
    ...DEFAULT_COMPANY_INFO,
    customerName: '',
    customerAddress: '',
    customerMobile: '',
    customerGstin: '',
    transportName: '',
    vehicleNumber: '',
    deliveryDate: '',
    deliveryLocation: '',
    items: [
      {
        id: createId(),
        itemName: '',
        hsnSac: '',
        quantity: 1,
        unit: 'Nos',
        pricePerUnit: 0,
        cgstRate: 9,
        sgstRate: 9,
      },
    ],
    advance: 0,
    previousBalance: 0,
    paymentMode: 'S FOUR S ENGINEERING',
    terms: [...DEFAULT_TERMS],
    createdAt: now,
    updatedAt: now,
  };
}

function createSeedQuotes(): QuoteRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'seed-bill-12',
      docType: 'Tax Invoice',
      copyLabel: 'ORIGINAL FOR RECIPIENT',
      billNo: '12',
      date: '12.10.2026',
      time: '',
      ...DEFAULT_COMPANY_INFO,
      customerName: 'MAESTRO ENGINEERS',
      customerAddress: 'S.F. NO: 39192-1, West Arasur, Coimbatore - 641 407.',
      customerMobile: '98428 34685, 99439 7490',
      customerGstin: '33AATFM6994L1ZA',
      transportName: '',
      vehicleNumber: '',
      deliveryDate: '',
      deliveryLocation: '',
      items: [
        {
          id: 'item-1',
          itemName: '16C X1.5 Benan Cable 6mtr',
          hsnSac: '85365090',
          quantity: 6,
          unit: 'Mtr',
          pricePerUnit: 865,
          cgstRate: 9,
          sgstRate: 9,
        },
        {
          id: 'item-2',
          itemName: '16 pin Connector',
          hsnSac: '85365090',
          quantity: 1,
          unit: 'Nos',
          pricePerUnit: 1850,
          cgstRate: 9,
          sgstRate: 9,
        },
        {
          id: 'item-3',
          itemName: 'Cable Trolley',
          hsnSac: '8431',
          quantity: 2,
          unit: 'Nos',
          pricePerUnit: 365,
          cgstRate: 9,
          sgstRate: 9,
        },
        {
          id: 'item-4',
          itemName: 'Single Speed Element',
          hsnSac: '8536',
          quantity: 6,
          unit: 'Nos',
          pricePerUnit: 85,
          cgstRate: 9,
          sgstRate: 9,
        },
        {
          id: 'item-5',
          itemName: 'Service Charge',
          hsnSac: '9987',
          quantity: 1,
          unit: 'Service',
          pricePerUnit: 2500,
          cgstRate: 0,
          sgstRate: 0,
        },
      ],
      advance: 0,
      previousBalance: 0,
      paymentMode: 'S FOUR S ENGINEERING',
      terms: [...DEFAULT_TERMS],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-quote-101',
      docType: 'Quotation',
      copyLabel: 'CUSTOMER COPY',
      billNo: '101',
      date: formatTodayDate(),
      time: '',
      ...DEFAULT_COMPANY_INFO,
      customerName: 'COIMBATORE PRECISION WORKS',
      customerAddress: 'Plot 18, SIDCO Industrial Estate, Kurichi, Coimbatore - 641 021.',
      customerMobile: '98422 55110',
      customerGstin: '33AAACC1234D1Z5',
      transportName: 'Sri Murugan Transports',
      vehicleNumber: 'TN 38 AX 4521',
      deliveryDate: '',
      deliveryLocation: 'Kurichi, Coimbatore',
      items: [
        {
          id: 'q-item-1',
          itemName: '5 Ton Single Girder EOT Crane (Span 12m, Lift 6m)',
          hsnSac: '84261100',
          quantity: 1,
          unit: 'Set',
          pricePerUnit: 425000,
          cgstRate: 9,
          sgstRate: 9,
        },
        {
          id: 'q-item-2',
          itemName: '5 Ton Electric Wire Rope Hoist with VFD Control',
          hsnSac: '84251100',
          quantity: 1,
          unit: 'Nos',
          pricePerUnit: 115000,
          cgstRate: 9,
          sgstRate: 9,
        },
        {
          id: 'q-item-3',
          itemName: 'Erection, Commissioning & Load Testing',
          hsnSac: '998739',
          quantity: 1,
          unit: 'Service',
          pricePerUnit: 25000,
          cgstRate: 9,
          sgstRate: 9,
        },
      ],
      advance: 150000,
      previousBalance: 0,
      paymentMode: 'NEFT / RTGS',
      terms: [...DEFAULT_TERMS],
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export function getQuotes(): QuoteRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(QUOTES_STORAGE_KEY);
    const restoredFlag = window.localStorage.getItem(SAMPLE_RESTORED_KEY);
    if (!raw) {
      const seeded = createSeedQuotes();
      window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(seeded));
      window.localStorage.setItem(SAMPLE_RESTORED_KEY, '1');
      return seeded;
    }
    const parsed = JSON.parse(raw) as QuoteRecord[];
    const list = Array.isArray(parsed) ? parsed : [];
    if (list.length === 0 && !restoredFlag) {
      const seeded = createSeedQuotes();
      window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(seeded));
      window.localStorage.setItem(SAMPLE_RESTORED_KEY, '1');
      return seeded;
    }
    return list;
  } catch {
    return [];
  }
}

export function restoreSampleQuotes(): QuoteRecord[] {
  const existing = getQuotes();
  const seeds = createSeedQuotes();
  const existingIds = new Set(existing.map((q) => q.id));
  const missingSeeds = seeds.filter((s) => !existingIds.has(s.id));
  const nextList = missingSeeds.length > 0 ? [...missingSeeds, ...existing] : existing;
  saveQuotesList(nextList);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(SAMPLE_RESTORED_KEY, '1');
  }
  return nextList;
}

export function saveQuotesList(quotes: QuoteRecord[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(quotes));
}

export function saveQuote(quote: QuoteRecord): QuoteRecord[] {
  const existing = getQuotes();
  const now = new Date().toISOString();
  const idx = existing.findIndex((q) => q.id === quote.id);
  const updatedRecord: QuoteRecord = {
    ...quote,
    createdAt: quote.createdAt || now,
    updatedAt: now,
  };

  let nextList: QuoteRecord[];
  if (idx >= 0) {
    nextList = [...existing];
    nextList[idx] = updatedRecord;
  } else {
    nextList = [updatedRecord, ...existing];
  }
  saveQuotesList(nextList);
  return nextList;
}

export function deleteQuote(id: string): QuoteRecord[] {
  const nextList = getQuotes().filter((q) => q.id !== id);
  saveQuotesList(nextList);
  return nextList;
}

export function getNextBillNo(quotes: QuoteRecord[]): string {
  const numericBills = quotes
    .map((q) => parseInt(q.billNo, 10))
    .filter((n) => Number.isFinite(n));
  const maxBill = numericBills.length > 0 ? Math.max(...numericBills) : 0;
  return String(maxBill + 1);
}

export function duplicateQuote(quote: QuoteRecord): QuoteRecord[] {
  const current = getQuotes();
  const now = new Date().toISOString();
  const copy: QuoteRecord = {
    ...quote,
    id: createId(),
    billNo: getNextBillNo(current),
    date: formatTodayDate(),
    items: quote.items.map((item) => ({ ...item, id: createId() })),
    createdAt: now,
    updatedAt: now,
  };
  const nextList = [copy, ...current];
  saveQuotesList(nextList);
  return nextList;
}

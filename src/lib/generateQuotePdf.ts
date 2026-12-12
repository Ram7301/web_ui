'use client';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  QuoteRecord,
  calculateQuoteTotals,
  formatCurrency,
} from './quotes';

const NAVY: [number, number, number] = [10, 75, 143];
const BORDER_GRAY: [number, number, number] = [120, 130, 145];
const TEXT_DARK: [number, number, number] = [20, 24, 32];
const WHITE: [number, number, number] = [255, 255, 255];

let cachedLogoDataUrl: string | null = null;

async function loadLogoDataUrl(): Promise<string | null> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const res = await fetch('/icon-192x192.png');
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    cachedLogoDataUrl = dataUrl;
    return dataUrl;
  } catch {
    return null;
  }
}

function drawBoxedHeader(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  align: 'left' | 'center' | 'right' = 'left'
) {
  doc.setFillColor(...NAVY);
  doc.setDrawColor(...NAVY);
  doc.rect(x, y, w, h, 'FD');
  doc.setTextColor(...WHITE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  const textY = y + h / 2 + 1;
  if (align === 'center') {
    doc.text(label, x + w / 2, textY, { align: 'center' });
  } else if (align === 'right') {
    doc.text(label, x + w - 2.5, textY, { align: 'right' });
  } else {
    doc.text(label, x + 2.5, textY);
  }
}

export async function buildQuotePdf(quote: QuoteRecord): Promise<jsPDF> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 10;
  const contentW = pageWidth - margin * 2;
  const totals = calculateQuoteTotals(quote);
  const logoDataUrl = await loadLogoDataUrl();

  let y = 10;

  // Top title row: Document Type centered + Copy Label right
  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(quote.docType, pageWidth / 2, y + 3, { align: 'center' });

  if (quote.copyLabel?.trim()) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(90, 95, 105);
    doc.text(quote.copyLabel.trim(), pageWidth - margin, y + 3, {
      align: 'right',
    });
  }

  y += 6;

  // Outer company header box
  const headerH = 29;
  doc.setDrawColor(...BORDER_GRAY);
  doc.setLineWidth(0.35);
  doc.rect(margin, y, contentW, headerH, 'S');

  // Logo on left
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, 'PNG', margin + 10, y + 3, 18, 18);
  } else {
    doc.setFillColor(...NAVY);
    doc.rect(margin + 10, y + 3, 18, 18, 'F');
    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('S4S', margin + 19, y + 13.5, { align: 'center' });
  }
  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.text(quote.companyTagline || 'CRANES & HOISTS', margin + 19, y + 25.2, {
    align: 'center',
  });

  // Company title & details on right
  const rightCenterX = margin + 36 + (contentW - 36) / 2;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(quote.companyName || 'S FOUR S ENGINEERING', rightCenterX, y + 8.5, {
    align: 'center',
  });

  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(quote.companyAddress, rightCenterX, y + 14, {
    align: 'center',
    maxWidth: contentW - 42,
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.text(
    `Cell: ${quote.companyPhone}  |  GSTIN: ${quote.companyGstin}`,
    rightCenterX,
    y + 20.5,
    { align: 'center' }
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`E-mail: ${quote.companyEmail}`, rightCenterX, y + 25.5, {
    align: 'center',
  });

  y += headerH;

  // 3-column Info strip (Bill No | Transportation Details | Invoice Details)
  const col1W = 66;
  const col2W = 72;
  const col3W = contentW - col1W - col2W;
  const stripHeaderH = 6.5;
  const stripBodyH = 29;

  drawBoxedHeader(
    doc,
    margin,
    y,
    col1W,
    stripHeaderH,
    `${quote.docType === 'Quotation' ? 'Quote No' : 'Bill No'}: ${quote.billNo}`
  );
  drawBoxedHeader(doc, margin + col1W, y, col2W, stripHeaderH, 'Transportation Details');
  drawBoxedHeader(
    doc,
    margin + col1W + col2W,
    y,
    col3W,
    stripHeaderH,
    quote.docType === 'Quotation' ? 'Quotation Details' : 'Invoice Details',
    'right'
  );

  y += stripHeaderH;

  // Borders for the 3 info body boxes
  doc.setDrawColor(...BORDER_GRAY);
  doc.setLineWidth(0.35);
  doc.rect(margin, y, col1W, stripBodyH, 'S');
  doc.rect(margin + col1W, y, col2W, stripBodyH, 'S');
  doc.rect(margin + col1W + col2W, y, col3W, stripBodyH, 'S');

  // Column 1: Customer "To:" details
  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('To:', margin + 2.5, y + 4.5);

  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  const custNameLines = doc.splitTextToSize(quote.customerName || '-', col1W - 5);
  doc.text(custNameLines, margin + 4, y + 9.2);

  let custY = y + 9.2 + custNameLines.length * 3.8;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  if (quote.customerAddress) {
    const addrLines = doc.splitTextToSize(quote.customerAddress, col1W - 5);
    doc.text(addrLines, margin + 4, custY);
    custY += addrLines.length * 3.3;
  }
  if (quote.customerMobile) {
    doc.text(`Mobile: ${quote.customerMobile}`, margin + 4, Math.min(custY + 0.5, y + 23));
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...NAVY);
  doc.text(`GSTIN: ${quote.customerGstin || '-'}`, margin + 2.5, y + stripBodyH - 2);

  // Column 2: Transportation details
  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  const txX = margin + col1W + 2.5;
  doc.text(`Transport Name: ${quote.transportName || ''}`, txX, y + 5);
  doc.text(`Vehicle Number: ${quote.vehicleNumber || ''}`, txX, y + 11.5);
  doc.text(`Delivery Date: ${quote.deliveryDate || ''}`, txX, y + 18);
  doc.text(`Delivery Location: ${quote.deliveryLocation || ''}`, txX, y + 24.5, {
    maxWidth: col2W - 5,
  });

  // Column 3: Date & Time
  const invX = margin + col1W + col2W + 2.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text(`Date: ${quote.date || ''}`, invX, y + 9);
  doc.text(`Time: ${quote.time || ''}`, invX, y + 15);

  y += stripBodyH + 3;

  // Line items table
  const tableBody = totals.items.map((item, idx) => [
    String(idx + 1),
    item.itemName || '-',
    item.hsnSac || '',
    String(item.quantity),
    item.unit || '',
    formatCurrency(item.pricePerUnit),
    formatCurrency(item.taxableAmount),
    formatCurrency(item.cgstAmount),
    formatCurrency(item.sgstAmount),
    formatCurrency(item.amount),
  ]);

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    tableWidth: contentW,
    theme: 'grid',
    head: [
      [
        '#',
        'Item Name',
        'HSN/\nSAC',
        'Quantity',
        'Unit',
        'Price / Unit',
        'Taxable\nAmount',
        'CGST',
        'SGST',
        'Amount',
      ],
    ],
    body: tableBody,
    foot: [
      [
        '',
        'Total',
        '',
        '',
        '',
        '',
        formatCurrency(totals.totalTaxable),
        formatCurrency(totals.totalCgst),
        formatCurrency(totals.totalSgst),
        formatCurrency(totals.grandTotal),
      ],
    ],
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      textColor: TEXT_DARK,
      lineColor: BORDER_GRAY,
      lineWidth: 0.25,
      cellPadding: { top: 2.2, right: 1.8, bottom: 2.2, left: 1.8 },
      valign: 'middle',
    },
    headStyles: {
      fillColor: NAVY,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7.8,
      halign: 'center',
    },
    footStyles: {
      fillColor: WHITE,
      textColor: TEXT_DARK,
      fontStyle: 'bold',
      fontSize: 8.2,
    },
    columnStyles: {
      0: { cellWidth: 8, halign: 'center' },
      1: { cellWidth: 44, halign: 'left' },
      2: { cellWidth: 18, halign: 'center' },
      3: { cellWidth: 14, halign: 'center' },
      4: { cellWidth: 14, halign: 'center' },
      5: { cellWidth: 20, halign: 'right' },
      6: { cellWidth: 22, halign: 'right' },
      7: { cellWidth: 16, halign: 'right' },
      8: { cellWidth: 16, halign: 'right' },
      9: { cellWidth: 18, halign: 'right' },
    },
    didParseCell(data) {
      if (data.section === 'foot') {
        if (data.column.index === 1) data.cell.styles.halign = 'left';
        if (data.column.index >= 6) data.cell.styles.halign = 'right';
      }
    },
  });

  const lastTable = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
  y = (lastTable?.finalY ?? y + 40) + 2;

  // Check page break before lower summary + footer (~100mm needed)
  if (y + 102 > pageHeight - margin) {
    doc.addPage();
    y = margin;
  }

  // Two-column Summary section (Left: Tax Details + Words + Payment Mode | Right: Amounts)
  const leftSummaryW = 94;
  const rightSummaryW = contentW - leftSummaryW;

  // Left: Tax details mini-table
  const taxRowH = 6.5;
  doc.setDrawColor(...BORDER_GRAY);
  doc.setFontSize(8);

  const taxRows = [
    ['Tax details', `${totals.avgCgstRate.toFixed(1)}%`],
    ['CGST', formatCurrency(totals.totalCgst)],
    ['SGST', formatCurrency(totals.totalSgst)],
  ];
  taxRows.forEach(([label, val], idx) => {
    const ry = y + idx * taxRowH;
    doc.rect(margin, ry, leftSummaryW - 28, taxRowH, 'S');
    doc.rect(margin + leftSummaryW - 28, ry, 28, taxRowH, 'S');
    doc.setFont('helvetica', idx === 0 ? 'normal' : 'bold');
    doc.setTextColor(...TEXT_DARK);
    doc.text(label, margin + 2.5, ry + 4.5);
    doc.text(val, margin + leftSummaryW - 2.5, ry + 4.5, { align: 'right' });
  });

  // Right: Amounts box
  const amtX = margin + leftSummaryW;
  drawBoxedHeader(doc, amtX, y, rightSummaryW, taxRowH, 'Amounts');
  const amountRows: Array<[string, string, boolean]> = [
    ['Sub Total', formatCurrency(totals.subTotal), true],
    ['Total', formatCurrency(totals.grandTotal), true],
    ['Advance', formatCurrency(quote.advance), false],
    ['Balance', formatCurrency(totals.balance), false],
    ['Previous Balance', `Rs. ${formatCurrency(quote.previousBalance)}`, false],
    ['Current Balance', `Rs. ${formatCurrency(totals.currentBalance)}`, true],
  ];

  amountRows.forEach(([label, val, bold], idx) => {
    const ry = y + taxRowH + idx * 6.5;
    doc.rect(amtX, ry, rightSummaryW, 6.5, 'S');
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_DARK);
    doc.text(label, amtX + 2.5, ry + 4.5);
    doc.text(val, amtX + rightSummaryW - 2.5, ry + 4.5, { align: 'right' });
  });

  // Left: Amount in Words & Payment Mode below Tax details
  let leftY = y + taxRows.length * taxRowH + 5;
  drawBoxedHeader(
    doc,
    margin,
    leftY,
    leftSummaryW,
    6.5,
    `${quote.docType === 'Quotation' ? 'Quotation' : 'Invoice'} Amount in Words`,
    'center'
  );
  leftY += 6.5;
  doc.rect(margin, leftY, leftSummaryW, 9, 'S');
  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(totals.amountInWords, margin + 2.5, leftY + 5.5, {
    maxWidth: leftSummaryW - 5,
  });

  leftY += 11;
  drawBoxedHeader(doc, margin, leftY, leftSummaryW, 6.5, 'Payment Mode', 'center');
  leftY += 6.5;
  doc.rect(margin, leftY, leftSummaryW, 7.5, 'S');
  if (quote.paymentMode?.trim()) {
    doc.setTextColor(...TEXT_DARK);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(quote.paymentMode.trim(), margin + leftSummaryW / 2, leftY + 5, {
      align: 'center',
    });
  }

  y = Math.max(leftY + 10, y + taxRowH + amountRows.length * 6.5 + 3);

  // Bottom 3-Column Footer: Bank Details | Terms and Conditions | Authorized Signatory
  const fCol1W = 64;
  const fCol2W = 68;
  const fCol3W = contentW - fCol1W - fCol2W;
  const fHeadH = 6.5;
  const fBodyH = 38;

  drawBoxedHeader(doc, margin, y, fCol1W, fHeadH, 'Bank Details');
  drawBoxedHeader(doc, margin + fCol1W, y, fCol2W, fHeadH, 'Terms and Conditions');
  doc.setDrawColor(...BORDER_GRAY);
  doc.rect(margin + fCol1W + fCol2W, y, fCol3W, fHeadH + fBodyH, 'S');

  y += fHeadH;
  doc.rect(margin, y, fCol1W, fBodyH, 'S');
  doc.rect(margin + fCol1W, y, fCol2W, fBodyH, 'S');

  // Bank Details
  doc.setTextColor(...TEXT_DARK);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  const bankLines = [
    `BANK NAME : ${quote.bankName}`,
    `ACCOUNT NO : ${quote.accountNo}`,
    `ACCOUNT HOLDER NAME : ${quote.accountHolderName}`,
    `IFSC CODE : ${quote.ifscCode}`,
    `BRANCH : ${quote.branch}`,
  ];
  let bY = y + 5;
  bankLines.forEach((line) => {
    const wrapped = doc.splitTextToSize(line, fCol1W - 4);
    doc.text(wrapped, margin + 2, bY);
    bY += wrapped.length * 3.8 + 2.2;
  });

  // Terms and Conditions
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  let tY = y + 4.8;
  const termsToDraw = quote.terms.length > 0 ? quote.terms : [];
  termsToDraw.forEach((term, idx) => {
    const wrapped = doc.splitTextToSize(`${idx + 1}. ${term}`, fCol2W - 4);
    doc.text(wrapped, margin + fCol1W + 2, tY);
    tY += wrapped.length * 3.6 + 1.8;
  });

  // Signatory (leave blank area above for physical seal/stamp after print)
  const sigCenterX = margin + fCol1W + fCol2W + fCol3W / 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...TEXT_DARK);
  doc.text(`For ${quote.companyName || 'S FOUR S ENGINEERING'}`, sigCenterX, y - 0.5, {
    align: 'center',
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...TEXT_DARK);
  doc.text('Authorized Signatory', sigCenterX, y + fBodyH - 3.5, {
    align: 'center',
  });

  return doc;
}

export async function downloadQuotePdf(quote: QuoteRecord): Promise<void> {
  const doc = await buildQuotePdf(quote);
  const safeBill = (quote.billNo || quote.id).replace(/[^a-zA-Z0-9_-]+/g, '-');
  const prefix = quote.docType === 'Quotation' ? 'S-Four-S-Quotation' : 'S-Four-S-Tax-Invoice';
  doc.save(`${prefix}-${safeBill}.pdf`);
}

export async function getQuotePdfBlobUrl(quote: QuoteRecord): Promise<string> {
  const doc = await buildQuotePdf(quote);
  const blob = doc.output('blob');
  return URL.createObjectURL(blob);
}

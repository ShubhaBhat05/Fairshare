import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Group, ParticipantBalance, Expense, SettlementPayment } from '../types';
import { formatMoney } from './money';
import { SuggestedTransfer } from './settlement';

/**
 * Programmatically generates and directly downloads a professional PDF
 * financial report for any group, per Module 13 specification.
 */
export function generateGroupReportPDF(
  group: Group,
  balances: ParticipantBalance[],
  expenses: Expense[],
  suggestions: SuggestedTransfer[],
  settlements: SettlementPayment[]
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const currency = group.currency || 'INR ';
  const totalSpent = expenses.reduce((sum, e) => sum + e.totalAmount, 0);

  // 1. Header & Title Banner
  doc.setFillColor(15, 23, 42); // Deep midnight slate
  doc.rect(0, 0, 210, 32, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('EquiSplit AI — Official Financial Statement', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text(`Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`, 14, 22);
  doc.text('Certified Group Settlement Ledger & Audit Record', 14, 27);

  // 2. Group Meta Box
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, 38, 182, 24, 3, 3, 'F');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(group.name, 18, 46);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`Category: ${group.category}  |  Total Members: ${group.participants.length}  |  Currency: ${group.currency}`, 18, 52);
  
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(37, 99, 235);
  doc.text(`Total Expenditure: ${formatMoney(totalSpent, currency)}`, 18, 58);

  let currentY = 68;

  // 3. Table 1: Individual Participant Balances
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Participant Balances & Net Equity', 14, currentY);
  currentY += 4;

  const balanceRows = balances.map((b) => [
    b.name + (b.isGuest ? ' (Guest)' : ''),
    formatMoney(b.totalPaid, currency),
    formatMoney(b.totalShare, currency),
    b.netSettlementPaid !== 0 ? formatMoney(b.netSettlementPaid, currency) : '-',
    (b.netBalance > 0 ? '+' : '') + formatMoney(b.netBalance, currency),
    b.netBalance > 0.009 ? 'Receivable' : b.netBalance < -0.009 ? 'Owes' : 'Settled',
  ]);

  autoTable(doc, {
    startY: currentY,
    head: [['Participant', 'Total Paid', 'Expense Share', 'Settlements', 'Net Balance', 'Status']],
    body: balanceRows,
    theme: 'striped',
    headStyles: {
      fillColor: [37, 99, 235],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'right' },
      4: { halign: 'right', fontStyle: 'bold' },
      5: { halign: 'center' },
    },
    margin: { left: 14, right: 14 },
  });

  // @ts-ignore
  currentY = doc.lastAutoTable.finalY + 12;

  // 4. Table 2: Recommended Optimal Greedy Settlements
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Recommended Greedy Settlement Paths (Minimum Transfers)', 14, currentY);
  currentY += 4;

  const suggestionRows = suggestions.length > 0
    ? suggestions.map((s, idx) => [
        `#${idx + 1}`,
        s.fromName,
        s.toName,
        formatMoney(s.amount, currency),
        'Greedy Optimized',
      ])
    : [['-', 'All accounts settled', '-', `${currency}0.00`, 'Complete']];

  autoTable(doc, {
    startY: currentY,
    head: [['Ref', 'Debtor (Pays)', 'Receiver (Gets)', 'Transfer Amount', 'Algorithm Plan']],
    body: suggestionRows,
    theme: 'grid',
    headStyles: {
      fillColor: [16, 185, 129],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      3: { halign: 'right', fontStyle: 'bold' },
      4: { halign: 'center' },
    },
    margin: { left: 14, right: 14 },
  });

  // @ts-ignore
  currentY = doc.lastAutoTable.finalY + 12;

  // 5. Table 3: Recorded Group Expenses Log
  if (currentY > 230) {
    doc.addPage();
    currentY = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('3. Recorded Expenses Itemization', 14, currentY);
  currentY += 4;

  const expenseRows = expenses.map((e) => {
    const payer = group.participants.find((p) => p.id === e.payers[0]?.participantId);
    return [
      e.date,
      e.title,
      e.category,
      payer?.name || 'Someone',
      e.splitMethod,
      formatMoney(e.totalAmount, currency),
    ];
  });

  autoTable(doc, {
    startY: currentY,
    head: [['Date', 'Description', 'Category', 'Paid By', 'Split Rule', 'Total Amount']],
    body: expenseRows,
    theme: 'striped',
    headStyles: {
      fillColor: [79, 70, 229],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      5: { halign: 'right', fontStyle: 'bold' },
    },
    margin: { left: 14, right: 14 },
  });

  // Footer on all pages
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `EquiSplit AI Ledger  |  Page ${i} of ${pageCount}  |  Direct PDF Download`,
      14,
      290
    );
  }

  // Trigger immediate file download
  const cleanFilename = `${group.name.replace(/[^a-zA-Z0-9_-]/g, '_')}_Financial_Statement.pdf`;
  doc.save(cleanFilename);
}

/**
 * Generates and downloads a consolidated cross-group or filtered financial report PDF
 */
export function generateConsolidatedReportPDF(
  expenses: Expense[],
  groups: Group[],
  selectedGroupId: string = 'ALL'
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const totalSpent = expenses.reduce((sum, e) => sum + e.totalAmount, 0);
  const targetGroup = selectedGroupId !== 'ALL' ? groups.find((g) => g.id === selectedGroupId) : null;
  const title = targetGroup ? `${targetGroup.name} — Expense Summary` : 'Consolidated Portfolio Financial Report';

  // 1. Header Banner with vibrant styling
  doc.setFillColor(30, 27, 75); // Deep Indigo
  doc.rect(0, 0, 210, 32, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('EquiSplit AI — Analytics & Financial Report', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(199, 210, 254);
  doc.text(`Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()} | Filter: ${targetGroup ? targetGroup.name : 'All Groups'}`, 14, 22);
  doc.text('Certified Expense Analytics & Split Audit Report', 14, 27);

  // 2. Summary Box
  doc.setFillColor(243, 244, 246);
  doc.roundedRect(14, 38, 182, 22, 3, 3, 'F');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(title, 18, 46);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(`Total Transactions: ${expenses.length}  |  Scope: ${selectedGroupId === 'ALL' ? `${groups.length} Groups` : 'Single Group'}`, 18, 52);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(79, 70, 229);
  doc.text(`Aggregate Expenditure: ${formatMoney(totalSpent)}`, 18, 57);

  let currentY = 66;

  // 3. Category Breakdown Table
  const catMap: Record<string, number> = {};
  expenses.forEach((e) => {
    catMap[e.category] = (catMap[e.category] || 0) + e.totalAmount;
  });
  const catRows = Object.entries(catMap).map(([cat, amt]) => [
    cat,
    expenses.filter((e) => e.category === cat).length.toString(),
    formatMoney(amt),
    `${((amt / (totalSpent || 1)) * 100).toFixed(1)}%`,
  ]);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Category Distribution Breakdown', 14, currentY);
  currentY += 4;

  autoTable(doc, {
    startY: currentY,
    head: [['Category', 'Count', 'Total Amount', 'Percentage']],
    body: catRows,
    theme: 'striped',
    headStyles: {
      fillColor: [99, 102, 241],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      2: { halign: 'right', fontStyle: 'bold' },
      3: { halign: 'right' },
    },
    margin: { left: 14, right: 14 },
  });

  currentY = (doc as any).lastAutoTable.finalY + 10;

  // 4. Expenses Itemization
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Itemized Transactions', 14, currentY);
  currentY += 4;

  const expenseRows = expenses.map((e) => {
    const grp = groups.find((g) => g.id === e.groupId);
    return [
      e.date,
      grp ? grp.name : 'Group',
      e.title,
      e.category,
      e.splitMethod,
      formatMoney(e.totalAmount),
    ];
  });

  autoTable(doc, {
    startY: currentY,
    head: [['Date', 'Group', 'Title', 'Category', 'Split Type', 'Amount']],
    body: expenseRows,
    theme: 'striped',
    headStyles: {
      fillColor: [124, 58, 237],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      5: { halign: 'right', fontStyle: 'bold' },
    },
    margin: { left: 14, right: 14 },
  });

  // Footer on all pages
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `EquiSplit AI Analytics Report  |  Page ${i} of ${pageCount}  |  Direct PDF Download`,
      14,
      290
    );
  }

  // Directly download the PDF file!
  const filename = `${title.replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;
  doc.save(filename);
}

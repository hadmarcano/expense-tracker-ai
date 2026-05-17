import { Expense } from '@/app/types/expense';
import jsPDF from 'jspdf';
import { formatDate, formatCurrency } from './utils';

export const exportAsCSV = (expenses: Expense[], filename: string) => {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.category,
    expense.description,
    expense.amount.toFixed(2),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) =>
      row
        .map((cell) =>
          typeof cell === 'string' && cell.includes(',') ? `"${cell}"` : cell
        )
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  downloadFile(blob, `${filename}.csv`);
};

export const exportAsJSON = (expenses: Expense[], filename: string) => {
  const jsonData = {
    exportDate: new Date().toISOString(),
    totalRecords: expenses.length,
    totalAmount: expenses.reduce((sum, e) => sum + e.amount, 0),
    expenses: expenses.map((expense) => ({
      date: expense.date,
      category: expense.category,
      description: expense.description,
      amount: expense.amount,
      createdAt: expense.createdAt,
    })),
  };

  const jsonContent = JSON.stringify(jsonData, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  downloadFile(blob, `${filename}.json`);
};

export const exportAsPDF = async (expenses: Expense[], filename: string) => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let yPosition = 20;

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Title
  pdf.setFontSize(18);
  pdf.text('Expense Report', 20, yPosition);
  yPosition += 10;

  // Summary
  pdf.setFontSize(10);
  pdf.text(`Export Date: ${new Date().toLocaleDateString()}`, 20, yPosition);
  yPosition += 5;
  pdf.text(`Total Records: ${expenses.length}`, 20, yPosition);
  yPosition += 5;
  pdf.text(`Total Amount: $${totalAmount.toFixed(2)}`, 20, yPosition);
  yPosition += 15;

  // Table headers
  pdf.setFontSize(11);
  pdf.setFont('', 'bold');

  const columns = [
    { label: 'Date', width: 30, align: 'left' as const },
    { label: 'Category', width: 35, align: 'left' as const },
    { label: 'Description', width: 65, align: 'left' as const },
    { label: 'Amount', width: 30, align: 'right' as const },
  ];

  let xPosition = 20;
  columns.forEach((col) => {
    pdf.text(col.label, xPosition, yPosition, { align: col.align });
    xPosition += col.width;
  });

  yPosition += 8;

  // Draw line under header
  pdf.setDrawColor(200, 200, 200);
  pdf.line(20, yPosition, pageWidth - 20, yPosition);
  yPosition += 3;

  // Table data
  pdf.setFont('', 'normal');
  pdf.setFontSize(9);

  const rowHeight = 6;
  const maxRowsPerPage = Math.floor((pageHeight - yPosition - 20) / rowHeight);
  let rowCount = 0;

  expenses.forEach((expense, index) => {
    if (rowCount >= maxRowsPerPage) {
      pdf.addPage();
      yPosition = 20;
      rowCount = 0;

      // Repeat headers on new page
      pdf.setFont('', 'bold');
      pdf.setFontSize(10);
      xPosition = 20;
      columns.forEach((col) => {
        pdf.text(col.label, xPosition, yPosition, { align: col.align });
        xPosition += col.width;
      });
      yPosition += 7;
      pdf.line(20, yPosition, pageWidth - 20, yPosition);
      yPosition += 3;
      pdf.setFont('', 'normal');
      pdf.setFontSize(9);
    }

    xPosition = 20;
    const date = formatDate(expense.date);
    const category = expense.category;
    const description = expense.description.substring(0, 25); // Truncate for space
    const amount = formatCurrency(expense.amount);

    pdf.text(date, xPosition, yPosition, { align: 'left' });
    xPosition += columns[0].width;

    pdf.text(category, xPosition, yPosition, { align: 'left' });
    xPosition += columns[1].width;

    pdf.text(description, xPosition, yPosition, { align: 'left' });
    xPosition += columns[2].width;

    pdf.text(amount, xPosition, yPosition, { align: 'right' });

    yPosition += rowHeight;
    rowCount++;

    // Alternate row background
    if (index % 2 === 0) {
      pdf.setFillColor(245, 245, 245);
      pdf.rect(20, yPosition - rowHeight, pageWidth - 40, rowHeight, 'F');
    }
  });

  // Footer
  pdf.setFontSize(8);
  pdf.setTextColor(128, 128, 128);
  pdf.text(
    `Page 1 of ${Math.ceil(expenses.length / maxRowsPerPage) || 1}`,
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );

  pdf.save(`${filename}.pdf`);
};

const downloadFile = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

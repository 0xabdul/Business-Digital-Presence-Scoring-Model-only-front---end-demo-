import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';

/**
 * Export data to a professional PDF report.
 * @param {Array} data - Array of business objects.
 * @param {String} title - Title of the report.
 */
export const exportToPDF = (data, title = 'Digital Presence Score Report') => {
  const doc = new jsPDF('landscape');
  
  // Header
  doc.setFontSize(22);
  doc.setTextColor(37, 99, 235); // Primary blue
  doc.text('ScoreAI', 14, 20);
  
  doc.setFontSize(16);
  doc.setTextColor(50, 50, 50);
  doc.text(title, 14, 30);
  
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`, 14, 38);

  const tableColumn = ["Business Name", "Industry", "City", "Score", "Priority", "Website"];
  const tableRows = [];

  data.forEach(business => {
    const businessData = [
      business.name || 'N/A',
      business.industry || 'N/A',
      business.city || 'N/A',
      business.latestScore || 0,
      business.priority || 'Not Scored',
      business.website || 'N/A'
    ];
    tableRows.push(businessData);
  });

  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: 45,
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [37, 99, 235], textColor: [255, 255, 255] },
    alternateRowStyles: { fillColor: [249, 250, 251] },
    margin: { top: 45 }
  });

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, { align: 'center' });
  }

  doc.save(`${title.replace(/\s+/g, '_').toLowerCase()}.pdf`);
};

/**
 * Export detailed data of a single business to PDF.
 * @param {Object} business - The business object.
 */
export const exportBusinessToPDF = (business) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(24);
  doc.setTextColor(37, 99, 235);
  doc.text('ScoreAI', 14, 20);
  
  doc.setFontSize(18);
  doc.setTextColor(30, 41, 59);
  doc.text(`Digital Presence Report: ${business.name}`, 14, 32);
  
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 40);

  // Score Summary Box
  doc.setFillColor(243, 244, 246);
  doc.roundedRect(14, 45, 182, 30, 3, 3, 'F');
  
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59);
  doc.text('Overall Score', 20, 55);
  doc.setFontSize(28);
  doc.setTextColor(37, 99, 235);
  doc.text(`${business.latestScore || 0}/100`, 20, 68);

  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59);
  doc.text('Priority', 120, 55);
  doc.setFontSize(20);
  doc.setTextColor(business.priority === 'High Lead' ? 220 : 100, business.priority === 'High Lead' ? 38 : 100, business.priority === 'High Lead' ? 38 : 100);
  doc.text(`${business.priority || 'Unknown'}`, 120, 68);

  // Business Info
  doc.autoTable({
    startY: 85,
    head: [['Business Information', '']],
    body: [
      ['Industry', business.industry || 'N/A'],
      ['Website', business.website || 'N/A'],
      ['Address', business.address || 'N/A'],
      ['City, State Zip', `${business.city || ''}, ${business.state || ''} ${business.zip || ''}`],
      ['Phone', business.phone || 'N/A'],
      ['Email', business.email || 'N/A']
    ],
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 } }
  });

  doc.save(`${business.name.replace(/\s+/g, '_').toLowerCase()}_report.pdf`);
};

/**
 * Export data to an Excel spreadsheet.
 * @param {Array} data - Array of business objects.
 * @param {String} fileName - Desired file name.
 */
export const exportToExcel = (data, fileName = 'businesses_export') => {
  const formattedData = data.map(b => ({
    'Business Name': b.name,
    'Industry': b.industry,
    'City': b.city,
    'State': b.state,
    'Score': b.latestScore || 0,
    'Priority': b.priority || 'Not Scored',
    'Website': b.website,
    'Phone': b.phone,
    'Email': b.email
  }));

  const worksheet = XLSX.utils.json_to_sheet(formattedData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Businesses');
  
  // Adjust column widths
  const wscols = [
    {wch: 25}, {wch: 20}, {wch: 15}, {wch: 10}, 
    {wch: 10}, {wch: 15}, {wch: 30}, {wch: 15}, {wch: 25}
  ];
  worksheet['!cols'] = wscols;

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

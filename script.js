* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background-color: #eef1f5;
  color: #1f2937;
  padding-bottom: 40px;
}

/* Toolbar */
.toolbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: #0f172a;
  color: #ffffff;
  padding: 12px 24px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.toolbar-title {
  display: flex;
  flex-direction: column;
}

.toolbar-title strong {
  font-size: 16px;
}

.toolbar-title span {
  font-size: 12px;
  color: #94a3b8;
}

.toolbar-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.btn {
  border: none;
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  color: #ffffff;
  transition: opacity 0.15s ease;
}

.btn:hover {
  opacity: 0.9;
}

.btn-primary { background-color: #2563eb; }
.btn-success { background-color: #16a34a; }
.btn-danger  { background-color: #dc2626; }
.btn-warning { background-color: #d97706; }
.btn-secondary { background-color: #475569; }

/* Page Wrapper & A4 Sheet */
.page-wrapper {
  display: flex;
  justify-content: center;
  padding: 20px 12px;
}

.report-sheet {
  width: 210mm;
  min-height: 297mm;
  background-color: #ffffff;
  padding: 14mm 14mm;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
  border-radius: 4px;
}

/* Header */
.report-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 3px solid #0f172a;
  padding-bottom: 12px;
  margin-bottom: 14px;
  gap: 16px;
}

.header-left h1 {
  font-size: 22px;
  line-height: 1.25;
  letter-spacing: 0.5px;
  color: #0f172a;
}

.header-left h2 {
  font-size: 14px;
  line-height: 1.3;
  color: #334155;
  font-weight: 600;
  margin-top: 4px;
}

.header-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 270px;
}

.meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  line-height: 1.35;
}

.meta-row label {
  font-weight: 600;
  color: #334155;
  width: 65px;
  flex-shrink: 0;
}

.meta-row input,
.meta-row select {
  flex: 1;
  min-height: 28px;
  padding: 4px 8px;
  font-size: 12.5px;
  line-height: 1.35;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background-color: #f8fafc;
}

/* Summary Grid */
.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}

.summary-card {
  border: 1.5px solid #cbd5e1;
  border-radius: 6px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #f8fafc;
}

.summary-card .label {
  font-size: 11.5px;
  line-height: 1.3;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.summary-card .value-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}

.summary-card input {
  width: 52px;
  text-align: center;
  font-size: 16px;
  line-height: 1.3;
  font-weight: 700;
  border: none;
  background: transparent;
  outline: none;
}

.card-total   { border-color: #334155; color: #0f172a; }
.card-ready   { border-color: #16a34a; background-color: #f0fdf4; color: #166534; }
.card-bd      { border-color: #dc2626; background-color: #fef2f2; color: #991b1b; }
.card-standby { border-color: #d97706; background-color: #fffbeb; color: #92400e; }

/* Table */
.table-container {
  width: 100%;
  margin-bottom: 14px;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

th, td {
  border: 1px solid #334155;
  padding: 5px 7px;
  vertical-align: middle;
  line-height: 1.35;
}

th {
  background-color: #0f172a;
  color: #ffffff;
  font-weight: 600;
  text-align: center;
}

td.col-no {
  text-align: center;
  font-weight: 600;
}

td input[type="text"],
td select {
  width: 100%;
  min-height: 24px;
  border: none;
  background: transparent;
  font-size: 12px;
  line-height: 1.35;
  padding: 2px 5px;
  outline: none;
  color: #1f2937;
}

td select.status-select {
  font-weight: 700;
  border-radius: 4px;
  cursor: pointer;
}

/* Status Colors */
.status-ready { background-color: #dcfce7 !important; color: #166534 !important; }
.status-bd-schedule { background-color: #fef3c7 !important; color: #92400e !important; }
.status-bd-unschedule { background-color: #fee2e2 !important; color: #991b1b !important; }
.status-standby { background-color: #e0f2fe !important; color: #075985 !important; }

.btn-del {
  background-color: #ef4444;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  padding: 3px 7px;
  font-size: 11px;
  cursor: pointer;
}

/* Note Section */
.note-section {
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 10px 12px;
  margin-bottom: 20px;
}

.note-title {
  font-weight: 700;
  font-size: 12.5px;
  line-height: 1.35;
  margin-bottom: 8px;
  color: #0f172a;
}

.note-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 18px;
  margin-bottom: 10px;
}

.note-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 1.35;
  padding: 3px 0;
}

.note-item label {
  font-weight: 600;
  white-space: nowrap;
}

.note-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.note-item input {
  width: 44px;
  min-height: 22px;
  text-align: center;
  border: none;
  border-bottom: 1px solid #64748b;
  font-weight: 700;
  font-size: 12.5px;
  line-height: 1.35;
  background: transparent;
  outline: none;
}

.catatan-box label {
  display: block;
  font-size: 12px;
  line-height: 1.35;
  font-weight: 700;
  margin-bottom: 5px;
}

.catatan-box textarea {
  width: 100%;
  min-height: 68px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  padding: 6px 8px;
  font-size: 12px;
  line-height: 1.4;
  resize: vertical;
  outline: none;
}

/* Signature Section */
.signature-section {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
  padding: 0 36px;
}

.sig-box {
  text-align: center;
  width: 210px;
}

.sig-role {
  font-size: 12px;
  line-height: 1.35;
  color: #334155;
}

.sig-space {
  height: 55px;
}

.sig-name {
  width: 100%;
  min-height: 24px;
  text-align: center;
  border: none;
  border-bottom: 1px solid #0f172a;
  font-weight: 700;
  font-size: 13px;
  line-height: 1.35;
  padding: 2px 4px;
  background: transparent;
  outline: none;
}

.sig-title {
  font-size: 12px;
  line-height: 1.35;
  font-weight: 600;
  margin-top: 4px;
  color: #334155;
}

/* Teks pengganti saat export JPEG / PDF agar tidak terpotong */
.export-text {
  display: inline-flex;
  align-items: center;
  line-height: 1.4;
  padding: 2px 4px;
  word-break: break-word;
}

.exporting .no-print {
  display: none !important;
}

/* Print Styles */
@media print {
  @page {
    size: A4 portrait;
    margin: 8mm;
  }

  body {
    background: #ffffff;
    padding: 0;
  }

  .no-print {
    display: none !important;
  }

  .page-wrapper {
    padding: 0;
  }

  .report-sheet {
    width: 100%;
    min-height: auto;
    box-shadow: none;
    padding: 0;
    border-radius: 0;
  }
}

/* Responsive Mobile */
@media (max-width: 768px) {
  .report-sheet {
    width: 100%;
    min-height: auto;
    padding: 14px;
  }

  .report-header {
    flex-direction: column;
  }

  .header-meta {
    width: 100%;
  }

  .summary-grid,
  .note-grid {
    grid-template-columns: 1fr;
  }

  .table-container {
    overflow-x: auto;
  }

  .signature-section {
    padding: 0 8px;
    gap: 16px;
  }
}

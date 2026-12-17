// Data awal 12 unit sesuai draft
const defaultUnits = [
  "MCT 01/RF 16-050",
  "MCT 02/RF 16-051",
  "MCT 03/RF 16-052",
  "MCT 04/RF 16-053",
  "MCT 05/RF 16-054",
  "MCT 06/RF 16-055",
  "MCT 07/RF 16-056",
  "MCT 08/RF 16-057",
  "MCT 09/RF 16-058",
  "MCT 10/RF 16-059",
  "MCT 11/RF 16-060",
  "MCT 12/RF 16-061"
];

document.addEventListener("DOMContentLoaded", () => {
  setTodayDate();
  initTable();
});

function setTodayDate() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("tanggal").value = today;
}

function initTable() {
  const tbody = document.getElementById("unit-tbody");
  tbody.innerHTML = "";
  defaultUnits.forEach((kode) => addRow(kode, "", ""));
  updateSummary();
}

function addRow(kode = "", status = "", ket = "") {
  const tbody = document.getElementById("unit-tbody");
  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td class="col-no"></td>
    <td><input type="text" class="kode-input" value="${kode}" placeholder="Kode Unit" /></td>
    <td>
      <select class="status-select" onchange="onStatusChange(this)">
        <option value="" ${status === "" ? "selected" : ""}>-- Pilih Status --</option>
        <option value="READY" ${status === "READY" ? "selected" : ""}>Ready / RFU</option>
        <option value="BD_SCHEDULE" ${status === "BD_SCHEDULE" ? "selected" : ""}>BD - Schedule</option>
        <option value="BD_UNSCHEDULE" ${status === "BD_UNSCHEDULE" ? "selected" : ""}>BD - Unschedule</option>
        <option value="STANDBY" ${status === "STANDBY" ? "selected" : ""}>Standby</option>
      </select>
    </td>
    <td><input type="text" class="ket-input" value="${ket}" placeholder="Keterangan perbaikan / kondisi" /></td>
    <td class="no-print" style="text-align:center;">
      <button type="button" class="btn-del" onclick="deleteRow(this)" title="Hapus Baris">✕</button>
    </td>
  `;

  tbody.appendChild(tr);
  applyStatusColor(tr.querySelector(".status-select"));
  renumberRows();
  updateSummary();
}

function deleteRow(btn) {
  const row = btn.closest("tr");
  row.remove();
  renumberRows();
  updateSummary();
}

function renumberRows() {
  const rows = document.querySelectorAll("#unit-tbody tr");
  rows.forEach((row, index) => {
    row.querySelector(".col-no").textContent = index + 1;
  });
}

function onStatusChange(selectEl) {
  applyStatusColor(selectEl);
  updateSummary();
}

function applyStatusColor(selectEl) {
  selectEl.classList.remove(
    "status-ready",
    "status-bd-schedule",
    "status-bd-unschedule",
    "status-standby"
  );

  switch (selectEl.value) {
    case "READY":
      selectEl.classList.add("status-ready");
      break;
    case "BD_SCHEDULE":
      selectEl.classList.add("status-bd-schedule");
      break;
    case "BD_UNSCHEDULE":
      selectEl.classList.add("status-bd-unschedule");
      break;
    case "STANDBY":
      selectEl.classList.add("status-standby");
      break;
  }
}

function updateSummary() {
  const rows = document.querySelectorAll("#unit-tbody tr");
  let ready = 0;
  let bdSchedule = 0;
  let bdUnschedule = 0;
  let standby = 0;

  rows.forEach((row) => {
    const val = row.querySelector(".status-select").value;
    if (val === "READY") ready++;
    else if (val === "BD_SCHEDULE") bdSchedule++;
    else if (val === "BD_UNSCHEDULE") bdUnschedule++;
    else if (val === "STANDBY") standby++;
  });

  document.getElementById("sum-total").value = rows.length;
  document.getElementById("sum-ready").value = ready;
  document.getElementById("sum-bd").value = bdSchedule + bdUnschedule;
  document.getElementById("sum-standby").value = standby;

  document.getElementById("note-schedule").value = bdSchedule;
  document.getElementById("note-rfu").value = ready;
  document.getElementById("note-unschedule").value = bdUnschedule;
  document.getElementById("note-standby").value = standby;
}

function resetForm() {
  if (confirm("Yakin ingin mereset semua isian form ke awal?")) {
    setTodayDate();
    document.getElementById("catatan-mekanik").value = "";
    initTable();
  }
}

function getFileName(ext) {
  const tgl = document.getElementById("tanggal").value || "report";
  return `Daily_Report_Mekanik_AGM101_${tgl}.${ext}`;
}

async function captureReportCanvas() {
  const area = document.getElementById("report-area");
  area.classList.add("exporting");

  const canvas = await html2canvas(area, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff"
  });

  area.classList.remove("exporting");
  return canvas;
}

async function exportJPEG() {
  const canvas = await captureReportCanvas();
  const link = document.createElement("a");
  link.download = getFileName("jpg");
  link.href = canvas.toDataURL("image/jpeg", 0.95);
  link.click();
}

async function exportPDF() {
  const canvas = await captureReportCanvas();
  const imgData = canvas.toDataURL("image/jpeg", 0.95);

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
  pdf.save(getFileName("pdf"));
}
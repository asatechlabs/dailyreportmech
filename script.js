// Data awal 12 unit sesuai draft
const defaultUnits = [
  "DT MCT01 / RF16-050",
  "DT MCT02 / RF16-051",
  "DT MCT03 / RF16-052",
  "DT MCT04 / RF16-053",
  "DT MCT05 / RF16-054",
  "DT MCT06 / RF16-055",
  "DT MCT07 / RF16-056",
  "DT MCT08 / RF16-057",
  "DT MCT09 / RF16-058",
  "DT MCT10 / RF16-059",
  "DT MCT11 / RF16-060",
  "DT MCT12 / RF16-061"
];

document.addEventListener("DOMContentLoaded", () => {
  setTodayDate();
  initTable();
});

function setTodayDate() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("tanggal").value = today;
}

function formatTanggalDDMMMYYYY(input) {
  if (!input) return "";

  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const [tahun, bln, tgl] = input.split("-");
    return `${tgl} ${bulan[Number(bln) - 1]} ${tahun}`;
  }

  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return "";

  const tgl = String(date.getDate()).padStart(2, "0");
  const bln = bulan[date.getMonth()];
  const tahun = date.getFullYear();

  return `${tgl} ${bln} ${tahun}`;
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
  const raw = document.getElementById("tanggal").value;
  const tgl = raw ? formatTanggalDDMMMYYYY(raw).replace(/\s+/g, "_") : "report";
  return `Daily_Report_Mekanik_AGM101_${tgl}.${ext}`;
}

function swapFieldsForExport(area) {
  const backups = [];
  const fields = area.querySelectorAll("input, select, textarea");

  fields.forEach((el) => {
    if (el.closest(".no-print")) return;

    const rect = el.getBoundingClientRect();
    const computed = window.getComputedStyle(el);
    const isTextarea = el.tagName.toLowerCase() === "textarea";
    const replacement = document.createElement(isTextarea ? "div" : "span");

    let textVal = "";
    if (el.tagName.toLowerCase() === "select") {
      textVal = el.options[el.selectedIndex]?.text || "";
    } else if (el.id === "tanggal") {
      textVal = el.value ? formatTanggalDDMMMYYYY(el.value) : (el.placeholder || "");
    } else if (el.placeholder && !el.value) {
      textVal = el.placeholder;
    } else {
      textVal = el.value;
    }

    replacement.textContent = textVal;
    replacement.className = "export-text";

    ["status-ready", "status-bd-schedule", "status-bd-unschedule", "status-standby"].forEach((cls) => {
      if (el.classList.contains(cls)) replacement.classList.add(cls);
    });

    replacement.style.fontSize = computed.fontSize;
    replacement.style.fontWeight = computed.fontWeight;
    replacement.style.color = computed.color;
    replacement.style.textAlign = computed.textAlign;
    replacement.style.width = rect.width > 0 ? `${rect.width}px` : "auto";
    replacement.style.minHeight = isTextarea ? `${Math.max(rect.height, 68)}px` : `${Math.max(rect.height, 24)}px`;
    replacement.style.backgroundColor =
      computed.backgroundColor && computed.backgroundColor !== "rgba(0, 0, 0, 0)"
        ? computed.backgroundColor
        : "transparent";

    if (isTextarea) {
      replacement.style.whiteSpace = "pre-wrap";
      replacement.style.padding = "6px 8px";
      replacement.style.border = "1px solid #cbd5e1";
      replacement.style.borderRadius = "4px";
      replacement.style.display = "block";
    } else if (el.classList.contains("sig-name")) {
      replacement.style.display = "block";
      replacement.style.borderBottom = "1px solid #0f172a";
      replacement.style.paddingBottom = "3px";
    } else if (el.closest(".note-item")) {
      replacement.style.borderBottom = "1px solid #64748b";
      replacement.style.justifyContent = "center";
    } else if (el.closest(".meta-row")) {
      replacement.style.border = "1px solid #cbd5e1";
      replacement.style.borderRadius = "4px";
      replacement.style.padding = "4px 8px";
      replacement.style.justifyContent = "flex-start";
    } else if (el.closest(".summary-card")) {
      replacement.style.justifyContent = "center";
    } else {
      replacement.style.width = "100%";
      replacement.style.justifyContent = "flex-start";
    }

    backups.push({ original: el, replacement });
    el.parentNode.replaceChild(replacement, el);
  });

  return () => {
    backups.forEach(({ original, replacement }) => {
      if (replacement.parentNode) {
        replacement.parentNode.replaceChild(original, replacement);
      }
    });
  };
}

async function captureReportCanvas() {
  const area = document.getElementById("report-area");
  area.classList.add("exporting");
  const restoreFields = swapFieldsForExport(area);

  try {
    const canvas = await html2canvas(area, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff"
    });
    return canvas;
  } finally {
    restoreFields();
    area.classList.remove("exporting");
  }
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

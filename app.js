const STORAGE_KEY = "sportclass12_data_2026_2027_v1";
let studentsData = [];
let selectedClass = "ALL";
let isAdmin = false;
let teamChartInstance = null;

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      studentsData = JSON.parse(saved);
      return;
    } catch (e) { console.error(e); }
  }
  studentsData = JSON.parse(JSON.stringify(INITIAL_STUDENTS));
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studentsData));
}

function calcTotal(s) {
  return APP_CONFIG.baseScore + s.bonus - s.penalty;
}

function getRankBadge(score) {
  if (score >= 105) return '<span class="badge badge-green">Xuất sắc</span>';
  if (score >= 95) return '<span class="badge badge-blue">Tốt</span>';
  if (score >= 80) return '<span class="badge badge-orange">Đạt</span>';
  return '<span class="badge badge-red">🚨 Cảnh báo (&lt;80đ)</span>';
}

function getAttendanceBadge(s) {
  if (s.attendance === "training") {
    return '<span class="badge badge-info">🏅 Tập huấn (Miễn trừ • Gửi bài)</span>';
  }
  if (s.attendance === "excused") {
    return '<span class="badge badge-orange">📝 Nghỉ có phép</span>';
  }
  if (s.attendance === "unexcused") {
    return '<span class="badge badge-red">❌ Nghỉ không phép</span>';
  }
  return '<span class="badge badge-green">✅ Có mặt</span>';
}

function getFilteredStudents() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const teamVal = document.getElementById("teamFilter").value;
  const statusVal = document.getElementById("statusFilter").value;

  return studentsData.filter(s => {
    if (selectedClass !== "ALL" && s.className !== selectedClass) return false;
    if (teamVal !== "ALL" && String(s.team) !== teamVal) return false;
    if (statusVal === "training" && s.attendance !== "training") return false;
    if (statusVal === "unexcused" && s.attendance !== "unexcused") return false;
    if (statusVal === "warning" && calcTotal(s) >= APP_CONFIG.warningThreshold) return false;
    if (q) {
      const hay = `${s.id} ${s.name} ${s.sport} ${s.className}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderAll() {
  const list = getFilteredStudents();
  const classScope = selectedClass === "ALL" ? studentsData : studentsData.filter(s => s.className === selectedClass);

  // KPIs
  const total = classScope.length;
  const sumScore = classScope.reduce((acc, s) => acc + calcTotal(s), 0);
  const sumBonus = classScope.reduce((acc, s) => acc + s.bonus, 0);
  const sumPenalty = classScope.reduce((acc, s) => acc + s.penalty, 0);
  const warnCount = classScope.filter(s => calcTotal(s) < APP_CONFIG.warningThreshold).length;
  const trainCount = classScope.filter(s => s.attendance === "training").length;

  document.getElementById("kpiTotal").textContent = total;
  document.getElementById("kpiAvg").textContent = total ? (sumScore / total).toFixed(1) : "0";
  document.getElementById("kpiBonus").textContent = `+${sumBonus}`;
  document.getElementById("kpiPenalty").textContent = `-${sumPenalty}`;
  document.getElementById("kpiWarnCount").textContent = `${warnCount} HS cảnh báo (<${APP_CONFIG.warningThreshold}đ)`;
  document.getElementById("kpiTraining").textContent = trainCount;

  // Table
  const tbody = document.getElementById("studentTableBody");
  tbody.innerHTML = list.map(s => {
    const score = calcTotal(s);
    const isWarn = score < APP_CONFIG.warningThreshold;
    return `
      <tr class="${isWarn ? 'row-warning' : ''}">
        <td><strong>${s.id}</strong></td>
        <td>${s.name}</td>
        <td>${s.className} – Tổ ${s.team}</td>
        <td>${s.sport}</td>
        <td>${getAttendanceBadge(s)}</td>
        <td class="score-pos">+${s.bonus}</td>
        <td class="score-neg">-${s.penalty}</td>
        <td class="score-total">${score}</td>
        <td>${getRankBadge(score)}</td>
        <td class="admin-only" style="display:${isAdmin ? 'table-cell' : 'none'};">
          <button class="btn btn-primary btn-sm" onclick="openScoreModal('${s.id}')">✏️ Chấm</button>
        </td>
      </tr>
    `;
  }).join("");

  // Top 5 Stars
  const top5 = [...classScope].sort((a, b) => calcTotal(b) - calcTotal(a)).slice(0, 5);
  document.getElementById("topStarsList").innerHTML = top5.map((s, idx) => `
    <li>
      <div><span class="star-rank">#${idx + 1}</span> <strong>${s.name}</strong> <span class="muted">(${s.className} • ${s.sport})</span></div>
      <span class="star-score">${calcTotal(s)} điểm</span>
    </li>
  `).join("");

  renderTeamChart(classScope);
  renderAuditLog(classScope);
}

function renderTeamChart(scope) {
  const labels = ["Tổ 1", "Tổ 2", "Tổ 3", "Tổ 4"];
  const avgs = [1, 2, 3, 4].map(t => {
    const members = scope.filter(s => s.team === t);
    if (!members.length) return 0;
    const avg = members.reduce((a, b) => a + calcTotal(b), 0) / members.length;
    return Number(avg.toFixed(1));
  });

  const ctx = document.getElementById("teamChart").getContext("2d");
  if (teamChartInstance) teamChartInstance.destroy();
  teamChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Điểm thi đua bình quân",
        data: avgs,
        backgroundColor: ["#1b4f72", "#2e86c1", "#1e8449", "#d68910"],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: false, suggestedMin: 85, suggestedMax: 115 } },
      plugins: { legend: { display: false } }
    }
  });
}

function renderAuditLog(scope) {
  const allLogs = [];
  scope.forEach(s => {
    (s.logs || []).forEach(l => {
      allLogs.push({ ...l, studentId: s.id, studentName: s.name });
    });
  });
  allLogs.reverse();
  const tbody = document.getElementById("auditTableBody");
  tbody.innerHTML = allLogs.slice(0, 100).map(l => `
    <tr>
      <td>${l.time}</td>
      <td><strong>${l.by}</strong></td>
      <td>${l.studentId} – ${l.studentName}</td>
      <td><span class="badge badge-blue">${l.pillar}</span></td>
      <td>${l.desc}</td>
      <td class="${l.delta >= 0 ? 'score-pos' : 'score-neg'}">${l.delta > 0 ? '+' + l.delta : l.delta}</td>
    </tr>
  `).join("");
}

function populateRuleSelect() {
  const sel = document.getElementById("modalRuleSelect");
  let html = '<option value="">-- Không cộng/trừ thêm (chỉ đổi trạng thái nghỉ học) --</option>';
  html += '<optgroup label="➕ ĐIỂM THƯỞNG (Thực hiện tốt)">';
  SCORE_RULES.bonus.forEach(r => {
    html += `<option value="bonus|${r.pillar}|${r.points}|${r.label}">[+${r.points}đ] (${r.pillar}) ${r.label}</option>`;
  });
  html += '</optgroup><optgroup label="➖ ĐIỂM TRỪ (Vi phạm)">';
  SCORE_RULES.penalty.forEach(r => {
    html += `<option value="penalty|${r.pillar}|${-r.points}|${r.label}">[-${r.points}đ] (${r.pillar}) ${r.label}</option>`;
  });
  html += '</optgroup>';
  sel.innerHTML = html;
}

window.openScoreModal = function(studentId) {
  const s = studentsData.find(x => x.id === studentId);
  if (!s) return;
  document.getElementById("modalStudentId").value = s.id;
  document.getElementById("modalTitle").textContent = `Chấm điểm: ${s.id} – ${s.name} (${s.className})`;
  document.getElementById("modalAttendance").value = s.attendance;
  document.getElementById("modalRuleSelect").value = "";
  document.getElementById("modalCustomDelta").value = "";
  document.getElementById("modalNote").value = "";
  document.getElementById("scoreModal").classList.add("open");
};

function closeScoreModal() {
  document.getElementById("scoreModal").classList.remove("open");
}

function saveScoreUpdate() {
  const id = document.getElementById("modalStudentId").value;
  const s = studentsData.find(x => x.id === id);
  if (!s) return;

  const newAtt = document.getElementById("modalAttendance").value;
  const ruleVal = document.getElementById("modalRuleSelect").value;
  const customDelta = document.getElementById("modalCustomDelta").value;
  const actor = document.getElementById("modalActor").value;
  const note = document.getElementById("modalNote").value.trim();

  const now = new Date();
  const timeStr = `${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

  if (s.attendance !== newAtt) {
    s.attendance = newAtt;
    s.needMaterials = (newAtt === "training");
    const attLabel = { present: "Có mặt", training: "Vắng tập huấn (Miễn trừ & bật cờ gửi bài TN THPT)", excused: "Nghỉ có phép", unexcused: "Nghỉ không phép" }[newAtt];
    s.logs.push({ time: timeStr, by: actor, pillar: "Nghỉ học", desc: `Cập nhật chuyên cần: ${attLabel}`, delta: 0 });
  }

  let delta = 0;
  let pillar = "Thi đua";
  let desc = note;

  if (customDelta !== "") {
    delta = parseInt(customDelta, 10) || 0;
    desc = desc || (delta >= 0 ? "Điểm thưởng tùy chỉnh" : "Điểm trừ tùy chỉnh");
  } else if (ruleVal) {
    const parts = ruleVal.split("|");
    pillar = parts[1];
    delta = parseInt(parts[2], 10);
    desc = note ? `${parts[3]} (${note})` : parts[3];
  }

  if (delta !== 0) {
    if (delta > 0) s.bonus += delta;
    else s.penalty += Math.abs(delta);
    s.logs.push({ time: timeStr, by: actor, pillar, desc, delta });
  }

  saveData();
  closeScoreModal();
  renderAll();
}

function doLookup() {
  const code = document.getElementById("lookupCode").value.trim().toUpperCase();
  const box = document.getElementById("lookupResult");
  const s = studentsData.find(x => x.id.toUpperCase() === code);
  if (!s) {
    box.innerHTML = '<p class="score-neg">Không tìm thấy mã học sinh. Vui lòng nhập đúng định dạng (VD: 12A1-01, 12A2-05, 12A3-12).</p>';
    return;
  }
  const score = calcTotal(s);
  const logsHtml = (s.logs || []).slice().reverse().map(l => `
    <tr>
      <td>${l.time}</td><td>${l.by}</td><td>${l.pillar}</td><td>${l.desc}</td>
      <td class="${l.delta >= 0 ? 'score-pos' : 'score-neg'}">${l.delta > 0 ? '+' + l.delta : l.delta}</td>
    </tr>
  `).join("");

  box.innerHTML = `
    <div class="student-card">
      <h3>${s.id} – ${s.name}</h3>
      <div class="card-meta">
        <span><strong>Lớp:</strong> ${s.className} (Tổ ${s.team})</span>
        <span><strong>Môn thể thao:</strong> ${s.sport}</span>
        <span><strong>Chuyên cần:</strong> ${getAttendanceBadge(s)}</span>
        <span><strong>Tổng điểm tuần:</strong> <strong class="score-total">${score}</strong> (${getRankBadge(score)})</span>
      </div>
      ${s.attendance === "training" ? '<p style="margin-bottom:10px;color:#5b2c6f;font-weight:600;">📌 Ghi chú ôn thi TN THPT: Học sinh đang đi tập huấn/thi đấu, đã gắn cờ nhắc GV bộ môn gửi tài liệu ôn tập.</p>' : ''}
      ${score < APP_CONFIG.warningThreshold ? '<p style="margin-bottom:10px;color:#c0392b;font-weight:700;">🚨 CẢNH BÁO SỚM: Điểm thi đua tuần dưới 80 điểm. Đề nghị Phụ huynh và HLV phối hợp nhắc nhở.</p>' : ''}
      <div class="table-wrap">
        <table>
          <thead><tr><th>Thời gian</th><th>Người ghi</th><th>Mục</th><th>Chi tiết</th><th>Điểm</th></tr></thead>
          <tbody>${logsHtml || '<tr><td colspan="5">Chưa có ghi nhận nào.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

function exportCSV() {
  const scope = selectedClass === "ALL" ? studentsData : studentsData.filter(s => s.className === selectedClass);
  const headers = ["MaHS", "HoTen", "Lop", "To", "MonTheThao", "ChuyenCan", "DiemThuong", "DiemTru", "TongDiem"];
  const rows = scope.map(s => [s.id, `"${s.name}"`, s.className, s.team, `"${s.sport}"`, s.attendance, s.bonus, s.penalty, calcTotal(s)].join(","));
  const csv = "﻿" + headers.join(",") + "
" + rows.join("
");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Bao_Cao_Thi_Dua_${selectedClass}.csv`;
  a.click();
}

function exportDataJS() {
  const content = `const APP_CONFIG = ${JSON.stringify(APP_CONFIG, null, 2)};

const SCORE_RULES = ${JSON.stringify(SCORE_RULES, null, 2)};

const INITIAL_STUDENTS = ${JSON.stringify(studentsData, null, 2)};
`;
  const blob = new Blob([content], { type: "application/javascript;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "data.js";
  a.click();
  alert("Đã tải xuống file data.js mới nhất! Hãy tải file này lên kho GitHub (Replace data.js) để đồng bộ công khai cho toàn bộ Phụ huynh & HLV (tự động tạo Git Commit lưu vết).");
}

function toggleAdmin() {
  if (isAdmin) {
    isAdmin = false;
    document.getElementById("btnAuth").textContent = "🔐 Đăng nhập GVCN / Cán sự";
  } else {
    const pin = prompt("Nhập mã PIN quản trị (mặc định: 1234):");
    if (pin === APP_CONFIG.adminPin) {
      isAdmin = true;
      document.getElementById("btnAuth").textContent = "🔓 Thoát chế độ Chấm điểm";
    } else if (pin !== null) {
      alert("Sai mã PIN!");
      return;
    }
  }
  document.querySelectorAll(".admin-only").forEach(el => {
    el.style.display = isAdmin ? (el.tagName === "TH" || el.tagName === "TD" ? "table-cell" : "inline-block") : "none";
  });
  renderAll();
}

document.addEventListener("DOMContentLoaded", () => {
  loadData();
  populateRuleSelect();
  renderAll();

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedClass = btn.dataset.class;
      renderAll();
    });
  });

  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
      document.getElementById(`view-${btn.dataset.view}`).classList.add("active");
    });
  });

  document.getElementById("searchInput").addEventListener("input", renderAll);
  document.getElementById("teamFilter").addEventListener("change", renderAll);
  document.getElementById("statusFilter").addEventListener("change", renderAll);
  document.getElementById("btnAuth").addEventListener("click", toggleAdmin);
  document.getElementById("btnTheme").addEventListener("click", () => document.body.classList.toggle("dark-mode"));
  document.getElementById("btnExportCSV").addEventListener("click", exportCSV);
  document.getElementById("btnExportJSON").addEventListener("click", exportDataJS);
  document.getElementById("btnResetDemo").addEventListener("click", () => {
    if (confirm("Khôi phục lại dữ liệu mẫu ban đầu?")) {
      localStorage.removeItem(STORAGE_KEY);
      loadData();
      renderAll();
    }
  });
  document.getElementById("closeModal").addEventListener("click", closeScoreModal);
  document.getElementById("btnCancelModal").addEventListener("click", closeScoreModal);
  document.getElementById("btnSaveScore").addEventListener("click", saveScoreUpdate);
  document.getElementById("btnLookup").addEventListener("click", doLookup);
});

const STORAGE_KEY = "sportclass12_data_2026_2027_real80_v3";
let studentsData = [];
let selectedClass = "ALL";
let currentUser = null; // null | { role: 'gvcn', label: 'GVCN' } | { role: 'leader', className: '12A1', team: 1, label: 'Tổ trưởng Tổ 1 (12A1)' }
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

function canGradeStudent(s) {
  if (!currentUser) return false;
  if (currentUser.role === "gvcn") return true;
  return currentUser.className === s.className && currentUser.team === s.team;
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

  // Table header column visibility
  const showGradeCol = !!currentUser;
  document.querySelectorAll(".can-grade-col").forEach(el => {
    el.style.display = showGradeCol ? "table-cell" : "none";
  });
  document.querySelectorAll(".gvcn-only").forEach(el => {
    el.style.display = (currentUser && currentUser.role === "gvcn") ? "inline-block" : "none";
  });

  // Table body
  const tbody = document.getElementById("studentTableBody");
  tbody.innerHTML = list.map(s => {
    const score = calcTotal(s);
    const isWarn = score < APP_CONFIG.warningThreshold;
    const allowed = canGradeStudent(s);
    return `
      <tr class="${isWarn ? 'row-warning' : ''}">
        <td><strong>${s.id}</strong></td>
        <td>${s.name}</td>
        <td>${s.className} – <strong>Tổ ${s.team}</strong></td>
        <td>${s.sport}</td>
        <td>${getAttendanceBadge(s)}</td>
        <td class="score-pos">+${s.bonus}</td>
        <td class="score-neg">-${s.penalty}</td>
        <td class="score-total">${score}</td>
        <td>${getRankBadge(score)}</td>
        <td style="display:${showGradeCol ? 'table-cell' : 'none'};">
          ${allowed
            ? `<button class="btn btn-primary btn-sm" onclick="openScoreModal('${s.id}')">✏️ Chấm</button>`
            : '<span class="muted" style="font-size:12px;">Khác tổ</span>'}
        </td>
      </tr>
    `;
  }).join("");

  // Top 5 Stars
  const top5 = [...classScope].sort((a, b) => calcTotal(b) - calcTotal(a)).slice(0, 5);
  document.getElementById("topStarsList").innerHTML = top5.map((s, idx) => `
    <li>
      <div><span class="star-rank">#${idx + 1}</span> <strong>${s.name}</strong> <span class="muted">(${s.className} • Tổ ${s.team} • ${s.sport})</span></div>
      <span class="star-score">${calcTotal(s)} điểm</span>
    </li>
  `).join("");

  renderTeamChart(classScope);
  renderTeamsView();
  renderAuditLog(classScope);
}

function renderTeamsView() {
  const targetClass = selectedClass === "ALL" ? "12A1" : selectedClass;
  const clsStudents = studentsData.filter(s => s.className === targetClass);
  document.getElementById("teamsViewTitle").textContent =
    `👥 Sơ đồ chia 4 Tổ – Lớp ${targetClass} (${clsStudents.length} học sinh)` +
    (selectedClass === "ALL" ? " (Đang hiển thị 12A1 – bấm chọn 12A2 hoặc 12A3 ở thanh trên để đổi lớp)" : "");

  const grid = document.getElementById("teamsGrid");
  grid.innerHTML = [1, 2, 3, 4].map(t => {
    const members = clsStudents.filter(s => s.team === t);
    const avg = members.length ? (members.reduce((a, b) => a + calcTotal(b), 0) / members.length).toFixed(1) : "0";
    const itemsHtml = members.map((s, idx) => {
      const allowed = canGradeStudent(s);
      return `
        <li>
          <div>
            <strong>${idx + 1}. ${s.name}</strong>
            <span class="muted">(${s.id} • ${s.sport})</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="score-total" style="font-size:13.5px;">${calcTotal(s)}đ</span>
            ${allowed ? `<button class="btn btn-primary btn-sm" onclick="openScoreModal('${s.id}')">✏️ Chấm</button>` : ''}
          </div>
        </li>
      `;
    }).join("");

    return `
      <div class="team-card">
        <div class="team-card-header">
          <h4>Tổ ${t} (${members.length} tổ viên)</h4>
          <span class="badge badge-blue">TB: ${avg} điểm</span>
        </div>
        <ul class="team-member-list">${itemsHtml}</ul>
      </div>
    `;
  }).join("");
}

function renderRulesTables() {
  document.getElementById("rulesBonusBody").innerHTML = SCORE_RULES.bonus.map(r => `
    <tr>
      <td><span class="badge badge-green">${r.pillar}</span></td>
      <td>${r.label}</td>
      <td class="score-pos">+${r.points} điểm</td>
    </tr>
  `).join("");

  document.getElementById("rulesPenaltyBody").innerHTML = SCORE_RULES.penalty.map(r => `
    <tr>
      <td><span class="badge badge-red">${r.pillar}</span></td>
      <td>${r.label}</td>
      <td class="score-neg">-${r.points} điểm</td>
    </tr>
  `).join("");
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
  if (!allLogs.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="muted" style="text-align:center;padding:18px;">Chưa có lượt chấm điểm nào trong tuần này. Hãy đăng nhập GVCN hoặc Tổ trưởng để bắt đầu chấm điểm.</td></tr>';
    return;
  }
  tbody.innerHTML = allLogs.slice(0, 120).map(l => `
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

function buildChecklists() {
  document.getElementById("bonusChecklist").innerHTML = SCORE_RULES.bonus.map(r => `
    <label class="check-item">
      <input type="checkbox" class="rule-cb" data-type="bonus" data-pillar="${r.pillar}" data-points="${r.points}" data-label="${r.label}" />
      <span><span class="check-pts score-pos">[+${r.points}đ]</span> ${r.label} <span class="muted">(${r.pillar})</span></span>
    </label>
  `).join("");

  document.getElementById("penaltyChecklist").innerHTML = SCORE_RULES.penalty.map(r => `
    <label class="check-item">
      <input type="checkbox" class="rule-cb" data-type="penalty" data-pillar="${r.pillar}" data-points="${-r.points}" data-label="${r.label}" />
      <span><span class="check-pts score-neg">[-${r.points}đ]</span> ${r.label} <span class="muted">(${r.pillar})</span></span>
    </label>
  `).join("");

  document.querySelectorAll(".rule-cb").forEach(cb => cb.addEventListener("change", updatePreviewDelta));
  document.getElementById("modalCustomDelta").addEventListener("input", updatePreviewDelta);
}

function updatePreviewDelta() {
  let sum = 0;
  let cnt = 0;
  document.querySelectorAll(".rule-cb:checked").forEach(cb => {
    sum += parseInt(cb.dataset.points, 10);
    cnt++;
  });
  const customVal = document.getElementById("modalCustomDelta").value;
  if (customVal !== "") {
    sum += (parseInt(customVal, 10) || 0);
    cnt++;
  }
  const el = document.getElementById("modalPreviewDelta");
  if (cnt === 0) {
    el.textContent = "Chưa chọn mục cộng/trừ nào";
    el.style.color = "";
  } else {
    el.textContent = `Tổng thay đổi lần chấm này: ${sum > 0 ? '+' + sum : sum} điểm (${cnt} mục)`;
    el.style.color = sum >= 0 ? "#1e8449" : "#c0392b";
  }
}

window.openScoreModal = function(studentId) {
  const s = studentsData.find(x => x.id === studentId);
  if (!s || !canGradeStudent(s)) return;
  document.getElementById("modalStudentId").value = s.id;
  document.getElementById("modalTitle").textContent = `Chấm điểm: ${s.id} – ${s.name} (${s.className} • Tổ ${s.team})`;
  document.getElementById("modalAttendance").value = s.attendance;
  document.querySelectorAll(".rule-cb").forEach(cb => cb.checked = false);
  document.getElementById("modalCustomDelta").value = "";
  document.getElementById("modalNote").value = "";
  updatePreviewDelta();
  document.getElementById("scoreModal").classList.add("open");
};

function closeScoreModal() {
  document.getElementById("scoreModal").classList.remove("open");
}

function saveScoreUpdate() {
  const id = document.getElementById("modalStudentId").value;
  const s = studentsData.find(x => x.id === id);
  if (!s || !currentUser) return;

  const newAtt = document.getElementById("modalAttendance").value;
  const customDelta = document.getElementById("modalCustomDelta").value;
  const note = document.getElementById("modalNote").value.trim();
  const actor = currentUser.label;

  const now = new Date();
  const timeStr = `${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

  if (s.attendance !== newAtt) {
    s.attendance = newAtt;
    s.needMaterials = (newAtt === "training");
    const attLabel = {
      present: "Có mặt đầy đủ",
      training: "Vắng tập huấn / thi đấu có QĐ (Miễn trừ & bật cờ gửi bài TN THPT)",
      excused: "Nghỉ học có phép hợp lệ",
      unexcused: "Nghỉ học không phép / Bỏ tiết"
    }[newAtt];
    s.logs.push({ time: timeStr, by: actor, pillar: "Nghỉ học", desc: `Cập nhật chuyên cần: ${attLabel}`, delta: 0 });
  }

  document.querySelectorAll(".rule-cb:checked").forEach(cb => {
    const pts = parseInt(cb.dataset.points, 10);
    const pillar = cb.dataset.pillar;
    const label = cb.dataset.label;
    if (pts > 0) s.bonus += pts;
    else s.penalty += Math.abs(pts);
    s.logs.push({
      time: timeStr,
      by: actor,
      pillar,
      desc: note ? `${label} (${note})` : label,
      delta: pts
    });
  });

  if (customDelta !== "") {
    const delta = parseInt(customDelta, 10) || 0;
    if (delta !== 0) {
      if (delta > 0) s.bonus += delta;
      else s.penalty += Math.abs(delta);
      s.logs.push({
        time: timeStr,
        by: actor,
        pillar: "Thi đua",
        desc: note || (delta > 0 ? "Điểm thưởng tùy chỉnh" : "Điểm trừ tùy chỉnh"),
        delta
      });
    }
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
        <span><strong>Bộ môn:</strong> ${s.sport}</span>
        <span><strong>Chuyên cần:</strong> ${getAttendanceBadge(s)}</span>
        <span><strong>Tổng điểm tuần:</strong> <strong class="score-total">${score}</strong> (${getRankBadge(score)})</span>
      </div>
      ${s.attendance === "training" ? '<p style="margin-bottom:10px;color:#5b2c6f;font-weight:600;">📌 Ghi chú ôn thi TN THPT: Học sinh đang đi tập huấn/thi đấu, đã gắn cờ nhắc GV bộ môn gửi tài liệu ôn tập.</p>' : ''}
      ${score < APP_CONFIG.warningThreshold ? '<p style="margin-bottom:10px;color:#c0392b;font-weight:700;">🚨 CẢNH BÁO SỚM: Điểm thi đua tuần dưới 80 điểm. Đề nghị Phụ huynh và HLV phối hợp nhắc nhở.</p>' : ''}
      <div class="table-wrap">
        <table>
          <thead><tr><th>Thời gian</th><th>Người ghi</th><th>Mục</th><th>Chi tiết</th><th>Điểm</th></tr></thead>
          <tbody>${logsHtml || '<tr><td colspan="5">Chưa có ghi nhận nào trong tuần này.</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

function exportCSV() {
  const scope = selectedClass === "ALL" ? studentsData : studentsData.filter(s => s.className === selectedClass);
  const headers = ["MaHS", "HoTen", "Lop", "To", "BoMon", "ChuyenCan", "DiemThuong", "DiemTru", "TongDiem"];
  const rows = scope.map(s => [s.id, `"${s.name}"`, s.className, s.team, `"${s.sport}"`, s.attendance, s.bonus, s.penalty, calcTotal(s)].join(","));
  const csv = "\uFEFF" + headers.join(",") + "\n" + rows.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `Bao_Cao_Thi_Dua_${selectedClass}.csv`;
  a.click();
}

function exportDataJS() {
  const content = `const APP_CONFIG = ${JSON.stringify(APP_CONFIG, null, 2)};\n\nconst SCORE_RULES = ${JSON.stringify(SCORE_RULES, null, 2)};\n\nconst INITIAL_STUDENTS = ${JSON.stringify(studentsData, null, 2)};\n`;
  const blob = new Blob([content], { type: "application/javascript;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "data.js";
  a.click();
  alert("Đã tải xuống tệp data.js mới nhất! Hãy tải đè tệp này lên kho GitHub để đồng bộ công khai cho toàn bộ Phụ huynh & HLV (tự động tạo Git Commit lưu vết).");
}

function updateAuthUI() {
  const banner = document.getElementById("roleBanner");
  const btn = document.getElementById("btnAuth");
  if (!currentUser) {
    banner.style.display = "none";
    btn.textContent = "🔐 Đăng nhập Chấm điểm";
  } else {
    banner.style.display = "flex";
    if (currentUser.role === "gvcn") {
      banner.innerHTML = `<span>🎓 Đang đăng nhập: <strong>Giáo viên chủ nhiệm</strong> (Toàn quyền chấm cả 3 lớp 12A1, 12A2, 12A3)</span>`;
    } else {
      banner.innerHTML = `<span>👤 Đang đăng nhập: <strong>${currentUser.label}</strong> — Chỉ hiển thị và cho phép chấm điểm cho tổ viên Tổ ${currentUser.team} lớp ${currentUser.className}</span>`;
      // Auto switch class tab & team filter to this leader's team
      selectedClass = currentUser.className;
      document.querySelectorAll(".tab-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.class === selectedClass);
      });
      document.getElementById("teamFilter").value = String(currentUser.team);
    }
    btn.textContent = "🔓 Đăng xuất";
  }
  renderAll();
}

function handleLogin() {
  const role = document.getElementById("authRole").value;
  const pin = document.getElementById("authPin").value.trim();
  if (role === "gvcn") {
    if (pin !== APP_CONFIG.gvcnPin) { alert("Sai mã PIN Giáo viên chủ nhiệm!"); return; }
    currentUser = { role: "gvcn", label: "GVCN" };
  } else {
    if (pin !== APP_CONFIG.leaderPin) { alert("Sai mã PIN Tổ trưởng! (Mặc định: 1111)"); return; }
    const cls = document.getElementById("authClass").value;
    const team = parseInt(document.getElementById("authTeam").value, 10);
    currentUser = { role: "leader", className: cls, team, label: `Tổ trưởng Tổ ${team} (${cls})` };
  }
  document.getElementById("authModal").classList.remove("open");
  document.getElementById("authPin").value = "";
  updateAuthUI();
}

document.addEventListener("DOMContentLoaded", () => {
  loadData();
  buildChecklists();
  renderRulesTables();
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
  document.getElementById("btnTheme").addEventListener("click", () => document.body.classList.toggle("dark-mode"));
  document.getElementById("btnExportCSV").addEventListener("click", exportCSV);
  document.getElementById("btnExportJSON").addEventListener("click", exportDataJS);

  document.getElementById("btnAuth").addEventListener("click", () => {
    if (currentUser) {
      currentUser = null;
      document.getElementById("teamFilter").value = "ALL";
      updateAuthUI();
    } else {
      document.getElementById("authModal").classList.add("open");
    }
  });
  document.getElementById("authRole").addEventListener("change", (e) => {
    document.getElementById("leaderScopeBox").style.display = e.target.value === "leader" ? "grid" : "none";
  });
  document.getElementById("closeAuthModal").addEventListener("click", () => document.getElementById("authModal").classList.remove("open"));
  document.getElementById("btnCancelAuth").addEventListener("click", () => document.getElementById("authModal").classList.remove("open"));
  document.getElementById("btnConfirmLogin").addEventListener("click", handleLogin);

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    if (confirm("Đặt lại điểm thưởng/trừ về 0 cho tuần học mới?")) {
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

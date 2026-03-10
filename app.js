/* ═══════════════════════════════════════════════
   UTM Timetable Generator — app.js
   ═══════════════════════════════════════════════
   Depends on:
     • COURSES  — injected by data.js
     • DOM built in index.html
   ═══════════════════════════════════════════════ */

/* ════════════════════════════════
   CONFIG
════════════════════════════════ */
const TIME_SLOTS = [
  '08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00',
  '12:00 - 01:00',                                                         // LUNCH
  '01:00 - 02:00', '02:00 - 03:00', '03:00 - 04:00', '04:00 - 05:00',
  '05:00 - 06:00', '06:00 - 07:00', '07:00 - 08:00',
  '08:00 - 09:00 (eve)', '09:00 - 10:00 (eve)', '10:00 - 11:00 (eve)',
];

const LUNCH_IDX = 4;

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const DAY_MS = {
  Monday:    'Isnin',
  Tuesday:   'Selasa',
  Wednesday: 'Rabu',
  Thursday:  'Khamis',
  Friday:    'Jumaat',
};

const COLORS = [
  '#4f8ef7', '#10b981', '#f59e0b', '#f05252',
  '#8b5cf6', '#ec4899', '#14b8a6', '#f97316',
  '#6366f1', '#22c55e', '#fbbf24', '#a78bfa',
];

/* ════════════════════════════════
   STATE
════════════════════════════════ */
// selected  : { [courseCode]: sectionKey }  e.g. { 'BIT33703': 'S1' }
// colorMap  : { [courseCode]: colorIndex }
let selected = {};
let colorMap  = {};
let colorIdx  = 0;
let filtered  = [];   // currently visible course codes in the list

/* ════════════════════════════════
   INIT
════════════════════════════════ */
function init() {
  filtered = Object.keys(COURSES).sort();
  renderList(filtered);
  document.getElementById('cnt-all').textContent = filtered.length;
}

/* ════════════════════════════════
   COURSE LIST
════════════════════════════════ */

/** Filter list by search query */
function filterList() {
  const q = document.getElementById('srch').value.toLowerCase();
  filtered = Object.keys(COURSES)
    .filter(c => c.toLowerCase().includes(q) || COURSES[c].name.toLowerCase().includes(q))
    .sort();
  renderList(filtered);
  document.getElementById('cnt-all').textContent = filtered.length;
}

/** Render the course list with divider between available and unavailable */
function renderList(codes) {
  const el = document.getElementById('clist');
  el.innerHTML = '';

  // Sort: courses with sections first, then unavailable at bottom
  const sorted = [...codes].sort((a, b) => {
    const aHas = Object.keys(COURSES[a].sections || {}).length > 0;
    const bHas = Object.keys(COURSES[b].sections || {}).length > 0;
    if (aHas && !bHas) return -1;
    if (!aHas && bHas) return  1;
    return a.localeCompare(b);
  });

  let dividerShown = false;

  sorted.forEach(code => {
    const c       = COURSES[code];
    const secCount = Object.keys(c.sections || {}).length;
    const isSel   = code in selected;
    const noSec   = secCount === 0;

    // Insert divider before first unavailable course
    if (noSec && !dividerShown) {
      dividerShown = true;
      const div = document.createElement('div');
      div.className = 'clist-divider';
      div.textContent = 'Tiada Jadual Dalam Sistem';
      el.appendChild(div);
    }

    const item = document.createElement('div');
    item.className = `citem${isSel ? ' sel' : ''}${noSec ? ' no-sec' : ''}`;
    item.innerHTML = `
      <div class="cbox"></div>
      <div class="cinfo">
        <div class="ccode">${code}</div>
        <div class="cname">${c.name}</div>
      </div>
      <div class="csec-count">${noSec ? '—' : secCount > 1 ? secCount + ' sec' : '1 sec'}</div>
    `;
    if (!noSec) item.onclick = () => toggleCourse(code);
    el.appendChild(item);
  });
}

/** Toggle a course in/out of the selection */
function toggleCourse(code) {
  if (code in selected) {
    delete selected[code];
    delete colorMap[code];
  } else {
    const secs = Object.keys(COURSES[code].sections || {});
    selected[code] = secs[0] || null;          // auto-pick first section
    colorMap[code]  = colorIdx % COLORS.length;
    colorIdx++;
  }
  renderList(filtered);
  renderSelArea();
  updateUI();
}

/** Remove a course from the sidebar chip area */
function removeSelected(code) {
  delete selected[code];
  delete colorMap[code];
  renderList(filtered);
  renderSelArea();
  updateUI();
}

/* ════════════════════════════════
   SELECTION AREA  (sidebar panel 2)
════════════════════════════════ */

/** Pick a specific section for a course */
function pickSection(code, sec) {
  selected[code] = sec;
  renderSelArea();
  checkConflicts();
  updateGenBtn();
}

/** Render the "Subjek & Section" panel */
function renderSelArea() {
  const area  = document.getElementById('sel-area');
  const panel = document.getElementById('sel-panel');
  const codes = Object.keys(selected);

  if (codes.length === 0) {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  document.getElementById('cnt-sel').textContent = codes.length;

  // Live credit total in header
  const cred = totalCredits();
  const credEl = document.getElementById('cnt-credits');
  if (credEl) {
    credEl.textContent = cred + ' kredit';
    credEl.style.color = cred > 20 ? '#f87171' : cred >= 12 ? '#34d399' : '#fcd34d';
  }
  area.innerHTML = '';

  codes.forEach(code => {
    const c      = COURSES[code];
    const secs   = Object.keys(c.sections || {});
    const chosen = selected[code];
    const col    = COLORS[colorMap[code]];

    const credits = getCredits(code);
    const pillsHTML = secs.map(s => {
      const isActive  = chosen === s;
      const hasConflict = isConflictSection(code, s);
      return `<div
        class="sec-pill${isActive ? ' active' : ''}${hasConflict ? ' conflict' : ''}"
        onclick="pickSection('${code}','${s}')"
      >${s}${hasConflict && !isActive ? ' ⚠' : ''}</div>`;
    }).join('');

    const block = document.createElement('div');
    block.className = 'sel-course-block';
    block.style.borderLeft   = `3px solid ${col}`;
    block.style.paddingLeft  = '14px';
    block.innerHTML = `
      <div class="sel-top">
        <span class="sel-code" style="color:${col}">${code}</span>
        <span style="display:flex;align-items:center;gap:8px">
          <span class="credit-badge">${credits} kredit</span>
          <span class="sel-remove" onclick="removeSelected('${code}')">×</span>
        </span>
      </div>
      <div class="sel-name">${c.name}</div>
      <div class="sec-pills">${pillsHTML}</div>
    `;
    area.appendChild(block);
  });
}

/* ════════════════════════════════
   CONFLICT DETECTION
════════════════════════════════ */

/**
 * Returns true if choosing `targetSec` for `targetCode` would clash
 * with any already-chosen section of another course.
 */
function isConflictSection(targetCode, targetSec) {
  const targetSlots = COURSES[targetCode].sections[targetSec] || [];
  const targetKeys  = new Set(targetSlots.map(s => `${s.day}|${s.time}`));

  for (const [code, sec] of Object.entries(selected)) {
    if (code === targetCode) continue;
    const slots = COURSES[code].sections[sec] || [];
    for (const slot of slots) {
      if (targetKeys.has(`${slot.day}|${slot.time}`)) return true;
    }
  }
  return false;
}

/**
 * Checks all selected courses for clashes.
 * Updates the sidebar hint and returns conflict strings.
 */
function checkConflicts() {
  const timeMap   = {};
  const conflicts = [];

  for (const [code, sec] of Object.entries(selected)) {
    const slots = COURSES[code].sections[sec] || [];
    for (const slot of slots) {
      const key = `${slot.day}|${slot.time}`;
      if (!timeMap[key]) timeMap[key] = [];
      timeMap[key].push(code);
    }
  }

  for (const [key, codes] of Object.entries(timeMap)) {
    if (codes.length > 1) {
      const [day, time] = key.split('|');
      conflicts.push(`${DAY_MS[day]} ${time}: ${codes.join(' & ')}`);
    }
  }

  const hint = document.getElementById('conflict-hint');
  if (conflicts.length) {
    hint.style.display = 'block';
    hint.innerHTML = '⚠ Konflik: ' + conflicts.join('<br>⚠ ');
  } else {
    hint.style.display = 'none';
  }

  return conflicts;
}

/* ════════════════════════════════
   UI HELPERS
════════════════════════════════ */
function updateUI() {
  checkConflicts();
  updateGenBtn();
}

function updateGenBtn() {
  document.getElementById('btn-gen').disabled = Object.keys(selected).length === 0;
}

/* ════════════════════════════════
   GENERATE TIMETABLE
════════════════════════════════ */
function generate() {
  const conflicts = checkConflicts();

  // ── Build the grid ──
  const grid = {};
  DAYS.forEach(d => {
    grid[d] = {};
    TIME_SLOTS.forEach(t => { grid[d][t] = []; });
  });

  for (const [code, sec] of Object.entries(selected)) {
    const slots = COURSES[code].sections[sec] || [];
    slots.forEach(slot => {
      if (grid[slot.day]?.[slot.time] !== undefined) {
        grid[slot.day][slot.time].push({ code, sec, ...slot, ci: colorMap[code] });
      }
    });
  }

  // ── Stats ──
  let lectures = 0, labs = 0, tuts = 0;
  for (const [code, sec] of Object.entries(selected)) {
    (COURSES[code].sections[sec] || []).forEach(s => {
      if (s.type === 'Lecture')    lectures++;
      else if (s.type === 'Lab/Amali') labs++;
      else                         tuts++;
    });
  }

  // ── Update header ──
  document.getElementById('tt-title').textContent =
    `Jadual — ${Object.keys(selected).length} Subjek`;

  // ── Conflict strip ──
  const strip = document.getElementById('conflict-strip');
  if (conflicts.length) {
    strip.style.display = 'block';
    strip.innerHTML = `⚠ <strong>Konflik Masa:</strong> ${conflicts.join(' · ')}`;
  } else {
    strip.style.display = 'none';
  }

  // ── Render table ──
  let html = buildTableHTML(grid);

  // ── Stats row ──
  html += buildStatsHTML(lectures, labs, conflicts.length);

  // ── Legend ──
  html += buildLegendHTML();

  document.getElementById('tt-body').innerHTML = html;
  document.getElementById('tt-body').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ── Table HTML builder ── */
function buildTableHTML(grid) {
  let html = `<div class="tt-scroll"><table class="tt-table"><thead><tr>
    <th class="day-th">Hari</th>`;

  TIME_SLOTS.forEach((t, i) => {
    const isLunch = i === LUNCH_IDX;
    const label   = t.replace(' (eve)', '★').replace(' - ', '-');
    html += `<th${isLunch ? ' style="background:rgba(0,0,0,.2)"' : ''}>${label}</th>`;
  });
  html += `</tr></thead><tbody>`;

  DAYS.forEach(day => {
    html += `<tr><td class="day-td">${DAY_MS[day]}</td>`;
    TIME_SLOTS.forEach((time, i) => {
      html += buildCellHTML(day, time, i, grid[day][time]);
    });
    html += `</tr>`;
  });

  html += `</tbody></table></div>`;
  return html;
}

/* ── Single cell HTML builder ── */
function buildCellHTML(day, time, idx, entries) {
  if (idx === LUNCH_IDX) {
    return `<td class="lunch-cell"><div class="lunch-label">REHAT</div></td>`;
  }
  if (entries.length === 0) return `<td></td>`;

  if (entries.length === 1) {
    const e         = entries[0];
    const typeShort = typeLabel(e.type);
    const venue     = (e.venue || '').replace('I-', '').substring(0, 12);
    return `<td>
      <div class="slot c${e.ci} type-${typeShort}"
           title="${e.code} ${e.sec}&#10;${e.type}&#10;${day} ${time}&#10;${e.venue}&#10;${e.lecturer}">
        <div class="slot-code">${e.code}</div>
        <div class="slot-meta">${e.sec} <span class="slot-type-badge">${typeShort}</span></div>
        ${venue ? `<div class="slot-venue">${venue}</div>` : ''}
      </div>
    </td>`;
  }

  // Multiple entries → conflict
  const h = Math.floor(54 / entries.length);
  let inner = '';
  entries.forEach((e, i) => {
    inner += `<div class="conflict-inner"
      style="height:${h}px; top:${i * (h + 2) + 2}px">
      <div class="slot-code">⚠ ${e.code}</div>
      <div style="font-size:8px;opacity:.7">${typeLabel(e.type)} · ${e.sec}</div>
    </div>`;
  });
  return `<td class="conflict-cell">${inner}</td>`;
}

/* ── Stats row builder ── */
function buildStatsHTML(lectures, labs, conflictCount) {
  const conflictColor = conflictCount > 0 ? 'var(--red)' : 'var(--green)';
  const credits = totalCredits();
  const creditColor = credits > 20 ? 'var(--red)' : credits >= 12 ? 'var(--green)' : 'var(--yellow)';
  return `<div class="stat-row">
    <div class="stat">
      <div class="stat-n" style="color:var(--accent)">${Object.keys(selected).length}</div>
      <div class="stat-l">Subjek</div>
    </div>
    <div class="stat">
      <div class="stat-n" style="color:${creditColor}">${credits}</div>
      <div class="stat-l">Jumlah Kredit</div>
    </div>
    <div class="stat">
      <div class="stat-n" style="color:#93c5fd">${lectures}</div>
      <div class="stat-l">Kuliah (K)</div>
    </div>
    <div class="stat">
      <div class="stat-n" style="color:#6ee7b7">${labs}</div>
      <div class="stat-l">Amali (A)</div>
    </div>
    <div class="stat">
      <div class="stat-n" style="color:${conflictColor}">${conflictCount}</div>
      <div class="stat-l">Konflik</div>
    </div>
  </div>`;
}

/* ── Legend builder ── */
function buildLegendHTML() {
  let html = `<div class="legend"><span class="legend-t">Subjek:</span>`;
  Object.keys(selected).forEach(code => {
    html += `<div class="legend-item">
      <div class="legend-dot" style="background:${COLORS[colorMap[code]]}"></div>
      ${code} (${selected[code]})
    </div>`;
  });
  html += `
    <div class="legend-sep"></div>
    <div class="legend-item" style="color:var(--muted)">★ = Malam</div>
    <div class="legend-item" style="color:var(--muted)">K=Kuliah &nbsp; A=Amali &nbsp; T=Tutorial</div>
  </div>`;
  return html;
}

/* ════════════════════════════════
   UTILITY
════════════════════════════════ */
function typeLabel(type) {
  if (type === 'Lecture')    return 'K';
  if (type === 'Lab/Amali')  return 'A';
  return 'T';
}

/**
 * Parse credit hours from course code.
 * Convention: last 2 digits = credits  e.g. BIT33703 → 03 → 3 credits
 */
function getCredits(code) {
  const match = code.match(/(\d{2})$/);
  if (!match) return 0;
  return parseInt(match[1], 10);
}

/** Total credits for all currently selected courses */
function totalCredits() {
  return Object.keys(selected).reduce((sum, code) => sum + getCredits(code), 0);
}

/* ════════════════════════════════
   BOOT
════════════════════════════════ */
document.addEventListener('DOMContentLoaded', init);

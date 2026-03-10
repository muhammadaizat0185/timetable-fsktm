/* ═══════════════════════════════════════════════
   UTM Timetable Generator — app.js
   ═══════════════════════════════════════════════ */

const TIME_SLOTS = [
  '08:00 - 09:00','09:00 - 10:00','10:00 - 11:00','11:00 - 12:00',
  '12:00 - 01:00',
  '01:00 - 02:00','02:00 - 03:00','03:00 - 04:00','04:00 - 05:00',
  '05:00 - 06:00','06:00 - 07:00','07:00 - 08:00',
  '08:00 - 09:00 (eve)','09:00 - 10:00 (eve)','10:00 - 11:00 (eve)',
];
const LUNCH_IDX = 4;
const DAYS      = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
const DAY_MS    = { Monday:'Isnin', Tuesday:'Selasa', Wednesday:'Rabu', Thursday:'Khamis', Friday:'Jumaat' };
const COLORS    = ['#4f8ef7','#10b981','#f59e0b','#f05252','#8b5cf6','#ec4899','#14b8a6','#f97316','#6366f1','#22c55e','#fbbf24','#a78bfa'];

let selected = {}, colorMap = {}, colorIdx = 0, filtered = [];

/* ════ INIT ════ */
function init() {
  filtered = Object.keys(COURSES).sort();
  renderList(filtered);
  document.getElementById('cnt-all').textContent = filtered.length;
  renderTimetable();
}

/* ════ COURSE LIST ════ */
function filterList() {
  const q = document.getElementById('srch').value.toLowerCase();
  filtered = Object.keys(COURSES)
    .filter(c => c.toLowerCase().includes(q) || COURSES[c].name.toLowerCase().includes(q))
    .sort();
  renderList(filtered);
  document.getElementById('cnt-all').textContent = filtered.length;
}

function renderList(codes) {
  const el = document.getElementById('clist');
  el.innerHTML = '';
  const sorted = [...codes].sort((a, b) => {
    const aH = Object.keys(COURSES[a].sections||{}).length > 0;
    const bH = Object.keys(COURSES[b].sections||{}).length > 0;
    if (aH && !bH) return -1; if (!aH && bH) return 1;
    return a.localeCompare(b);
  });
  let divShown = false;
  sorted.forEach(code => {
    const c = COURSES[code];
    const secCount = Object.keys(c.sections||{}).length;
    const isSel = code in selected, noSec = secCount === 0;
    if (noSec && !divShown) {
      divShown = true;
      const d = document.createElement('div');
      d.className = 'clist-divider'; d.textContent = 'Tiada Jadual Dalam Sistem';
      el.appendChild(d);
    }
    const item = document.createElement('div');
    item.className = `citem${isSel?' sel':''}${noSec?' no-sec':''}`;
    item.innerHTML = `<div class="cbox"></div><div class="cinfo"><div class="ccode">${code}</div><div class="cname">${c.name}</div></div><div class="csec-count">${noSec?'—':secCount>1?secCount+' sec':'1 sec'}</div>`;
    if (!noSec) item.onclick = () => toggleCourse(code);
    el.appendChild(item);
  });
}

function toggleCourse(code) {
  if (code in selected) { delete selected[code]; delete colorMap[code]; }
  else {
    const secs = Object.keys(COURSES[code].sections||{});
    selected[code] = secs[0]||null;
    colorMap[code] = colorIdx % COLORS.length; colorIdx++;
  }
  renderList(filtered); renderSelArea(); renderTimetable();
}

function removeSelected(code) {
  delete selected[code]; delete colorMap[code];
  renderList(filtered); renderSelArea(); renderTimetable();
}

/* ════ SELECTION AREA ════ */
function pickSection(code, sec) {
  selected[code] = sec; renderSelArea(); renderTimetable();
}

function renderSelArea() {
  const area = document.getElementById('sel-area');
  const panel = document.getElementById('sel-panel');
  const codes = Object.keys(selected);
  if (codes.length === 0) { panel.style.display = 'none'; return; }
  panel.style.display = 'block';
  document.getElementById('cnt-sel').textContent = codes.length;
  const cred = totalCredits();
  const credEl = document.getElementById('cnt-credits');
  if (credEl) {
    credEl.textContent = cred + ' kredit';
    credEl.style.color = cred > 20 ? '#f87171' : cred >= 12 ? '#34d399' : '#fcd34d';
  }
  area.innerHTML = '';
  codes.forEach(code => {
    const c = COURSES[code], secs = Object.keys(c.sections||{});
    const chosen = selected[code], col = COLORS[colorMap[code]];
    const credits = getCredits(code);
    const pillsHTML = secs.map(s => {
      const isActive = chosen===s, hasConflict = isConflictSection(code, s);
      return `<div class="sec-pill${isActive?' active':''}${hasConflict?' conflict':''}" onclick="pickSection('${code}','${s}')">${s}${hasConflict&&!isActive?' ⚠':''}</div>`;
    }).join('');
    const block = document.createElement('div');
    block.className = 'sel-course-block';
    block.style.borderLeft = `3px solid ${col}`; block.style.paddingLeft = '14px';
    block.innerHTML = `
      <div class="sel-top">
        <span class="sel-code" style="color:${col}">${code}</span>
        <span style="display:flex;align-items:center;gap:8px">
          <span class="credit-badge">${credits} kredit</span>
          <span class="sel-remove" onclick="removeSelected('${code}')">×</span>
        </span>
      </div>
      <div class="sel-name">${c.name}</div>
      <div class="sec-pills">${pillsHTML}</div>`;
    area.appendChild(block);
  });
}

/* ════ CONFLICT DETECTION ════ */
function getOccupiedSlots(slot) {
  const keys = [];
  const startIdx = TIME_SLOTS.indexOf(slot.time_start);
  if (startIdx === -1) return keys;
  for (let i = 0; i < (slot.duration||1); i++) {
    if (startIdx+i < TIME_SLOTS.length) keys.push(`${slot.day}|${startIdx+i}`);
  }
  return keys;
}

function isConflictSection(targetCode, targetSec) {
  const targetSlots = COURSES[targetCode].sections[targetSec]||[];
  const targetKeys = new Set(targetSlots.flatMap(s => getOccupiedSlots(s)));
  for (const [code, sec] of Object.entries(selected)) {
    if (code === targetCode) continue;
    for (const slot of (COURSES[code].sections[sec]||[])) {
      for (const k of getOccupiedSlots(slot)) { if (targetKeys.has(k)) return true; }
    }
  }
  return false;
}

function checkConflicts() {
  const timeMap = {}, conflicts = [];
  for (const [code, sec] of Object.entries(selected)) {
    (COURSES[code].sections[sec]||[]).forEach(slot => {
      getOccupiedSlots(slot).forEach(key => {
        if (!timeMap[key]) timeMap[key] = [];
        timeMap[key].push(code);
      });
    });
  }
  const seen = new Set();
  for (const [key, codes] of Object.entries(timeMap)) {
    if (codes.length > 1) {
      const uniq = [...new Set(codes)];
      const msg = `${DAY_MS[key.split('|')[0]]} ${TIME_SLOTS[+key.split('|')[1]]}: ${uniq.join(' & ')}`;
      if (!seen.has(msg)) { seen.add(msg); conflicts.push(msg); }
    }
  }
  return conflicts;
}

/* ════ REALTIME TIMETABLE ════ */
function renderTimetable() {
  const body = document.getElementById('tt-body');
  if (Object.keys(selected).length === 0) {
    body.innerHTML = `<div class="empty"><div class="empty-ico">📋</div><h3>Tiada Subjek Dipilih</h3><p>Pilih subjek dari senarai dan tetapkan section</p></div>`;
    document.getElementById('tt-title').textContent = 'Jadual Waktu';
    document.getElementById('conflict-strip').style.display = 'none';
    return;
  }

  const conflicts = checkConflicts();
  document.getElementById('tt-title').textContent = `Jadual — ${Object.keys(selected).length} Subjek`;
  const strip = document.getElementById('conflict-strip');
  if (conflicts.length) { strip.style.display='block'; strip.innerHTML=`⚠ <strong>Konflik Masa:</strong> ${conflicts.join(' · ')}`; }
  else strip.style.display = 'none';

  // Build grid
  const grid = {};
  DAYS.forEach(d => { grid[d]={}; TIME_SLOTS.forEach((_,i)=>{ grid[d][i]=null; }); });

  for (const [code, sec] of Object.entries(selected)) {
    (COURSES[code].sections[sec]||[]).forEach(slot => {
      const si = TIME_SLOTS.indexOf(slot.time_start);
      if (si === -1) return;
      const dur = slot.duration||1;
      if (grid[slot.day][si] === null) {
        grid[slot.day][si] = { code, sec, ...slot, ci: colorMap[code], colspan: dur };
      } else {
        if (!Array.isArray(grid[slot.day][si])) grid[slot.day][si] = [grid[slot.day][si]];
        grid[slot.day][si].push({ code, sec, ...slot, ci: colorMap[code], colspan: 1 });
      }
      for (let i = 1; i < dur; i++) {
        if (si+i < TIME_SLOTS.length && grid[slot.day][si+i] === null)
          grid[slot.day][si+i] = 'skip';
      }
    });
  }

  let lectures=0, labs=0;
  for (const [code, sec] of Object.entries(selected)) {
    (COURSES[code].sections[sec]||[]).forEach(s => {
      if (s.type==='Lecture') lectures++; else if (s.type==='Lab/Amali') labs++;
    });
  }

  body.innerHTML = buildTableHTML(grid) + buildStatsHTML(lectures, labs, conflicts.length) + buildLegendHTML();
}

function buildTableHTML(grid) {
  let html = `<div class="tt-scroll"><table class="tt-table"><thead><tr><th class="day-th">Hari</th>`;
  TIME_SLOTS.forEach((t, i) => {
    const label = i===LUNCH_IDX ? '12-1' : t.replace(' (eve)','★').replace(' - ','-');
    html += `<th${i===LUNCH_IDX?' style="background:rgba(0,0,0,.2)"':''}>${label}</th>`;
  });
  html += `</tr></thead><tbody>`;
  DAYS.forEach(day => {
    html += `<tr><td class="day-td">${DAY_MS[day]}</td>`;
    TIME_SLOTS.forEach((time, i) => {
      const cell = grid[day][i];
      if (cell === 'skip') return;
      if (i === LUNCH_IDX) { html += `<td class="lunch-cell"><div class="lunch-label">REHAT</div></td>`; return; }
      if (cell === null) { html += `<td></td>`; return; }
      if (Array.isArray(cell)) {
        const h = Math.floor(54/cell.length);
        let inner = cell.map((e,idx) => `<div class="conflict-inner" style="height:${h}px;top:${idx*(h+2)+2}px"><div class="slot-code">⚠ ${e.code}</div><div style="font-size:8px;opacity:.7">${typeLabel(e.type)}·${e.sec}</div></div>`).join('');
        html += `<td class="conflict-cell">${inner}</td>`; return;
      }
      const e = cell, ts = typeLabel(e.type);
      const venue = (e.venue||'').replace('I-','').substring(0,16);
      const cs = e.colspan>1 ? ` colspan="${e.colspan}"` : '';
      html += `<td${cs}><div class="slot c${e.ci} type-${ts}" title="${e.code} ${e.sec}&#10;${e.type}&#10;${e.day} ${e.time_start}–${e.time_end||''}&#10;${e.venue}&#10;${e.lecturer}">
        <div class="slot-code">${e.code}</div>
        <div class="slot-meta">${e.sec} <span class="slot-type-badge">${ts}</span></div>
        ${venue?`<div class="slot-venue">${venue}</div>`:''}
        ${e.duration>1?`<div class="slot-dur">${e.duration}j</div>`:''}
      </div></td>`;
    });
    html += `</tr>`;
  });
  return html + `</tbody></table></div>`;
}

function buildStatsHTML(lectures, labs, conflictCount) {
  const cc = conflictCount>0?'var(--red)':'var(--green)';
  const cr = totalCredits();
  const crc = cr>20?'var(--red)':cr>=12?'var(--green)':'var(--yellow)';
  return `<div class="stat-row">
    <div class="stat"><div class="stat-n" style="color:var(--accent)">${Object.keys(selected).length}</div><div class="stat-l">Subjek</div></div>
    <div class="stat"><div class="stat-n" style="color:${crc}">${cr}</div><div class="stat-l">Jumlah Kredit</div></div>
    <div class="stat"><div class="stat-n" style="color:#93c5fd">${lectures}</div><div class="stat-l">Kuliah (K)</div></div>
    <div class="stat"><div class="stat-n" style="color:#6ee7b7">${labs}</div><div class="stat-l">Amali (A)</div></div>
    <div class="stat"><div class="stat-n" style="color:${cc}">${conflictCount}</div><div class="stat-l">Konflik</div></div>
  </div>`;
}

function buildLegendHTML() {
  let html = `<div class="legend"><span class="legend-t">Subjek:</span>`;
  Object.keys(selected).forEach(code => {
    html += `<div class="legend-item"><div class="legend-dot" style="background:${COLORS[colorMap[code]]}"></div>${code} (${selected[code]})</div>`;
  });
  return html + `<div class="legend-sep"></div><div class="legend-item" style="color:var(--muted)">★=Malam</div><div class="legend-item" style="color:var(--muted)">K=Kuliah A=Amali T=Tutorial</div></div>`;
}

/* ════ UTILITY ════ */
function typeLabel(t) { return t==='Lecture'?'K':t==='Lab/Amali'?'A':'T'; }
function getCredits(code) { const m=code.match(/(\d{2})$/); return m?parseInt(m[1],10):0; }
function totalCredits() { return Object.keys(selected).reduce((s,c)=>s+getCredits(c),0); }

document.addEventListener('DOMContentLoaded', init);

const HABITS = [
  { name:"Morning Aptitude",   time:"6:15 – 7:00 AM" },
  { name:"Get Ready & Food",   time:"7:00 – 7:45 AM" },
  { name:"College / Deep Work",time:"9:00 AM – 5:00 PM" },
  { name:"Skill Development",  time:"6:15 – 7:15 PM" },
  { name:"College Work",       time:"7:45 – 8:45 PM" },
  { name:"Evening Aptitude",   time:"8:45 – 9:15 PM" },
  { name:"Wind Down & Plan",   time:"9:15 – 9:30 PM" },
];
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const RING_CIRC = 182.2;
const STORAGE_KEY = 'studyLogState';

// state[habitIndex][dayIndex] = bool
let state = HABITS.map(() => Array(7).fill(false));

function loadState(){
  try{
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if(raw){
      const parsed = JSON.parse(raw);
      if(Array.isArray(parsed) && parsed.length === HABITS.length){
        state = parsed;
      }
    }
  }catch(e){ /* storage unavailable — in-memory state is used instead */ }
}

function saveState(){
  try{
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }catch(e){ /* storage unavailable — progress persists for this session only */ }
}

function todayIndex(){
  const js = new Date().getDay(); // 0=Sun..6=Sat
  return js === 0 ? 6 : js - 1;   // convert to Mon=0..Sun=6
}

function buildGrid(){
  const tbody = document.getElementById('gridBody');
  tbody.innerHTML = '';
  const tIdx = todayIndex();

  HABITS.forEach((habit, hIdx) => {
    const tr = document.createElement('tr');

    const th = document.createElement('th');
    th.innerHTML = `${habit.name}<span class="time">${habit.time}</span>`;
    tr.appendChild(th);

    DAYS.forEach((d, dIdx) => {
      const td = document.createElement('td');
      if(dIdx === tIdx) td.classList.add('is-today');

      const btn = document.createElement('button');
      btn.className = 'stamp-btn';
      btn.setAttribute('aria-label', `${habit.name} — ${DAYS[dIdx]}`);
      btn.setAttribute('aria-pressed', state[hIdx][dIdx] ? 'true' : 'false');
      btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none">
          <path d="M4 12.5L9.5 18L20 6" stroke="#2F7A56" stroke-width="3.2"
                stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      if(state[hIdx][dIdx]) btn.classList.add('checked');

      btn.addEventListener('click', () => {
        state[hIdx][dIdx] = !state[hIdx][dIdx];
        btn.classList.toggle('checked');
        btn.setAttribute('aria-pressed', state[hIdx][dIdx] ? 'true' : 'false');
        saveState();
        updateStats();
      });

      td.appendChild(btn);
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });

  document.querySelectorAll('thead th[data-day]').forEach(th => {
    if(Number(th.dataset.day) === tIdx) th.classList.add('is-today');
  });
}

function updateStats(){
  const tIdx = todayIndex();

  const doneToday = HABITS.reduce((sum, _, hIdx) => sum + (state[hIdx][tIdx] ? 1 : 0), 0);
  const total = HABITS.length;
  const pct = doneToday / total;
  document.getElementById('ringFg').style.strokeDashoffset = String(RING_CIRC * (1 - pct));
  document.getElementById('ringLabel').textContent = `${doneToday}/${total}`;

  let filled = 0;
  state.forEach(row => row.forEach(v => { if(v) filled++; }));
  const weekPct = Math.round((filled / (HABITS.length * 7)) * 100);
  document.getElementById('weekPct').textContent = `${weekPct}%`;

  let streak = 0;
  for(let d = 0; d < 7; d++){
    const dayFull = HABITS.every((_, hIdx) => state[hIdx][d]);
    if(dayFull) streak++;
    else break;
  }
  document.getElementById('streakNum').textContent = streak;

  const names = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  document.getElementById('todayName').textContent = names[tIdx];
  document.getElementById('todaySub').textContent =
    doneToday === total
      ? "All habits stamped for today. Well done."
      : `${total - doneToday} habit${total - doneToday === 1 ? '' : 's'} left to stamp today.`;
}

document.getElementById('resetBtn').addEventListener('click', () => {
  state = HABITS.map(() => Array(7).fill(false));
  saveState();
  buildGrid();
  updateStats();
});

loadState();
buildGrid();
updateStats();

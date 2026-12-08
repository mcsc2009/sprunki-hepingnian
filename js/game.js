/* ============================================================
 * game.js — 主逻辑：舞台渲染、拖拽、状态、控制、彩蛋检测
 * ============================================================ */

const SLOT_COUNT = 7;
let slots = Array(SLOT_COUNT).fill(null); // 每项 {roleId, muted}
const playedEggs = new Set();              // 当前在场已播过的彩蛋（角色变动时重置）

const $ = id => document.getElementById(id);

/* loadImg() 定义在 data.js（所有模块共用） */

/* ---------- 渲染舞台上的 7 个音轨位 ---------- */
function renderSlots() {
  const el = $('slots');
  el.innerHTML = '';
  slots.forEach((s, i) => {
    const d = document.createElement('div');
    d.className = 'slot' + (s ? ' filled' : '');
    d.dataset.i = i;
    if (s) {
      const r = roleById(s.roleId);
      const av = document.createElement('div');
      av.className = 'slot-avatar';
      av.appendChild(loadImg(`角色图片/${r.img}`, r.name, im => {
        im.replaceWith(Object.assign(document.createElement('div'), {
          className: 'slot-avatar',
          textContent: '🖼',
          style: 'display:flex;align-items:center;justify-content:center;font-size:52px;opacity:.4'
        }));
      }));
      d.appendChild(av);
      const nm = document.createElement('div');
      nm.className = 'slot-name';
      nm.textContent = r.name;
      d.appendChild(nm);
      const rm = document.createElement('div');
      rm.className = 'slot-remove';
      rm.title = '移除';
      rm.textContent = '✕';
      d.appendChild(rm);
      rm.onclick = e => {
        e.stopPropagation();
        slots[i] = null;
        onSlotsChanged();
      };
    } else {
      // 原版的灰色剪影：用 CSS 画的小人形状
      d.innerHTML = '<div class="silhouette"><div class="sil-head"></div><div class="sil-body"></div></div>';
    }
    d.addEventListener('dragover', e => { e.preventDefault(); d.classList.add('dragover'); });
    d.addEventListener('dragleave', () => d.classList.remove('dragover'));
    d.addEventListener('drop', e => {
      e.preventDefault(); d.classList.remove('dragover');
      const id = e.dataTransfer.getData('text/plain');
      if (roleById(id)) { slots[i] = { roleId: id, muted: false }; onSlotsChanged(); }
    });
    el.appendChild(d);
  });
}

/* ---------- 渲染底部图标栏（4 类 × 5） ---------- */
function renderPool() {
  const bar = $('iconbar');
  bar.innerHTML = '';
  Object.keys(CATS).forEach(cat => {
    const c = CATS[cat];
    const group = document.createElement('div');
    group.className = 'icon-group';
    group.style.setProperty('--cat-color', c.color);
    group.innerHTML = `<div class="group-head">${c.icon} ${c.name}</div><div class="icons"></div>`;
    const icons = group.querySelector('.icons');
    ROLES.filter(r => r.cat === cat).forEach(r => {
      const used = slots.some(s => s && s.roleId === r.id);
      const el = document.createElement('div');
      el.className = 'icon' + (used ? ' used' : '');
      el.draggable = !used;
      el.title = r.name + '（' + r.cn + '）';
      el.appendChild(loadImg(`角色图片/${r.img}`, r.name, im => {
        im.style.opacity = '.25';
      }));
      el.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', r.id);
        el.classList.add('dragging');
      });
      el.addEventListener('dragend', () => el.classList.remove('dragging'));
      el.addEventListener('click', () => {
        if (used) return;
        const empty = slots.findIndex(s => !s);
        if (empty >= 0) { slots[empty] = { roleId: r.id, muted: false }; onSlotsChanged(); }
      });
      icons.appendChild(el);
    });
    bar.appendChild(group);
  });
}

function renderAll() { renderSlots(); renderPool(); updateEggCount(); }

/* ---------- 节拍高亮 ---------- */
function flashSlot(index) {
  const d = $('slots').children[index];
  if (!d) return;
  d.classList.add('playing');
  setTimeout(() => d.classList.remove('playing'), 110);
}

/* ---------- 音轨变化后：重渲染 + 检测彩蛋 ---------- */
function onSlotsChanged() {
  renderAll();
  const active = slots.filter(Boolean).map(s => s.roleId);
  EGGS.filter(e => e.combo.length > 0).forEach(e => {
    const match = e.combo.every(id => active.includes(id));
    if (match && !playedEggs.has(e.id)) {
      playedEggs.add(e.id);
      setTimeout(() => Eggs.play(e, eggDone), 260);
    }
    if (!match) playedEggs.delete(e.id);
  });
}

function eggDone(egg) {
  if (Eggs.mark(egg.id)) {
    updateEggCount();
    Eggs.toast('🎉 发现新彩蛋：' + egg.title);
  }
}

function updateEggCount() {
  const n = Eggs.count() + '/' + Eggs.total();
  $('eggCount').textContent = n;
  $('tipCount').textContent = Eggs.count();
}

/* ---------- 控制 ---------- */
function togglePlay() {
  if (AudioEngine.isPlaying()) {
    AudioEngine.stop();
    $('playBtn').textContent = '▶';
    $('playBtn').classList.remove('on');
  } else {
    AudioEngine.start();
    $('playBtn').textContent = '⏸';
    $('playBtn').classList.add('on');
  }
}

function clearAll() {
  slots = Array(SLOT_COUNT).fill(null);
  playedEggs.clear();
  renderAll();
}

/* ---------- 初始化 ---------- */
function init() {
  // 注入音轨数据给音频引擎
  AudioEngine.setRoleProvider(() =>
    slots.filter(Boolean).map((s, i) => ({
      role: roleById(s.roleId),
      muted: s.muted,
      index: i,
      onBeat: () => flashSlot(i)
    }))
  );

  $('playBtn').onclick = togglePlay;
  $('clearBtn').onclick = clearAll;
  $('muteBtn').onclick = e => {
    const muted = AudioEngine.toggleMuted();
    e.currentTarget.textContent = muted ? '🔇' : '🔊';
    e.currentTarget.classList.toggle('on', muted);
  };
  $('bookBtn').onclick = () => { Eggs.renderBook(); $('book').classList.add('show'); };
  $('closeBook').onclick = () => $('book').classList.remove('show');
  $('finaleBtn').onclick = () => {
    if (!AudioEngine.isPlaying()) togglePlay();
    Eggs.play(eggById('finale'), eggDone);
  };
  $('skipBtn').onclick = () => Eggs.skip();

  renderAll();
}

document.addEventListener('DOMContentLoaded', init);

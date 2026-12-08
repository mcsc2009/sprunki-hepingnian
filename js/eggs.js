/* ============================================================
 * eggs.js — 彩蛋动画播放 + 图鉴
 * ============================================================ */

const Eggs = (() => {
  const found = new Set(JSON.parse(localStorage.getItem('peaceYearEggs') || '[]'));
  let sceneTimer = null, heartTimer = null, currentEgg = null;
  // 回调：动画结束时通知外部（记录图鉴等）
  let onComplete = null;

  const $ = id => document.getElementById(id);

  function spawnHeart(container) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = ['💗', '💕', '✨', '💖'][Math.floor(Math.random() * 4)];
    h.style.left = (30 + Math.random() * 40) + '%';
    h.style.bottom = '20%';
    container.appendChild(h);
    setTimeout(() => h.remove(), 1600);
  }

  function play(egg, done) {
    currentEgg = egg;
    onComplete = done;
    const badge = $('sceneBadge');
    badge.textContent = egg.badge;
    badge.className = 'badge ' + (egg.badgeCls || '');
    $('overlay').classList.add('show');
    $('sceneDots').innerHTML = egg.scenes.map(() => '<i></i>').join('');

    let idx = 0;
    function showScene() {
      clearTimeout(sceneTimer);
      clearInterval(heartTimer);
      if (idx >= egg.scenes.length) { close(); return; }
      const sc = egg.scenes[idx];
      [...$('sceneDots').children].forEach((d, i) => d.className = i === idx ? 'active' : '');
      const actors = $('sceneActors');
      actors.innerHTML = '';
      sc.actors.forEach((a, i) => {
        const wrap = document.createElement('div');
        wrap.className = 'actor ' + (a.cls || '');
        wrap.appendChild(loadImg(`角色图片/${roleById(a.id).img}`, '', im => { im.style.opacity = '.3'; }));
        if (sc.bubbleOn === i) {
          const b = document.createElement('div');
          b.className = 'bubble'; b.textContent = sc.bubble || '…';
          wrap.appendChild(b);
        }
        actors.appendChild(wrap);
      });
      $('sceneCaption').innerHTML = sc.text.replace(/([^：。]+：)/, '<span class="who">$1</span>');
      if (sc.hearts) heartTimer = setInterval(() => spawnHeart(actors), 380);
      sceneTimer = setTimeout(() => { idx++; showScene(); }, sc.dur || 2600);
    }
    showScene();
  }

  function close() {
    clearTimeout(sceneTimer);
    clearInterval(heartTimer);
    $('overlay').classList.remove('show');
    if (currentEgg && onComplete) onComplete(currentEgg);
    currentEgg = null;
  }

  function skip() { if (currentEgg) close(); }

  function has(id) { return found.has(id); }
  function mark(id) {
    if (found.has(id)) return false;
    found.add(id);
    localStorage.setItem('peaceYearEggs', JSON.stringify([...found]));
    return true;
  }
  function count() { return found.size; }
  function total() { return EGGS.length; }

  function renderBook() {
    const g = $('eggGrid');
    if (!g) return;
    g.innerHTML = '';
    EGGS.forEach(e => {
      const got = found.has(e.id);
      const d = document.createElement('div');
      d.className = 'egg' + (got ? ' got' : '');
      d.innerHTML = `<div class="icon">${got ? e.icon : '❔'}</div>
        <h4>${got ? e.title : '未解锁'}</h4>
        <p>${got ? '已收录进图鉴' : '凑齐组合、看完动画后解锁'}</p>
        <div class="combo">${got ? e.comboTxt : '???'}</div>`;
      g.appendChild(d);
    });
  }

  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove('show'), 2600);
  }

  return { play, skip, has, mark, count, total, renderBook, toast };
})();

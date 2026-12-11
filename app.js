{
'use strict';
const AUTHOR = '双葉 湊';
const COLS = [
  { id: 'kz', title: '声の隙間に、夜が聴く', sub: 'ラジオドラマ厳選五選', genre: '深夜ラジオ', eps: [
    ['kz01', '受話器越しの心肺蘇生', 491], ['kz02', '銀河一くだらない自動航行', 606], ['kz03', '微弱能力者登録簿', 415],
    ['kz04', '時報のあいだに、さようなら', 393], ['kz05', '睡眠導入アプリの囁き', 341]],
    extras: [['kz_end', '午前三時のダイヤル', 116, 'エンドロール']] },
  { id: 'st', title: '第2回埼玉ラジオドラマコンテスト 候補作五選', sub: '一般部門 応募候補', genre: 'コンテスト候補', eps: [
    ['st01', '新郎とは、三回しか話していない', 471], ['st02', 'レジの金が、三千円だけ多い', 399], ['st03', 'いつも助かっています', 295],
    ['st04', '銀河一くだらない自動航行', 509], ['st05', '胸骨圧迫、継続中', 431]] },
  { id: 'mo', title: '耳の奥で、音が止まる', sub: 'ラジオドラマ厳選五作品コレクション', genre: '現代日常', eps: [
    ['mo01', '右耳の四千ヘルツ、静かな箱', 644], ['mo02', '教習車の助手席、ボールペンのノック音', 534], ['mo03', '六十三デシベルの居間、三脚をたたむ音', 548],
    ['mo04', '抜けない結婚指輪、あと半分で切れる', 594], ['mo05', '忘れ物センター、特徴を三つ言ってください', 508]],
    extras: [['mo_bgm', '耳の奥で（BGM）', 176, 'BGM']] },
  { id: 'sj', title: '静寂が鳴るまえに', sub: 'AIラジオドラマ厳選五作品集', genre: 'AI・ミステリー', eps: [
    ['sj01', '自動音声アンケート、はいなら一番', 624], ['sj02', '検認音声、残り再生回数一回', 644], ['sj03', '四階で鳴る過積載ブザー', 614],
    ['sj04', '消えゆく言葉の買取所', 566], ['sj05', '時報のあいだに、さようなら', 648]],
    extras: [['sj_bgm', 'Midnight Paper Walls', 181, 'BGM']] },
  { id: 'sf', title: '優しい嘘の翻訳機', sub: 'SFラジオドラマ厳選五作品集', genre: 'SF', eps: [
    ['sf01', '拍動の誤訳', 540], ['sf02', '零点〇〇四秒の既読', 556], ['sf03', '黒箱の通訳官', 496],
    ['sf04', '夫婦の同時通訳イヤホン', 486], ['sf05', '百年目の「おかえりなさい」', 529]] },
  { id: 'gk', title: '放課後のチャイムが鳴り止むまで', sub: '学園ラジオドラマ厳選五作品', genre: '学園', eps: [
    ['gk01', '放送室の四時五十五分', 598], ['gk02', '留守番電話の進路相談室', 608], ['gk03', '無響室のゼロ・デシベル', 616],
    ['gk04', '理科準備室のメトロノーム', 613], ['gk05', '第三講義室の自動消灯', 588]] },
  { id: 'ps', title: '微弱能力者登録簿・第千四百二号', sub: '超能力ラジオドラマ厳選集', genre: '超能力', eps: [
    ['ps01', '微弱能力者登録簿・第千四百二号', 583], ['ps02', '三センチ手前の本音', 581], ['ps03', '半径二メートルの無音室', 579],
    ['ps04', '七グラムの念動力', 585], ['ps05', '触れた硬貨の残響', 590]] },
  { id: 'mu', title: '終われない理由と風の吹かない部屋', sub: '三十歳前後のラジオドラマ五選（音楽・実験）', genre: '音楽・実験', eps: [
    ['mu01', '留守番電話の百二十四拍', 564], ['mu02', '音響卓のフェーダーを零にするまで', 523], ['mu03', '終電後の音響卓', 533],
    ['mu04', '風の吹かない部屋の調律', 538], ['mu05', '朝五時の乾燥機と百二十五の鼓動', 551]],
    extras: [['mu_song1', '終われない理由（Kore de owari ja nai）', 180, '男性ボーカル'], ['mu_song2', '風の吹かない部屋', 155, '女性ボーカル']] }
];
// flatten tracks
const TRACKS = {};
for (const c of COLS) {
  c.eps = c.eps.map(([id, t, d], i) => ({ id, t, d, col: c, no: i + 1, label: `第${i + 1}話` }));
  c.extras = (c.extras || []).map(([id, t, d, k]) => ({ id, t, d, col: c, no: null, label: k, extra: true }));
  c.list = [...c.eps, ...c.extras];
  for (const tr of c.list) TRACKS[tr.id] = tr;
}

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`; };
const mins = s => `${Math.round(s / 60)}分`;
const audioUrl = id => `audio/${id}.mp3`;
const coverUrl = c => `covers/${c.id}.jpg`;
const sqUrl = c => new URL(`covers/${c.id}_sq.jpg`, location.href).href;

// ---------- storage ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('rd.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('rd.' + k, JSON.stringify(v)); } catch {} }
};
let prog = store.get('prog', {});     // id -> {t, done}
let last = store.get('last', null);   // track id
let speed = store.get('speed', 1);
const saveProg = () => store.set('prog', prog);

// ---------- audio ----------
const A = $('#audio');
let cur = null;      // current track
let pendingSeek = null;
A.preservesPitch = true; A.mozPreservesPitch = true; A.webkitPreservesPitch = true;

function load(tr, autoplay) {
  cur = tr; last = tr.id; store.set('last', last);
  const p = prog[tr.id];
  pendingSeek = p && !p.done && p.t > 3 ? p.t - 2 : 0;
  A.src = audioUrl(tr.id);
  A.playbackRate = speed; A.defaultPlaybackRate = speed;
  A.load();
  updateMeta();
  renderPlayer();
  if (autoplay) play();
  if (route().col) renderView();
}
function play() {
  if (!cur) return;
  A.playbackRate = speed;
  const p = A.play();
  if (p && p.catch) p.catch(() => {});
}
function toggle() { if (!cur) return; A.paused ? play() : A.pause(); }
function seekBy(d) { if (!cur) return; A.currentTime = Math.max(0, Math.min((A.duration || cur.d) - 0.5, A.currentTime + d)); }
function step(dir) {
  if (!cur) return;
  if (dir < 0 && A.currentTime > 5) { A.currentTime = 0; return; }
  const list = cur.col.list; const i = list.indexOf(cur) + dir;
  if (i >= 0 && i < list.length) load(list[i], true);
}
function setSpeed(v) {
  speed = Math.round(Math.min(2, Math.max(0.5, v)) * 100) / 100;
  store.set('speed', speed);
  A.playbackRate = speed; A.defaultPlaybackRate = speed;
  renderSpeed(); posState();
}

A.addEventListener('loadedmetadata', () => {
  if (pendingSeek) { try { A.currentTime = pendingSeek; } catch {} pendingSeek = null; }
  A.playbackRate = speed; posState(); renderTime();
});
A.addEventListener('play', () => { A.playbackRate = speed; renderPlayState(); });
A.addEventListener('playing', () => { A.playbackRate = speed; posState(); });
A.addEventListener('pause', () => { persist(); renderPlayState(); });
A.addEventListener('ratechange', () => { if (Math.abs(A.playbackRate - speed) > 0.001 && !A.paused) A.playbackRate = speed; });
let lastSave = 0;
A.addEventListener('timeupdate', () => {
  renderTime();
  const now = Date.now();
  if (now - lastSave > 4000) { lastSave = now; persist(); }
});
A.addEventListener('ended', () => {
  if (cur) { prog[cur.id] = { t: 0, done: true }; saveProg(); }
  if (sleepMode === 'ep') { stopSleep(); renderPlayState(); renderView(); return; }
  const list = cur.col.list; const i = list.indexOf(cur);
  if (i + 1 < list.length) load(list[i + 1], true); else { renderPlayState(); renderView(); }
});
A.addEventListener('error', () => { if (A.src) toast('音声を読み込めませんでした。通信状況を確認してください。'); });
function persist() {
  if (!cur || !A.duration) return;
  const t = A.currentTime, d = A.duration;
  const done = (prog[cur.id] && prog[cur.id].done && t < 1) || t / d > 0.97;
  prog[cur.id] = { t: done ? 0 : t, done };
  saveProg();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) persist(); });
window.addEventListener('pagehide', persist);

// ---------- media session (lock screen) ----------
function updateMeta() {
  if (!('mediaSession' in navigator) || !cur) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: `${cur.label}　${cur.t}`, artist: AUTHOR, album: cur.col.title,
    artwork: [{ src: sqUrl(cur.col), sizes: '512x512', type: 'image/jpeg' }]
  });
}
function posState() {
  if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState || !A.duration || !isFinite(A.duration)) return;
  try { navigator.mediaSession.setPositionState({ duration: A.duration, playbackRate: speed, position: Math.min(A.currentTime, A.duration) }); } catch {}
}
if ('mediaSession' in navigator) {
  const h = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch {} };
  h('play', play); h('pause', () => A.pause());
  h('seekbackward', e => seekBy(-(e && e.seekOffset || 15)));
  h('seekforward', e => seekBy(e && e.seekOffset || 30));
  h('previoustrack', () => step(-1)); h('nexttrack', () => step(1));
  h('seekto', e => { if (e.fastSeek && A.fastSeek) A.fastSeek(e.seekTime); else A.currentTime = e.seekTime; posState(); });
}

// ---------- sleep timer ----------
let sleepMode = null, sleepEnd = 0, sleepTick = null;
function setSleep(m) {
  stopSleep();
  if (m === 'off') { renderSleep(); return; }
  sleepMode = m;
  if (m !== 'ep') { sleepEnd = Date.now() + m * 60000; sleepTick = setInterval(() => { if (Date.now() >= sleepEnd) { A.pause(); stopSleep(); toast('おやすみタイマーで停止しました'); } renderSleep(); }, 1000); }
  renderSleep();
  toast(m === 'ep' ? 'この話の終わりで停止します' : `${m}分後に停止します`);
}
function stopSleep() { clearInterval(sleepTick); sleepTick = null; sleepMode = null; renderSleep(); }

// ---------- icons ----------
const IC_PLAY = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
const IC_PAUSE = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const IC_DL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';

// ---------- routing & views ----------
function route() { const m = /^#c-([a-z]+)$/.exec(location.hash); return { col: m ? COLS.find(c => c.id === m[1]) : null }; }
function trackProgress(tr) { const p = prog[tr.id]; if (!p) return 0; if (p.done) return 1; return Math.min(1, p.t / tr.d); }
function colStats(c) { const done = c.eps.filter(e => prog[e.id] && prog[e.id].done).length; const total = c.eps.reduce((a, e) => a + e.d, 0); return { done, total }; }
function nextInCol(c) { return c.eps.find(e => !(prog[e.id] && prog[e.id].done)) || c.eps[0]; }

function renderView() {
  const { col } = route();
  document.body.classList.toggle('in-col', !!col);
  const v = $('#view');
  if (!col) {
    const lt = last && TRACKS[last];
    const resume = lt ? `
      <div class="resume">
        <img src="${sqUrl(lt.col)}" alt="">
        <div><div class="k">続きから再生</div><div class="t">${esc(lt.t)}</div>
          <div class="sub" style="font-size:12px;margin-bottom:6px">${esc(lt.label)}・${esc(lt.col.title)}</div>
          <div class="bar"><i style="width:${(trackProgress(lt) * 100).toFixed(1)}%"></i></div></div>
        <button class="play-c" data-resume aria-label="続きから再生">${cur === lt && !A.paused ? IC_PAUSE : IC_PLAY}</button>
      </div>` : '';
    v.innerHTML = `
      ${resume}
      <div class="sec">作品集（${COLS.length}）</div>
      <div class="shelf">${COLS.map(c => { const s = colStats(c); return `
        <a class="book" href="#c-${c.id}">
          <div class="cv"><img src="${coverUrl(c)}" alt="" loading="lazy">${s.done ? `<span class="badge">${s.done}/${c.eps.length} 聴了</span>` : ''}</div>
          <h3>${esc(c.title)}</h3><div class="m">${esc(c.genre)}・約${mins(s.total)}</div>
        </a>`; }).join('')}</div>
      <div class="howto" id="howto"></div>`;
    renderHowto();
  } else {
    const s = colStats(col);
    const nx = nextInCol(col);
    const started = col.eps.some(e => prog[e.id]);
    const row = tr => {
      const p = trackProgress(tr), isCur = cur === tr;
      const meta = prog[tr.id] && prog[tr.id].done ? '<span class="done">✓ 聴了</span>'
        : p > 0 ? `<span class="bar"><i style="width:${(p * 100).toFixed(1)}%"></i></span><span>残り${fmt(tr.d * (1 - p))}</span>` : '';
      return `<li><button class="ep${isCur ? ' cur' : ''}${A.paused ? ' paused' : ''}" data-play="${tr.id}">
        <span class="n">${isCur ? '<span class="eq"><i></i><i></i><i></i></span>' : (tr.no || '♪')}</span>
        <span><div class="ttl">${esc(tr.t)}</div>${tr.extra || meta ? `<div class="meta">${tr.extra ? `<span>${esc(tr.label)}</span>` : ''}${meta}</div>` : ''}</span>
        <span class="dur">${fmt(tr.d)}</span></button></li>`;
    };
    v.innerHTML = `
      <div class="hero"><div class="bgimg" style="background-image:url(${coverUrl(col)})"></div>
        <div class="hero-in"><img src="${coverUrl(col)}" alt="${esc(col.title)}の表紙">
          <div><div class="sub">${esc(col.sub)}</div><h1>${esc(col.title)}</h1>
          <div class="by">全${col.eps.length}話・約${mins(s.total)}${s.done ? `・${s.done}話聴了` : ''}</div></div></div>
        <div class="acts">
          <button class="btn" data-play="${nx.id}">${IC_PLAY.replace(/26/g, '18')}${started ? `続きから（${nx.label}）` : '第1話から再生'}</button>
          <button class="btn ghost" id="dlBtn" data-dl="${col.id}">${IC_DL}<span>オフライン保存</span></button>
        </div>
      </div>
      <ul class="eps">${col.eps.map(row).join('')}</ul>
      ${col.extras.length ? `<div class="sec">${col.extras.every(x => x.label === 'BGM') ? 'BGM' : col.extras.every(x => x.label === 'エンドロール') ? 'エンドロール' : '主題歌'}</div><ul class="eps">${col.extras.map(row).join('')}</ul>` : ''}`;
    checkDownloaded(col);
  }
}

function renderHowto() {
  const el = $('#howto'); if (!el) return;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) { el.remove(); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  el.innerHTML = ios
    ? '<b>アプリとして使うには</b><br>Safariの共有ボタン → 「ホーム画面に追加」で、ホーム画面から起動できます。ロック画面からも再生・一時停止できます。'
    : '<b>アプリとして使うには</b><br>ブラウザのメニュー →「ホーム画面に追加」または「アプリをインストール」を選んでください。';
}

// ---------- player rendering ----------
function renderPlayer() {
  if (!cur) return;
  $('#mini').classList.add('show');
  $('#miniArt').src = sqUrl(cur.col);
  $('#miniT').textContent = cur.t;
  $('#miniS').textContent = `${cur.col.title}・${cur.label}`;
  $('#fullArt').src = coverUrl(cur.col);
  $('#fullBg').style.backgroundImage = `url(${coverUrl(cur.col)})`;
  $('#fullCol').textContent = cur.col.title;
  $('#fullT').textContent = cur.t;
  $('#fullEp').textContent = cur.label;
  const list = cur.col.list, i = list.indexOf(cur);
  $('#prev').disabled = false; $('#next').disabled = i === list.length - 1; $('#next').style.opacity = i === list.length - 1 ? .35 : 1;
  renderPlayState(); renderTime();
}
function renderPlayState() {
  const playing = !A.paused;
  $('#miniPlay').innerHTML = playing ? IC_PAUSE : IC_PLAY; $('#miniPlay').setAttribute('aria-label', playing ? '一時停止' : '再生');
  $('#play').innerHTML = (playing ? IC_PAUSE : IC_PLAY).replace(/26/g, '34'); $('#play').setAttribute('aria-label', playing ? '一時停止' : '再生');
  document.querySelectorAll('.ep').forEach(e => e.classList.toggle('paused', !playing));
  const rb = document.querySelector('[data-resume]'); if (rb && cur && last === cur.id) rb.innerHTML = playing ? IC_PAUSE : IC_PLAY;
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
}
let dragging = false;
function renderTime() {
  if (!cur) return;
  const d = A.duration && isFinite(A.duration) ? A.duration : cur.d;
  const t = A.currentTime || pendingSeek || 0;
  const pct = d ? t / d * 100 : 0;
  $('#miniProg').style.width = pct + '%';
  if (!dragging) { $('#seek').value = Math.round(pct * 10); $('#seek').style.setProperty('--p', pct + '%'); }
  $('#tCur').textContent = fmt(t);
  $('#tRem').textContent = '-' + fmt((d - t) / speed) + (speed !== 1 ? ` (${speed}×)` : '');
}
const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
function renderSpeed() {
  const sv = (Number.isInteger(speed) ? speed.toFixed(1) : String(speed)) + '×';
  $('#spVal').textContent = sv; $('#spVal2').textContent = sv;
  $('#spRange').value = speed;
  $('#spRange').style.setProperty('--p', ((speed - 0.5) / 1.5 * 100) + '%');
  $('#spChips').innerHTML = SPEEDS.map(s => `<button class="pill${Math.abs(s - speed) < 0.001 ? ' on' : ''}" data-sp="${s}">${Number.isInteger(s) ? s.toFixed(1) : s}×</button>`).join('');
  renderTime();
}
const SLEEPS = [['off', 'オフ'], [15, '15分'], [30, '30分'], [45, '45分'], [60, '60分'], ['ep', 'この話の終わり']];
function renderSleep() {
  $('#slChips').innerHTML = SLEEPS.map(([k, l]) => `<button class="pill${(sleepMode === k || (k === 'off' && !sleepMode)) ? ' on' : ''}" data-sl="${k}">${l}</button>`).join('');
  const left = sleepMode && sleepMode !== 'ep' ? fmt((sleepEnd - Date.now()) / 1000) : '';
  $('#slLeft').textContent = left ? `残り ${left}` : '';
  $('#slBtn').textContent = sleepMode === 'ep' ? 'この話まで' : left ? `残り ${left}` : 'タイマー';
  $('#slOpen').classList.toggle('on', !!sleepMode);
}
function openFull() { $('#full').classList.add('show'); $('#full').setAttribute('aria-hidden', 'false'); history.pushState({ full: 1 }, ''); }
function closeFull(fromPop) { if (!$('#full').classList.contains('show')) return; hideSheet(); $('#full').classList.remove('show'); $('#full').setAttribute('aria-hidden', 'true'); if (!fromPop && history.state && history.state.full) history.back(); }
window.addEventListener('popstate', () => closeFull(true));

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }

// ---------- offline download ----------
const AUDIO_CACHE = 'rd-audio-v1';
async function checkDownloaded(col) {
  const b = $('#dlBtn'); if (!b || !('caches' in window)) { if (b) b.hidden = true; return; }
  try {
    const c = await caches.open(AUDIO_CACHE);
    let n = 0; for (const tr of col.list) if (await c.match(new URL(audioUrl(tr.id), location.href).href)) n++;
    if (n === col.list.length) { b.querySelector('span').textContent = '保存済み（オフライン可）'; b.dataset.state = 'done'; }
  } catch { }
}
async function download(col, b) {
  if (b.dataset.state === 'busy') return;
  if (b.dataset.state === 'done') {
    const c = await caches.open(AUDIO_CACHE);
    for (const tr of col.list) await c.delete(new URL(audioUrl(tr.id), location.href).href);
    b.dataset.state = ''; b.querySelector('span').textContent = 'オフライン保存'; toast('保存した音声を削除しました'); return;
  }
  b.dataset.state = 'busy';
  const label = b.querySelector('span');
  try {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    const c = await caches.open(AUDIO_CACHE);
    let i = 0;
    for (const tr of col.list) {
      i++; label.textContent = `保存中 ${i}/${col.list.length}`;
      const url = new URL(audioUrl(tr.id), location.href).href;
      if (await c.match(url)) continue;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error(res.status);
      await c.put(url, res);
    }
    b.dataset.state = 'done'; label.textContent = '保存済み（オフライン可）'; toast('オフラインでも聴けるようになりました');
  } catch (e) {
    b.dataset.state = ''; label.textContent = 'オフライン保存'; toast('保存に失敗しました。もう一度お試しください。');
  }
}

// ---------- events ----------
document.addEventListener('click', e => {
  const t = e.target.closest('[data-play],[data-resume],[data-sp],[data-sl],[data-dl]');
  if (!t) return;
  if (t.dataset.play) { const tr = TRACKS[t.dataset.play]; if (cur === tr) toggle(); else load(tr, true); renderView(); }
  else if (t.hasAttribute('data-resume')) { const tr = TRACKS[last]; if (cur === tr) toggle(); else load(tr, true); }
  else if (t.dataset.sp) setSpeed(parseFloat(t.dataset.sp));
  else if (t.dataset.sl) { hideSheet(); } if (t.dataset.sl) setSleep(t.dataset.sl === 'off' || t.dataset.sl === 'ep' ? t.dataset.sl : parseInt(t.dataset.sl, 10));
  else if (t.dataset.dl) download(COLS.find(c => c.id === t.dataset.dl), t);
});
$('#back').onclick = () => { location.hash = ''; };
$('#miniOpen').onclick = openFull; $('#miniArt').onclick = openFull;
$('#miniPlay').onclick = toggle; $('#miniBack').onclick = () => seekBy(-15);
$('#fullClose').onclick = () => closeFull(false);
$('#play').onclick = toggle; $('#back15').onclick = () => seekBy(-15); $('#fwd30').onclick = () => seekBy(30);
$('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
$('#spDown').onclick = $('#spDown2').onclick = () => setSpeed(speed - 0.05);
$('#spUp').onclick = $('#spUp2').onclick = () => setSpeed(speed + 0.05);
let openSheet = null;
function showSheet(id) { hideSheet(); openSheet = $(id); openSheet.classList.add('show'); $('#scrim').classList.add('show'); }
function hideSheet() { if (openSheet) openSheet.classList.remove('show'); openSheet = null; $('#scrim').classList.remove('show'); }
$('#spOpen').onclick = () => showSheet('#spSheet'); $('#slOpen').onclick = () => showSheet('#slSheet');
$('#scrim').onclick = hideSheet; document.querySelectorAll('[data-close]').forEach(b => b.onclick = hideSheet);
$('#spRange').oninput = e => setSpeed(parseFloat(e.target.value));
const sk = $('#seek');
sk.addEventListener('input', () => { dragging = true; const d = A.duration || (cur && cur.d) || 0; sk.style.setProperty('--p', sk.value / 10 + '%'); $('#tCur').textContent = fmt(d * sk.value / 1000); });
sk.addEventListener('change', () => { const d = A.duration || 0; if (d) A.currentTime = d * sk.value / 1000; dragging = false; posState(); persist(); });
window.addEventListener('hashchange', () => { closeFull(true); renderView(); scrollTo(0, 0); });
document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.code === 'Space') { e.preventDefault(); toggle(); } else if (e.key === 'ArrowLeft') seekBy(-15); else if (e.key === 'ArrowRight') seekBy(30); else if (e.key === 'Escape') { if (openSheet) hideSheet(); else closeFull(false); } });

// install prompt (Android/Chrome)
let deferred = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
$('#installBtn').onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; $('#installBtn').hidden = true; };

// ---------- no zoom (pinch / double-tap), incl. iOS Safari which ignores user-scalable=no ----------
for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, e => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
let lastTouchEnd = 0;
document.addEventListener('touchend', e => {
  const now = Date.now();
  if (now - lastTouchEnd < 350 && e.cancelable) { e.preventDefault(); const t = e.target.closest('button,a,[data-play],[data-resume],[data-sp],[data-sl],[data-dl]'); if (t) t.click(); }
  lastTouchEnd = now;
}, { passive: false });
document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });

// ---------- boot ----------
renderView(); renderSpeed(); renderSleep();
if (last && TRACKS[last]) {
  cur = TRACKS[last]; const p = prog[last]; pendingSeek = p && !p.done && p.t > 3 ? p.t - 2 : 0;
  A.src = audioUrl(cur.id); A.preload = 'metadata'; updateMeta(); renderPlayer();
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}

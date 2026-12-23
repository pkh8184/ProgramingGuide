// 코인 러시 미리 해보기. 수치는 가이드의 Unity 예제와 같다.
{
  const canvas = document.getElementById('game');
  const c = canvas.getContext('2d');
  const UNIT = 54; // Unity 좌표 1칸 = 54px (세로 10칸)
  const GOAL = 10;
  const keys = new Set();
  const MOVE = { KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0], KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1] };
  const random = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let state = 'ready';
  let s, pointer = null, last = 0;

  const reset = () => { s = { x: 0, y: 0, hp: 3, score: 0, timer: 0, coin: { x: 3, y: 2 }, enemies: [], result: '' }; };
  const start = () => { reset(); state = 'play'; last = performance.now(); requestAnimationFrame(loop); };
  const finish = (text) => { state = 'end'; s.result = text; };

  function update(dt) {
    let dx = 0, dy = 0;
    for (const k of keys) { dx += MOVE[k][0]; dy += MOVE[k][1]; }
    dx = Math.sign(dx); dy = Math.sign(dy);
    if (pointer) { dx = pointer.x - s.x; dy = pointer.y - s.y; }
    const length = Math.hypot(dx, dy);
    if (length > 0.01) {
      const step = pointer ? Math.min(6 * dt, length) : 6 * dt;
      s.x = clamp(s.x + dx / length * step, -8, 8);
      s.y = clamp(s.y + dy / length * step, -4.5, 4.5);
    }
    if (Math.hypot(s.x - s.coin.x, s.y - s.coin.y) < 0.8) {
      s.score++;
      s.coin = { x: random(-7.5, 7.5), y: random(-4, 3) };
      if (s.score >= GOAL) return finish('CLEAR!');
    }
    s.timer += dt;
    if (s.timer >= 3) { s.timer = 0; s.enemies.push({ x: random(-8, 8), y: 6 }); }
    s.enemies = s.enemies.filter((e) => {
      const d = Math.hypot(s.x - e.x, s.y - e.y);
      if (d < 0.85) { s.hp--; return false; }
      e.x += (s.x - e.x) / d * 2 * dt;
      e.y += (s.y - e.y) / d * 2 * dt;
      return true;
    });
    if (s.hp <= 0) { s.hp = 0; finish('GAME OVER'); }
  }

  const px = (x) => 480 + x * UNIT;
  const py = (y) => 270 - y * UNIT;
  const circle = (x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(px(x), py(y), r * UNIT, 0, 7); c.fill(); };
  const text = (t, x, y, size, align = 'center') => { c.fillStyle = '#fff'; c.font = `700 ${size}px "Pretendard Variable", "Malgun Gothic", sans-serif`; c.textAlign = align; c.fillText(t, x, y); };

  function draw() {
    c.fillStyle = '#15172b';
    c.fillRect(0, 0, 960, 540);
    circle(s.coin.x, s.coin.y, 0.3, '#ffd23f');
    for (const e of s.enemies) { c.fillStyle = '#ff5470'; c.fillRect(px(e.x) - 19, py(e.y) - 19, 38, 38); }
    circle(s.x, s.y, 0.5, '#5aa9ff');
    text(`Coin ${s.score} / ${GOAL}`, 24, 46, 28, 'left');
    text(`HP ${s.hp}`, 936, 46, 28, 'right');
    if (state === 'play') return;
    if (state === 'ready') {
      text('눌러서 시작', 480, 440, 44);
      text('WASD 또는 방향키로 이동', 480, 488, 26);
      return;
    }
    c.fillStyle = 'rgba(9,9,11,.62)';
    c.fillRect(0, 0, 960, 540);
    text(s.result, 480, 262, 52);
    text('R 또는 화면을 눌러 다시 시작', 480, 316, 28);
  }

  function loop(now) {
    update(Math.min((now - last) / 1000, 0.05));
    last = now;
    draw();
    if (state === 'play') requestAnimationFrame(loop);
  }

  const toWorld = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width * 960 - 480) / UNIT, y: (270 - (e.clientY - r.top) / r.height * 540) / UNIT };
  };
  canvas.addEventListener('pointerdown', (e) => {
    canvas.focus({ preventScroll: true });
    if (state !== 'play') return start();
    canvas.setPointerCapture(e.pointerId);
    pointer = toWorld(e);
  });
  canvas.addEventListener('pointermove', (e) => { if (pointer) pointer = toWorld(e); });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { pointer = null; });
  canvas.addEventListener('keydown', (e) => {
    if (state !== 'play' && (e.code === 'Enter' || e.code === 'Space' || (state === 'end' && e.code === 'KeyR'))) { e.preventDefault(); return start(); }
    if (e.code in MOVE && !e.ctrlKey && !e.metaKey) { e.preventDefault(); keys.add(e.code); }
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  canvas.addEventListener('blur', () => keys.clear());

  reset();
  // 시작 전 화면에 보여 줄 예시 배치. 시작하면 초기화된다.
  Object.assign(s, { x: -2, y: 0.5, enemies: [{ x: -6, y: 3 }, { x: 5.5, y: -1.5 }] });
  draw();
}

// 해부 그림 애니메이션(캔버스). 심폐소생술관 "두 손 리듬 챌린지"에서 가슴을 누르면 심장이 눌려 피가 뇌와 몸으로 가고,
// 떼면(가슴이 다 올라오면) 심장에 피가 다시 차요. 누르지 않으면 흐름이 멈추고, 얕거나 안 떼거나 너무 빠르면 흐름이 약해요.
// 그림은 코드로 그려요(외부 그림 없음). 라이브러리 없이 canvas 2D 하나로 그려서 학교 컴퓨터에서도 가벼워요.
// 근거: 질병관리청·대한심폐소생협회 「2025년 한국 심폐소생술 가이드라인」 브리핑(2026.1.29): 성인 약 5cm, 분당 100~120회, 주로 쓰는 손이 아래.
// 흐름 값은 실제 측정값이 아니라 "누른 깊이 × 다시 찬 양"으로 만든 상대값이에요(화면에도 그렇게 적어요).
const ANAT = (() => {
  const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ---- 경로 도우미: 점 몇 개를 부드러운 곡선으로 잇고, 길이를 따라 고르게 샘플링해요 ----
  function smooth(pts, n = 14) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
        ]);
      }
    }
    out.push(pts[pts.length - 1]);
    const L = [0];
    for (let i = 1; i < out.length; i++) L.push(L[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    return { p: out, L, len: L[L.length - 1] };
  }
  function at(path, s) {
    const d = Math.max(0, Math.min(1, s)) * path.len, L = path.L;
    let lo = 0, hi = L.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] < d) lo = m; else hi = m; }
    const a = path.p[lo], b = path.p[hi], seg = L[hi] - L[lo] || 1, t = (d - L[lo]) / seg;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
  }
  const line = (c, path) => { c.beginPath(); path.p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); };

  // ---- 그림 좌표(앞모습 340 × 470). 몸 가운데 선 x=170, 심장은 몸의 왼쪽(보는 사람의 오른쪽) ----
  const A = 'a', V = 'v', P = 'p', Q = 'q'; // 동맥, 정맥, 폐로 가는 피(산소 적음), 폐에서 오는 피(산소 많음)
  const VES = [
    // 대동맥: 왼심실 -> 올라가는 대동맥 -> 활 -> 내려가는 대동맥(배 쪽으로)
    { k: A, w: 7.5, brain: 0, pts: [[190, 246], [184, 222], [178, 198], [184, 178], [200, 176], [210, 190], [210, 230], [207, 300], [203, 380], [200, 470]] },
    // 오른쪽 온목동맥(팔머리동맥에서) -> 뇌
    { k: A, w: 4, brain: 1, pts: [[182, 180], [170, 168], [160, 150], [157, 124], [158, 100], [160, 78]] },
    // 왼쪽 온목동맥 -> 뇌
    { k: A, w: 4, brain: 1, pts: [[192, 176], [188, 154], [183, 126], [181, 100], [180, 78]] },
    // 오른쪽 빗장밑동맥 -> 오른팔
    { k: A, w: 3.6, brain: 0, pts: [[168, 166], [140, 160], [104, 166], [74, 184], [52, 214]] },
    // 왼쪽 빗장밑동맥 -> 왼팔
    { k: A, w: 3.6, brain: 0, pts: [[202, 178], [224, 164], [256, 166], [284, 184], [300, 214]] },
    // 뇌 -> 오른쪽 속목정맥 -> 위대정맥 -> 오른심방
    { k: V, w: 4.6, brain: 0, pts: [[150, 84], [147, 112], [147, 140], [151, 166], [156, 188], [158, 214], [160, 240]] },
    // 뇌 -> 왼쪽 속목정맥 -> 왼팔머리정맥 -> 위대정맥
    { k: V, w: 4.6, brain: 0, pts: [[192, 86], [195, 116], [193, 146], [180, 164], [164, 172], [156, 190]] },
    // 팔 -> 빗장밑정맥
    { k: V, w: 3.6, brain: 0, pts: [[48, 224], [78, 194], [112, 176], [150, 170]] },
    { k: V, w: 3.6, brain: 0, pts: [[304, 224], [282, 194], [246, 176], [196, 166]] },
    // 아래대정맥: 배 -> 오른심방
    { k: V, w: 7, brain: 0, pts: [[176, 470], [176, 400], [172, 330], [166, 290], [163, 270]] },
    // 오른심실 -> 폐동맥 -> 양쪽 폐(산소 적은 피)
    { k: P, w: 5, brain: 0, pts: [[174, 262], [172, 234], [168, 210], [150, 206], [124, 214], [100, 232], [90, 256]] },
    { k: P, w: 5, brain: 0, pts: [[172, 234], [176, 208], [196, 204], [228, 210], [252, 228], [262, 252]] },
    // 폐정맥: 폐 -> 왼심방(산소 많은 피)
    { k: Q, w: 4.4, brain: 0, pts: [[96, 280], [124, 262], [156, 252], [192, 240]] },
    { k: Q, w: 4.4, brain: 0, pts: [[258, 282], [236, 266], [214, 252], [198, 242]] },
  ].map(v => Object.assign(v, { path: smooth(v.pts) }));
  const COL = { a: ['#8f1020', '#e0483f'], v: ['#3c1626', '#7d3b55'], p: ['#4a1a2c', '#8a4560'], q: ['#9a1626', '#ea5a4c'] };

  // 심장 모양(심장 가운데 기준, 앞모습): 오른심방(왼쪽 위 불룩) - 오른심실 - 꼭짓점(오른쪽 아래) - 왼심실 - 왼심방 귀
  function heartPath(c) {
    c.beginPath();
    c.moveTo(-34, -40);
    c.bezierCurveTo(-56, -38, -64, -10, -56, 12);
    c.bezierCurveTo(-50, 34, -28, 58, 8, 72);
    c.bezierCurveTo(15, 75, 21, 73, 25, 68);
    c.bezierCurveTo(47, 46, 60, 18, 56, -8);
    c.bezierCurveTo(54, -26, 46, -38, 32, -44);
    c.bezierCurveTo(20, -50, 6, -47, -6, -45);
    c.bezierCurveTo(-18, -46, -26, -43, -34, -40);
    c.closePath();
  }
  // 갈비뼈(앞모습): 가운데 복장뼈에서 바깥으로 휘어 내려가요
  const RIBS = [0, 1, 2, 3, 4, 5, 6].map(i => {
    const y = 174 + i * 19;
    return [1, -1].map(sg => smooth([[170 + sg * 7, y], [170 + sg * (30 + i * 3), y - 5], [170 + sg * (58 + i * 5), y + 6 + i], [170 + sg * (76 + i * 4), y + 26 + i * 2], [170 + sg * (82 + i * 3), y + 48 + i * 3]], 10));
  });
  // 뇌 주름: 뇌 안쪽에 굽이치는 선(씨앗 고정)
  const GYRI = (() => {
    let sd = 7; const r = () => ((sd = (sd * 9301 + 49297) % 233280) / 233280);
    const out = [];
    for (let k = 0; k < 11; k++) {
      const pts = [], y0 = 30 + k * 5.2, x0 = 132 + r() * 8;
      for (let x = x0; x < 208 - r() * 8; x += 7) pts.push([x, y0 + Math.sin(x * 0.19 + k) * 3.4 + (r() - 0.5) * 2.2]);
      if (pts.length > 2) out.push(smooth(pts, 6));
    }
    return out;
  })();

  function make(host, opt = {}) {
    const probe = document.createElement('canvas');
    let ok = false;
    try { ok = !!(probe.getContext && probe.getContext('2d')); } catch (e) { ok = false; }
    if (!ok) return null; // 캔버스를 못 쓰는 환경: 그림 없이 게임은 그대로
    const cv = probe;
    cv.className = 'anat-cv';
    cv.style.cssText = 'position:absolute;left:0;top:0;display:block';
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', '몸 안을 보여 주는 그림. 가슴을 누르면 심장이 눌려 피가 뇌와 몸으로 가고, 떼면 심장에 피가 다시 차요. 누르지 않으면 피가 흐르지 않아요.');
    host.appendChild(cv);
    const c = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, mode = 'wide', raf = 0, last = 0, paused = false, dead = false;
    // 상태: depth 지금 깊이(cm), target 목표 깊이, fill 심실에 찬 피(0~1), pulse 지금 흐름, brain 뇌로 가는 피(느린 평균), hist 그래프
    const st = { depth: 0, target: 0, fill: 1, pulse: 0, brain: 0, hist: [], t: 0, maxD: 0, beats: 0, lastEject: 0 };
    // 적혈구: 혈관마다 길이에 맞춰 나눠요
    const cells = [];
    VES.forEach((v, vi) => { const n = Math.round(v.path.len / (RM ? 30 : 9)); for (let i = 0; i < n; i++) cells.push({ vi, s: Math.random(), j: (Math.random() - 0.5) * 0.7, r: 0.85 + Math.random() * 0.3 }); });
    const fit = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(200, r.width); H = Math.max(200, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      mode = W / H >= 1.05 ? 'wide' : 'tall';
    };
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(host); else window.addEventListener('resize', fit);
    fit();

    // ---- 물리: 깊이를 목표로 부드럽게, 누르는 동안 심실의 피가 나가고, 가슴이 다 올라와 있을 때 다시 차요 ----
    function step(dt) {
      const prev = st.depth;
      const k = st.target > st.depth ? 22 : 16; // 누를 때 조금 더 빨리
      st.depth += (st.target - st.depth) * (1 - Math.exp(-k * dt));
      const down = Math.max(0, st.depth - prev);
      if (down > 0 && st.fill > 0) {
        // 1cm 아래는 거의 안 나가고, 약 5cm에서 한 번에 차 있던 피를 거의 다 보내요
        const eff = Math.max(0, Math.min(1, (st.depth - 1) / 4));
        const out = Math.min(st.fill, down / 4.2 * (0.35 + 0.65 * eff) * 1.6);
        st.fill -= out; st.pulse += out * 2.4; st.lastEject = st.t;
      }
      // 다시 차기: 가슴이 거의 다 올라와야(0.6cm 안쪽) 차요. 약 0.3초면 가득
      if (st.depth < 0.6) st.fill = Math.min(1, st.fill + dt / 0.3);
      else if (st.depth < 1.4) st.fill = Math.min(1, st.fill + dt / 1.2);
      st.pulse *= Math.exp(-dt / 0.42);
      st.brain += ((1 - Math.exp(-st.pulse * 0.9)) * 1.25 - st.brain) * (1 - Math.exp(-dt / 1.6));
      st.maxD = Math.max(st.maxD, st.depth);
      st.t += dt;
      if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] > 0.05) { st.hist.push([st.t, 1 - Math.exp(-st.pulse * 0.9)]); while (st.hist.length && st.t - st.hist[0][0] > 7) st.hist.shift(); }
      const sp = Math.min(1.4, st.pulse) * 0.16;
      for (const cl of cells) if (sp > 0.0005) cl.s = (cl.s + sp * dt * (110 / VES[cl.vi].path.len) * 6) % 1;
    }

    // ---- 그리기 ----
    function drawFigure(x, y, s) {
      c.save(); c.translate(x, y); c.scale(s, s);
      // 몸 윤곽(반투명 피부): 머리, 목, 어깨세모근, 어깨, 팔 윗부분, 옆구리
      c.beginPath();
      c.moveTo(170, 10);
      c.bezierCurveTo(196, 10, 212, 30, 212, 58); c.bezierCurveTo(212, 80, 205, 96, 196, 106);
      c.bezierCurveTo(191, 112, 188, 118, 188, 126); c.bezierCurveTo(188, 138, 196, 146, 214, 152);
      c.bezierCurveTo(246, 160, 276, 164, 294, 176); c.bezierCurveTo(312, 188, 320, 210, 321, 240);
      c.bezierCurveTo(322, 280, 318, 360, 314, 470); c.lineTo(290, 470);
      c.bezierCurveTo(290, 360, 286, 300, 280, 262); c.bezierCurveTo(272, 320, 262, 400, 258, 470);
      c.lineTo(82, 470); c.bezierCurveTo(78, 400, 68, 320, 60, 262);
      c.bezierCurveTo(54, 290, 50, 360, 50, 470); c.lineTo(26, 470);
      c.bezierCurveTo(22, 360, 18, 280, 19, 240); c.bezierCurveTo(20, 210, 28, 188, 46, 176);
      c.bezierCurveTo(64, 164, 94, 160, 126, 152); c.bezierCurveTo(144, 146, 152, 138, 152, 126);
      c.bezierCurveTo(152, 118, 149, 112, 144, 106); c.bezierCurveTo(135, 96, 128, 80, 128, 58);
      c.bezierCurveTo(128, 30, 144, 10, 170, 10);
      c.closePath();
      const sk = c.createLinearGradient(0, 0, 340, 0);
      sk.addColorStop(0, 'rgba(226,190,164,.04)'); sk.addColorStop(0.5, 'rgba(226,190,164,.12)'); sk.addColorStop(1, 'rgba(226,190,164,.04)');
      c.fillStyle = sk; c.fill();
      c.lineWidth = 1.1; c.strokeStyle = 'rgba(232,204,182,.34)'; c.stroke();
      // 얼굴 쪽 그늘(턱선과 광대)
      c.beginPath(); c.moveTo(142, 96); c.bezierCurveTo(150, 112, 160, 118, 170, 118); c.bezierCurveTo(180, 118, 190, 112, 198, 96);
      c.strokeStyle = 'rgba(232,204,182,.14)'; c.lineWidth = 1; c.stroke();
      // 폐(갈비뼈 뒤, 연한 분홍)
      const lung = (sx) => {
        c.beginPath();
        c.moveTo(170 + sx * 14, 176);
        c.bezierCurveTo(170 + sx * 40, 160, 170 + sx * 80, 170, 170 + sx * 96, 218);
        c.bezierCurveTo(170 + sx * 108, 262, 170 + sx * 104, 318, 170 + sx * 92, 338);
        c.bezierCurveTo(170 + sx * 70, 344, 170 + sx * 40, 330, 170 + sx * 22, 312);
        c.bezierCurveTo(170 + sx * 16, 270, 170 + sx * 12, 220, 170 + sx * 14, 176);
        const g = c.createRadialGradient(170 + sx * 60, 240, 6, 170 + sx * 60, 250, 90);
        g.addColorStop(0, 'rgba(214,132,140,.30)'); g.addColorStop(1, 'rgba(150,72,86,.10)');
        c.fillStyle = g; c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(230,160,166,.28)'; c.stroke();
      };
      lung(-1); lung(1);
      // 뇌(산소가 줄면 잿빛으로)
      const ox = Math.max(0, Math.min(1, st.brain));
      c.save();
      c.beginPath(); c.ellipse(170, 50, 36, 30, 0, 0, Math.PI * 2);
      const br = c.createRadialGradient(160, 38, 4, 170, 52, 42);
      const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
      const hi = mix([150, 146, 150], [236, 172, 168], ox), lo = mix([82, 80, 88], [150, 74, 86], ox);
      br.addColorStop(0, `rgb(${hi})`); br.addColorStop(1, `rgb(${lo})`);
      c.fillStyle = br; c.fill();
      c.clip();
      c.lineWidth = 1.1; c.strokeStyle = 'rgba(60,20,30,.35)'; c.lineCap = 'round';
      GYRI.forEach(g => { line(c, g); c.stroke(); });
      c.beginPath(); c.moveTo(170, 20); c.bezierCurveTo(168, 38, 172, 58, 170, 80); c.strokeStyle = 'rgba(50,14,24,.45)'; c.lineWidth = 1.6; c.stroke();
      c.restore();
      // 혈관(관 모양: 어두운 바깥 + 밝은 가운데 줄)
      VES.forEach(v => {
        const [d, l] = COL[v.k];
        line(c, v.path); c.lineCap = 'round'; c.lineJoin = 'round';
        c.strokeStyle = d; c.lineWidth = v.w + 1.6; c.globalAlpha = 0.9; c.stroke();
        c.strokeStyle = l; c.lineWidth = v.w * 0.42; c.globalAlpha = 0.28 + 0.5 * Math.min(1, st.pulse); c.stroke();
        c.globalAlpha = 1;
      });
      // 심장(누르면 납작해지고, 피가 덜 차 있으면 작고 어두워요)
      const comp = Math.max(0, Math.min(1, st.depth / 5.5));
      const sx = 1 - 0.13 * comp - 0.06 * (1 - st.fill), sy = 1 - 0.1 * comp - 0.05 * (1 - st.fill);
      c.save(); c.translate(184, 262); c.rotate(-0.18); c.scale(0.78 * sx, 0.78 * sy);
      heartPath(c);
      const hg = c.createRadialGradient(-14, -20, 6, 4, 8, 82);
      const f = 0.55 + 0.45 * st.fill;
      hg.addColorStop(0, `rgb(${Math.round(226 * f)},${Math.round(88 * f)},${Math.round(84 * f)})`);
      hg.addColorStop(0.55, `rgb(${Math.round(160 * f)},${Math.round(30 * f)},${Math.round(40 * f)})`);
      hg.addColorStop(1, '#4a0a14');
      c.fillStyle = hg; c.fill();
      c.lineWidth = 1.4; c.strokeStyle = 'rgba(30,4,10,.7)'; c.stroke();
      // 심실 사이 고랑과 관상동맥, 오른심방 경계
      c.save(); heartPath(c); c.clip();
      c.beginPath(); c.moveTo(8, -40); c.bezierCurveTo(0, 0, 8, 40, 22, 68);
      c.strokeStyle = 'rgba(40,6,12,.55)'; c.lineWidth = 3.2; c.stroke();
      c.strokeStyle = 'rgba(232,170,120,.5)'; c.lineWidth = 1.2; c.stroke(); // 지방 위로 지나는 관상동맥 느낌
      c.beginPath(); c.moveTo(-36, -38); c.bezierCurveTo(-30, -14, -34, 8, -46, 26);
      c.strokeStyle = 'rgba(40,6,12,.45)'; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.moveTo(12, -20); c.bezierCurveTo(30, -6, 40, 14, 42, 34); c.moveTo(4, 10); c.bezierCurveTo(-10, 22, -20, 36, -22, 48);
      c.strokeStyle = 'rgba(240,120,110,.35)'; c.lineWidth = 1; c.stroke();
      // 빛(왼쪽 위)
      const sh = c.createRadialGradient(-22, -26, 2, -22, -26, 34);
      sh.addColorStop(0, 'rgba(255,220,210,.28)'); sh.addColorStop(1, 'rgba(255,220,210,0)');
      c.fillStyle = sh; c.fillRect(-80, -80, 160, 160);
      c.restore();
      c.restore();
      // 적혈구: 흐름에 따라 움직여요(동맥은 밝은 빨강, 정맥은 검붉은색)
      if (!RM) for (const cl of cells) {
        const v = VES[cl.vi], q = at(v.path, cl.s), tint = COL[v.k][1];
        const n = [-Math.sin(q[2]), Math.cos(q[2])], off = cl.j * v.w * 0.5;
        c.save(); c.translate(q[0] + n[0] * off, q[1] + n[1] * off); c.rotate(q[2]);
        c.fillStyle = tint; c.globalAlpha = 0.9;
        c.beginPath(); c.ellipse(0, 0, 2.5 * cl.r, 1.55 * cl.r, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(40,0,8,.35)'; c.beginPath(); c.ellipse(0, 0, 1 * cl.r, 0.6 * cl.r, 0, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      c.globalAlpha = 1;
      // 갈비뼈와 복장뼈(앞쪽 뼈는 반투명이라 심장이 비쳐 보여요)
      c.lineCap = 'round';
      RIBS.forEach(pair => pair.forEach(r => {
        line(c, r); c.strokeStyle = 'rgba(236,228,214,.10)'; c.lineWidth = 5; c.stroke();
        c.strokeStyle = 'rgba(246,240,228,.22)'; c.lineWidth = 1.1; c.stroke();
      }));
      const push = st.depth * 1.2; // 앞모습에서도 복장뼈가 조금 가라앉아 보여요
      c.save(); c.translate(0, push * 0.25);
      c.beginPath(); c.moveTo(164, 166); c.bezierCurveTo(163, 200, 164, 250, 167, 284); c.lineTo(170, 292); c.lineTo(173, 284); c.bezierCurveTo(176, 250, 177, 200, 176, 166); c.closePath();
      c.fillStyle = 'rgba(240,232,218,.10)'; c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(246,240,228,.30)'; c.stroke();
      c.restore();
      // 빗장뼈
      [[1], [-1]].forEach(([s2]) => { c.beginPath(); c.moveTo(170 + s2 * 9, 164); c.bezierCurveTo(170 + s2 * 44, 152, 170 + s2 * 84, 156, 170 + s2 * 108, 166); c.strokeStyle = 'rgba(246,240,228,.22)'; c.lineWidth = 3.5; c.stroke(); });
      // 손 위치 표시(가슴 정중앙, 복장뼈 아래쪽 절반)
      c.beginPath(); c.ellipse(170, 256 + push * 0.25, 18, 12, 0, 0, Math.PI * 2);
      c.setLineDash([3, 3]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.2; c.stroke(); c.setLineDash([]);
      const fade = c.createLinearGradient(0, 360, 0, 472); fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,1)');
      c.globalCompositeOperation = 'destination-out'; c.fillStyle = fade; c.fillRect(-20, 360, 380, 120); c.globalCompositeOperation = 'source-over';
      c.restore();
    }
    // 가슴 단면(발 쪽에서 본 모습, 병원 CT처럼): 위가 가슴 앞, 아래가 등. 두 손이 복장뼈를 누르면 심장이 복장뼈와 척추 사이에서 눌려요.
    function drawSection(x, y, w, h) {
      c.save(); c.translate(x, y);
      panel(w, h, w < 210 ? '가슴 단면' : '가슴 단면 (발 쪽에서 본 모습)');
      const LM = 48, rx = Math.max(16, Math.min(w * 0.38, 96, (h - 60) / 1.25, (w - LM - 8) / 2)), cx = Math.max(w * 0.56, LM + rx), ry = rx * 0.6, cy = Math.max(30 + ry, Math.min(h - ry - 16, 48 + (h - 48) * 0.6));
      const px = (2 * ry) / 20; // 가슴 앞뒤 두께를 약 20cm로 잡아요
      const D = st.depth * px, y0 = cy - ry;
      const wall = th => D * Math.exp(-Math.pow((th + Math.PI / 2) / 0.62, 2));
      const ptAt = (th, k) => [cx + rx * k * Math.cos(th), cy + ry * k * Math.sin(th) + wall(th) * (k > 0.8 ? 1 : k + 0.2)];
      // 몸 바깥(살갗과 근육)
      c.beginPath();
      for (let i = 0; i <= 72; i++) { const th = -Math.PI + i / 72 * Math.PI * 2, q = ptAt(th, 1); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }
      c.closePath();
      const tg = c.createRadialGradient(cx, cy, ry * 0.3, cx, cy, rx);
      tg.addColorStop(0, 'rgba(150,120,110,.16)'); tg.addColorStop(1, 'rgba(226,190,164,.20)');
      c.fillStyle = tg; c.fill(); c.strokeStyle = 'rgba(232,204,182,.5)'; c.lineWidth = 1.1; c.stroke();
      // 폐(공기라 어둡게)
      [-1, 1].forEach(sg => {
        c.beginPath();
        const lx = cx + sg * rx * 0.46, ly = cy + 2 + wall(-Math.PI / 2) * 0.15;
        c.ellipse(lx, ly, rx * 0.36, ry * 0.66, sg * 0.15, 0, Math.PI * 2);
        c.fillStyle = 'rgba(14,17,22,.92)'; c.fill(); c.strokeStyle = 'rgba(210,180,176,.22)'; c.lineWidth = 1; c.stroke();
        c.fillStyle = 'rgba(210,170,170,.14)';
        for (let i = 0; i < 9; i++) { const a2 = i * 0.7, r2 = (i % 3 + 1) * rx * 0.08; c.beginPath(); c.arc(lx + Math.cos(a2) * r2, ly + Math.sin(a2) * r2 * 1.3, 1.1, 0, Math.PI * 2); c.fill(); }
      });
      // 갈비뼈 단면(둘레를 따라 작은 뼈)
      c.fillStyle = 'rgba(238,230,216,.55)';
      for (let i = 0; i < 12; i++) {
        const th = -Math.PI / 2 + (i < 6 ? -1 : 1) * (0.55 + (i % 6) * 0.42);
        const q = ptAt(th, 0.9);
        c.save(); c.translate(q[0], q[1]); c.rotate(th + Math.PI / 2); c.beginPath(); c.ellipse(0, 0, 5.5, 2.4, 0, 0, Math.PI * 2); c.fill(); c.restore();
      }
      // 척추뼈(몸통, 가시돌기, 가로돌기)와 그 옆 대동맥
      const vy = cy + ry * 0.5, vr = ry * 0.22;
      c.fillStyle = 'rgba(238,230,216,.6)';
      c.beginPath(); c.arc(cx, vy, vr, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(cx - vr * 0.45, vy + vr * 0.8); c.lineTo(cx + vr * 0.45, vy + vr * 0.8); c.lineTo(cx + 2, cy + ry * 0.92); c.lineTo(cx - 2, cy + ry * 0.92); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(cx - vr * 1.2, vy + vr * 0.7, vr * 0.6, vr * 0.22, 0.4, 0, Math.PI * 2); c.ellipse(cx + vr * 1.2, vy + vr * 0.7, vr * 0.6, vr * 0.22, -0.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(18,21,26,.9)'; c.beginPath(); c.arc(cx, vy + vr * 1.05, vr * 0.32, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#a3262a'; c.beginPath(); c.arc(cx - vr * 1.45, vy - vr * 0.6, vr * 0.5, 0, Math.PI * 2); c.fill();
      // 복장뼈(누르면 같이 내려가요)
      const sy = y0 + D + ry * 0.1;
      rr(cx - 13, sy, 26, 7, 3); c.fillStyle = 'rgba(238,230,216,.75)'; c.fill();
      // 심장: 복장뼈와 척추 사이 공간에 맞춰 눌려요
      const hTop = sy + 9, hBot = vy - vr - 3, hr = Math.max(5, (hBot - hTop) / 2), hc = (hTop + hBot) / 2, rest = (vy - vr - 3 - (y0 + ry * 0.1 + 9)) / 2;
      const hx = cx + rx * 0.06, hw = rx * 0.34 + (rest - hr) * 0.55;
      const f = 0.5 + 0.5 * st.fill;
      const g = c.createRadialGradient(hx - hw * 0.3, hc - hr * 0.4, 2, hx, hc, hw * 1.1);
      g.addColorStop(0, `rgb(${Math.round(226 * f)},${Math.round(90 * f)},${Math.round(84 * f)})`); g.addColorStop(1, '#4a0a14');
      c.beginPath(); c.ellipse(hx, hc, hw, hr, -0.12, 0, Math.PI * 2); c.fillStyle = g; c.fill();
      c.strokeStyle = 'rgba(30,4,10,.75)'; c.lineWidth = 1; c.stroke();
      c.beginPath(); c.moveTo(hx - hw * 0.1, hc - hr * 0.9); c.quadraticCurveTo(hx + hw * 0.1, hc, hx - hw * 0.05, hc + hr * 0.9);
      c.strokeStyle = 'rgba(40,6,12,.55)'; c.lineWidth = 1.4; c.stroke();
      if (st.pulse > 0.08) {
        const a2 = Math.min(1, st.pulse);
        c.strokeStyle = `rgba(234,90,76,${0.3 + 0.55 * a2})`; c.lineWidth = 1.8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(hx - hw * 0.6, hc + hr * 0.5); c.quadraticCurveTo(cx - vr * 1.7, vy - vr * 1.4, cx - vr * 1.45, vy - vr * 1.15); c.stroke();
      }
      // 두 팔과 두 손: 팔꿈치를 펴고 어깨가 손 바로 위에(발 쪽에서 보면 두 팔이 겹쳐 보여요)
      const hy = y0 + D;
      const arm = c.createLinearGradient(cx - 14, 0, cx + 14, 0);
      arm.addColorStop(0, '#2b313b'); arm.addColorStop(0.5, '#434b57'); arm.addColorStop(1, '#2b313b');
      c.fillStyle = arm;
      c.beginPath(); c.moveTo(cx - 15, 28); c.lineTo(cx + 15, 28); c.lineTo(cx + 12, hy - 30); c.lineTo(cx - 12, hy - 30); c.closePath(); c.fill();
      const skin = c.createLinearGradient(cx - 24, hy - 30, cx + 24, hy);
      skin.addColorStop(0, '#d9a583'); skin.addColorStop(1, '#a86f54');
      c.fillStyle = skin;
      c.beginPath(); c.moveTo(cx - 11, hy - 31); c.lineTo(cx + 11, hy - 31); c.lineTo(cx + 12, hy - 20); c.lineTo(cx - 12, hy - 20); c.closePath(); c.fill(); // 손목
      // 위 손(깍지) + 아래 손(손바닥 아랫부분이 복장뼈 위)
      c.beginPath(); c.moveTo(cx - 20, hy - 9); c.bezierCurveTo(cx - 20, hy - 18, cx - 10, hy - 22, cx, hy - 22); c.bezierCurveTo(cx + 10, hy - 22, cx + 20, hy - 18, cx + 20, hy - 9); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(cx - 24, hy); c.bezierCurveTo(cx - 24, hy - 8, cx - 12, hy - 11, cx, hy - 11); c.bezierCurveTo(cx + 12, hy - 11, cx + 24, hy - 8, cx + 24, hy); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(70,36,24,.55)'; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(cx - 20, hy - 9); c.bezierCurveTo(cx - 10, hy - 11, cx + 10, hy - 11, cx + 20, hy - 9); c.stroke();
      for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(cx + i * 7, hy - 21); c.lineTo(cx + i * 7, hy - 12); c.stroke(); }
      // 깊이 자(0~6cm)와 약 5cm 띠, 지금 깊이 표시
      const rx0 = 14;
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(rx0, y0); c.lineTo(rx0, y0 + px * 6); c.stroke();
      c.font = '500 10px Pretendard, system-ui, sans-serif'; c.fillStyle = 'rgba(255,255,255,.62)'; c.textBaseline = 'middle'; c.textAlign = 'left';
      for (let i = 0; i <= 6; i++) { const yy = y0 + i * px; c.beginPath(); c.moveTo(rx0, yy); c.lineTo(rx0 + (i % 5 ? 3 : 7), yy); c.stroke(); if (i === 5 || (i === 0 && px * 5 >= 16)) c.fillText(i + 'cm', rx0 + 10, yy); }
      c.fillStyle = 'rgba(143,214,168,.28)'; c.fillRect(rx0 - 3, y0 + px * 4.6, 10, px * 0.8);
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(rx0 - 2, y0 + D); c.lineTo(rx0 - 8, y0 + D - 4); c.lineTo(rx0 - 8, y0 + D + 4); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.45)'; c.textAlign = 'right'; c.fillText('등', w - 10, h - 10);
      c.restore();
    }
    function drawGraph(x, y, w, h) {
      c.save(); c.translate(x, y);
      panel(w, h, '뇌로 가는 피의 흐름');
      const gx = 12, gy = 32, gw = w - 24, gh = h - 56;
      c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1;
      for (let i = 0; i <= 4; i++) { const yy = gy + gh * i / 4; c.beginPath(); c.moveTo(gx, yy); c.lineTo(gx + gw, yy); c.stroke(); }
      for (let i = 0; i <= 7; i++) { const xx = gx + gw * i / 7; c.beginPath(); c.moveTo(xx, gy); c.lineTo(xx, gy + gh); c.stroke(); }
      if (st.hist.length > 1) {
        const t1 = st.t;
        c.beginPath();
        st.hist.forEach(([t, v], i) => { const xx = gx + gw * (1 - (t1 - t) / 7), yy = gy + gh * (1 - v * 0.92); if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); });
        c.strokeStyle = '#ea5a4c'; c.lineWidth = 1.8; c.lineJoin = 'round'; c.stroke();
        const lx = gx + gw, ly = gy + gh * (1 - (1 - Math.exp(-st.pulse * 0.9)) * 0.92);
        c.fillStyle = '#ea5a4c'; c.beginPath(); c.arc(lx, ly, 2.6, 0, Math.PI * 2); c.fill();
      }
      c.font = '500 10px Pretendard, system-ui, sans-serif'; c.fillStyle = 'rgba(255,255,255,.5)'; c.textBaseline = 'alphabetic';
      c.fillText(w < 170 ? '상대값' : w < 230 ? '깊이와 다시 찬 양으로 본 상대값' : '누른 깊이와 다시 찬 양으로 만든 상대값', gx, h - 9);
      c.restore();
    }
    function panel(w, h, title) {
      rr(0, 0, w, h, 10); c.fillStyle = 'rgba(255,255,255,.035)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.09)'; c.lineWidth = 1; c.stroke();
      c.font = '600 11.5px Pretendard, system-ui, sans-serif'; c.fillStyle = 'rgba(255,255,255,.72)'; c.textBaseline = 'alphabetic';
      c.fillText(title, 12, 20);
    }
    function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function labels(x, y, s) {
      const L = [['뇌', 204, 40, 236, 26], ['심장', 210, 276, 262, 300], ['폐', 112, 296, 66, 322]];
      c.save(); c.font = '600 12px Pretendard, system-ui, sans-serif'; c.textBaseline = 'middle';
      L.forEach(([t, ax, ay, tx, ty]) => {
        const X = v => x + v * s, Y = v => y + v * s;
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X(ax), Y(ay)); c.lineTo(X(tx), Y(ty)); c.stroke();
        c.fillStyle = 'rgba(255,255,255,.85)'; c.textAlign = tx < ax ? 'right' : 'left'; c.fillText(t, X(tx) + (tx < ax ? -4 : 4), Y(ty));
      });
      c.restore();
    }
    function draw() {
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      const pad = 12;
      if (mode === 'wide') {
        const side = Math.min(W * 0.4, 260), fw = W - side - pad * 3, s = Math.min(fw / 340, (H - pad * 2) / 470);
        const fx = pad + (fw - 340 * s) / 2, fy = (H - 470 * s) / 2;
        drawFigure(fx, fy, s); labels(fx, fy, s);
        const sx = W - side - pad, sh = (H - pad * 3) * 0.56;
        if (H < 320) drawSection(sx, pad, side, H - pad * 2);
        else { drawSection(sx, pad, side, sh); drawGraph(sx, pad * 2 + sh, side, H - pad * 3 - sh); }
      } else {
        // 세로 화면: 몸 그림은 흐려지는 아래쪽(y 390 아래)을 잘라 위 칸을 크게 쓰고, 아래에 단면과 그래프를 나란히
        const bottom = Math.max(150, Math.min(H * 0.4, 230)), fh = H - bottom - pad * 3, s = Math.min((W - pad * 2) / 340, fh / 390);
        const fx = (W - 340 * s) / 2, fy = pad + Math.max(0, (fh - 390 * s) / 2);
        drawFigure(fx, fy, s); labels(fx, fy, s);
        const bw = (W - pad * 3) / 2, by = H - bottom - pad;
        drawSection(pad, by, bw, bottom); drawGraph(pad * 2 + bw, by, bw, bottom);
      }
    }
    function loop(ts) {
      if (dead) return;
      if (!cv.isConnected) { destroy(); return; }
      const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts;
      step(dt);
      if (!paused) draw();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    function destroy() { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); else window.removeEventListener('resize', fit); }
    return {
      // 지금 누르는 깊이(cm). 떼면 0을 보내요.
      depth(cm) { st.target = Math.max(0, Math.min(7, cm)); },
      pause(on) { paused = on == null ? !paused : !!on; if (!paused) draw(); return paused; },
      get paused() { return paused; },
      state: st, destroy, el: cv, reduced: RM,
    };
  }
  return { make };
})();

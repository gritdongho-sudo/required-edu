// 새 디자인(skin-pro)의 장면 도구. 온몸이 보이는 사람(옆모습, 관절로 자세를 잡아요), 원근이 있는 교실과 운동장, 실제 모양의 물건을 그려요.
// 모든 좌표는 SVG 안의 단위예요. 사람은 키가 약 170이고, 발바닥 가운데가 (0, 0)이에요.
const PV = (() => {
  let uid = 0;
  const id = p => `pv${p}${++uid}`;
  const R = Math.PI / 180;
  const f1 = v => Math.round(v * 10) / 10;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
  const len = a => Math.hypot(a[0], a[1]), unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
  const lerp = (a, b, k) => a + (b - a) * k;
  const SKIN = [['#f1cdb1', '#d9a98a', '#b98465'], ['#e4b794', '#c99473', '#a2704f'], ['#f6dac6', '#e0b69c', '#c18f72']];
  const HAIR = ['#2a2420', '#3d2b22', '#1d1b1e', '#4d3526'];

  // 부드러운 닫힌 곡선 (Catmull-Rom 을 베지어로)
  function smooth(pts, closed = true) {
    const n = pts.length, P = i => pts[(i + n) % n];
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = closed ? P(i - 1) : pts[Math.max(0, i - 1)], p1 = P(i), p2 = P(i + 1), p3 = closed ? P(i + 2) : pts[Math.min(n - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d + (closed ? ' Z' : '');
  }
  // 두 마디 팔다리의 가운데 관절 위치. sign -1 이면 무릎처럼 앞(+x)으로, +1 이면 팔꿈치처럼 뒤로 굽어요
  function ik(P, T, a, b, sign) {
    let d = sub(T, P), dl = len(d);
    dl = Math.min(Math.max(dl, Math.abs(a - b) + .5), a + b - .2);
    const base = Math.atan2(d[1], d[0]), al = Math.acos(Math.max(-1, Math.min(1, (a * a + dl * dl - b * b) / (2 * a * dl))));
    const ang = base + sign * al;
    const J = [P[0] + a * Math.cos(ang), P[1] + a * Math.sin(ang)];
    const E = add(J, mul(unit(sub(add(P, mul(unit(d), dl)), J)), b));
    return [J, E];
  }
  // 굵기가 줄어드는 팔다리 한 마디
  function seg(A, B, r1, r2, fill) {
    const u = unit(sub(B, A)), n = [-u[1], u[0]];
    const p = [add(A, mul(n, r1)), add(B, mul(n, r2)), sub(B, mul(n, r2)), sub(A, mul(n, r1))];
    return `<path d="M${p.map(q => f1(q[0]) + ' ' + f1(q[1])).join(' L')} Z" fill="${fill}"/><circle cx="${f1(A[0])}" cy="${f1(A[1])}" r="${r1}" fill="${fill}"/><circle cx="${f1(B[0])}" cy="${f1(B[1])}" r="${r2}" fill="${fill}"/>`;
  }
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(k < 1 ? v * k : v + (255 - v) * (k - 1)))));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  }

  // 자세: hip 골반 위치, tilt 몸통 기울기(앞으로 +), head 고개(몸통 기준), 손·발 목표점. 'mouth' 'face' 'head' 'back' 같은 이름도 돼요
  const POSE = {
    stand: { hip: [0, -84], tilt: 2, head: 0, nf: [4, -4], ff: [-5, -4], nh: [4, -76], fh: [-6, -78] },
    idle: { hip: [0, -84], tilt: 4, head: 6, nf: [6, -4], ff: [-6, -4], nh: [10, -80], fh: [-2, -80] },
    shout: { hip: [0, -84], tilt: 0, head: -10, nf: [8, -4], ff: [-8, -4], nh: 'mouth', fh: [-8, -80] },
    point: { hip: [0, -84], tilt: 2, head: -4, nf: [6, -4], ff: [-6, -4], nh: [54, -140], fh: [-4, -78] },
    reach: { hip: [0, -84], tilt: 6, head: -8, nf: [10, -4], ff: [-6, -4], nh: [46, -128], fh: [-2, -80] },
    phone: { hip: [0, -84], tilt: 4, head: 12, nf: [6, -4], ff: [-6, -4], nh: [12, -134], fh: [-4, -80], item: 'phone' },
    crouch: { hip: [-2, -62], tilt: 44, head: -34, nf: [24, -4], ff: [-18, -4], nh: 'mouth', fh: [40, -64], cloth: true },
    duck: { hip: [-6, -38], tilt: 64, head: 46, nf: [-28, -3], ff: [-32, -3], nh: 'back', fh: [30, -14], kneel: true },
    sit: { hip: [0, -48], tilt: 6, head: 2, nf: [40, -4], ff: [36, -4], nh: [34, -76], fh: [30, -78], chair: true },
    bend: { hip: [-6, -80], tilt: 58, head: -20, nf: [10, -4], ff: [-10, -4], nh: [40, -24], fh: [30, -30] },
    carry: { hip: [0, -84], tilt: 8, head: -2, nf: [10, -4], ff: [-6, -4], nh: [18, -96], fh: [14, -98] },
    arms: { hip: [0, -84], tilt: 0, head: -2, nf: [5, -4], ff: [-7, -4], nh: [14, -104], fh: [12, -100] },
    think: { hip: [0, -84], tilt: 3, head: 10, nf: [6, -4], ff: [-5, -4], nh: 'mouth', fh: [12, -98] },
    hip: { hip: [1, -84], tilt: 1, head: -4, nf: [9, -4], ff: [-9, -4], nh: [6, -76], fh: [-16, -90] },
    cheer: { hip: [0, -86], tilt: -2, head: -14, nf: [6, -6], ff: [-6, -4], nh: [16, -180], fh: [2, -182] },
    sad: { hip: [0, -83], tilt: 9, head: 26, nf: [5, -4], ff: [-5, -4], nh: [4, -74], fh: [-2, -74] },
    wave: { hip: [0, -84], tilt: 1, head: -6, nf: [6, -4], ff: [-6, -4], nh: [30, -166], fh: [-4, -78] },
    floor: { hip: [0, -14], tilt: 10, head: 24, nf: [52, -4], ff: [46, -4], nh: [38, -46], fh: [32, -48] },
  };
  function walkPose(ph, crouch) {
    const s = Math.sin(ph), c = Math.cos(ph), lift = k => Math.max(0, k);
    if (crouch) return { hip: [0, -62 + Math.abs(c) * 2], tilt: 44, head: -34, nf: [16 + s * 18, -4 - lift(c) * 8], ff: [-10 - s * 18, -4 - lift(-c) * 8], nh: 'mouth', fh: [38 - s * 6, -64 + c * 2], cloth: true };
    return { hip: [0, -84 + Math.abs(c) * 2.5], tilt: 4, head: -2, nf: [s * 20, -4 - lift(c) * 9], ff: [-s * 20, -4 - lift(-c) * 9], nh: [-s * 12 + 2, -78], fh: [s * 12 - 2, -78] };
  }
  const L = { th: 41, sh: 40, tor: 50, ua: 28, fa: 26 };

  // 사람 한 명(옆모습, +x 를 봐요). o: shirt, pants, shoe, tone, hair, style('short'|'bob'|'tail'|'long'), sleeve('short'|'long'), item, cloth
  function figure(pose, o = {}) {
    const p = Object.assign({}, typeof pose === 'string' ? POSE[pose] : pose);
    const [s0, s1, s2] = SKIN[o.tone || 0], hair = HAIR[o.hair || 0], shirt = o.shirt || '#5d6f8a', pants = o.pants || '#333a45', shoe = o.shoe || '#2a2d33';
    const far = k => shade(k, .8);
    const t = p.tilt * R, H = p.hip, U = [Math.sin(t), -Math.cos(t)];
    const neck = add(H, mul(U, L.tor)), sho = add(H, mul(U, L.tor - 6));
    const ha = (p.tilt + p.head) * R, HU = [Math.sin(ha), -Math.cos(ha)];
    const C = add(neck, mul(HU, 16));
    const rot = (v) => [v[0] * Math.cos(ha) - v[1] * Math.sin(ha), v[0] * Math.sin(ha) + v[1] * Math.cos(ha)];
    const at = v => add(C, rot(v));
    const hand = (tg, fr) => {
      if (Array.isArray(tg)) return tg;
      if (tg === 'mouth') return at([11, 7]);
      if (tg === 'face') return at([13, 0]);
      if (tg === 'head') return at([2, -15]);
      if (tg === 'back') return at([-6, -12]);
      return fr ? [-6, -78] : [4, -76];
    };
    const sf = add(sho, [-2, 0]), sn = add(sho, [1, 0]);
    const [fe, fw] = ik(sf, hand(p.fh, 1), L.ua, L.fa, 1), [ne, nw] = ik(sn, hand(p.nh), L.ua, L.fa, 1);
    const hipN = add(H, mul(U, -2)), hipF = add(add(H, mul(U, -2)), [-2, 0]);
    const [fk, fa] = ik(hipF, p.ff, L.th, L.sh, -1), [nk, na] = ik(hipN, p.nf, L.th, L.sh, -1);
    const sleeveLong = o.sleeve === 'long';
    const arm = (S, E, W, isFar) => {
      const sc = isFar ? far(shirt) : shirt, sk = isFar ? s2 : s1;
      const elbowMid = add(S, mul(sub(E, S), .72));
      return sleeveLong ? seg(S, E, 6.2, 5.2, sc) + seg(E, W, 5, 4, sc) + `<circle cx="${f1(W[0])}" cy="${f1(W[1])}" r="4.6" fill="${sk}"/>`
        : seg(elbowMid, E, 4.6, 4.4, sk) + seg(E, W, 4.4, 3.6, sk) + seg(S, elbowMid, 6.6, 5.8, sc) + `<ellipse cx="${f1(W[0])}" cy="${f1(W[1])}" rx="4.8" ry="4.2" fill="${sk}"/>`;
    };
    const legs = (Hp, K, A, isFar) => {
      const pc = isFar ? far(pants) : pants, sc = isFar ? far(shoe) : shoe;
      const kneel = p.kneel;
      const dir = kneel ? unit(sub(A, K)) : [1, 0];
      const toe = kneel ? add(A, mul(dir, 6)) : add(A, [15, 0]), heel = kneel ? sub(A, mul(dir, 2)) : add(A, [-4, 0]);
      const up = kneel ? [-dir[1] * 5, dir[0] * 5] : [0, -6.5];
      const shoeP = kneel ? `<path d="${smooth([add(heel, mul(up, -.2)), add(toe, mul(up, .2)), add(toe, up), add(heel, mul(up, 1.1))])}" fill="${sc}"/>`
        : `<path d="M${f1(heel[0])} ${f1(A[1] + 4)} L${f1(toe[0] - 2)} ${f1(A[1] + 4)} C${f1(toe[0] + 1)} ${f1(A[1] + 4)} ${f1(toe[0] + 1)} ${f1(A[1] - 2)} ${f1(toe[0] - 4)} ${f1(A[1] - 3.5)} L${f1(A[0] + 2)} ${f1(A[1] - 6)} L${f1(heel[0])} ${f1(A[1] - 5)} Z" fill="${sc}"/>`;
      return seg(Hp, K, 8.8, 6.8, pc) + seg(K, A, 6.8, 5.2, pc) + shoeP;
    };
    // 몸통: 등은 곧게, 가슴과 배는 살짝 나와요
    const n = [-U[1], U[0]], P = (k, f) => add(add(H, mul(U, k)), mul(n, f));
    const torsoPts = [P(-5, -10.5), P(14, -11.5), P(34, -11), P(46, -8), P(L.tor - 1, -3), P(L.tor - 2, 4), P(44, 10.5), P(32, 12.5), P(18, 11.5), P(4, 11.5), P(-6, 8.5)];
    const trunk = `<path d="${smooth(torsoPts)}" fill="url(#${o._g || 'x'})"/>`;
    const belt = `<path d="${smooth([P(-8, -10.6), P(4, -11.4), P(4.6, 11.6), P(-6, 10.8), P(-10, 2)])}" fill="${pants}"/><path d="M${f1(P(4, -11.4)[0])} ${f1(P(4, -11.4)[1])} L${f1(P(4.6, 11.6)[0])} ${f1(P(4.6, 11.6)[1])}" stroke="${shade(pants, .7)}" stroke-width="1.4"/>`;
    // 머리(옆얼굴)
    const face = [[-12, 3], [-12.6, -5], [-8, -11.6], [0, -13.4], [8, -10.4], [11, -4.8], [11.6, -1.2], [14.2, 2.2], [11.8, 3.8], [12.2, 6.6], [10.8, 8], [10.6, 10.6], [6.4, 12.6], [1, 12.4], [-4, 10.8], [-9.6, 7.6]].map(at);
    const style = o.style || 'short';
    const hairPts = ({
      short: [[-12.8, 5], [-13.6, -4], [-9, -12.6], [0, -15], [8.6, -12], [11.6, -6.2], [8, -7.4], [3, -8.2], [-2, -6.6], [-5, -2.4], [-7.6, 3.6]],
      bob: [[-13, 11], [-14.6, 0], [-10.6, -12], [0, -15.6], [9, -12.4], [12.2, -5.6], [7.6, -7.6], [2, -8.8], [-2.4, -6], [-4.4, 1], [-6, 8.6], [-8.8, 12.4]],
      long: [[-11, 24], [-15, 8], [-14.8, -3], [-10.6, -12.4], [0, -15.6], [9, -12.4], [12.2, -5.6], [7.6, -7.6], [2, -8.8], [-2.4, -6], [-4.6, 2], [-5.4, 12], [-6.4, 22]],
      tail: [[-12.6, 6], [-13.8, -4], [-9, -12.8], [0, -15.2], [9, -12.2], [11.8, -6], [8, -7.6], [3, -8.4], [-2, -6.6], [-5, -2], [-7.4, 4]],
    })[style].map(at);
    const tail = style === 'tail' ? `<path d="${smooth([[-11, -4], [-19, -1], [-22, 8], [-19, 18], [-15, 12], [-14, 3]].map(at))}" fill="${hair}"/>` : '';
    const eye = at([7.2, -1.2]), brow = [at([5.4, -4.6]), at([9.6, -4.4])], mouth = [at([9.2, 7.2]), at([11, 7])];
    const ear = at([-1.6, 1]);
    const cloth = p.cloth || o.cloth ? `<path d="${smooth([[6, 1.6], [16.4, 1], [17, 7], [15.4, 12], [7, 12.6], [5.4, 7]].map(at))}" fill="#e9eef2"/><path d="M${f1(at([8, 5])[0])} ${f1(at([8, 5])[1])} L${f1(at([16, 4.6])[0])} ${f1(at([16, 4.6])[1])}" stroke="#c6d1da" stroke-width=".9"/>` : '';
    const headSvg = `${seg(neck, add(neck, mul(HU, 6)), 4.6, 4.8, s1)}
      ${tail}<path d="${smooth(face)}" fill="url(#${o._s || 'x'})"/>
      <path d="${smooth(hairPts)}" fill="${hair}"/>
      <ellipse cx="${f1(ear[0])}" cy="${f1(ear[1])}" rx="2.3" ry="3.4" fill="${s1}" transform="rotate(${f1(p.tilt + p.head)} ${f1(ear[0])} ${f1(ear[1])})"/>
      ${o.sleep ? (() => { const e0 = at([5.6, -1]), e1 = at([8.8, -1]), e2 = at([7.2, .2]); return `<path d="M${f1(e0[0])} ${f1(e0[1])} Q${f1(e2[0])} ${f1(e2[1])} ${f1(e1[0])} ${f1(e1[1])}" stroke="#2b211c" stroke-width="1" fill="none" stroke-linecap="round"/>`; })() : `<ellipse cx="${f1(eye[0])}" cy="${f1(eye[1])}" rx="1.1" ry="1.5" fill="#2b211c"/>`}
      <path d="M${f1(brow[0][0])} ${f1(brow[0][1])} L${f1(brow[1][0])} ${f1(brow[1][1])}" stroke="${shade(hair, 1)}" stroke-width="1.3" stroke-linecap="round"/>
      ${p.cloth || o.cloth ? '' : `<path d="M${f1(mouth[0][0])} ${f1(mouth[0][1])} L${f1(mouth[1][0])} ${f1(mouth[1][1])}" stroke="#9a5d4e" stroke-width="1" stroke-linecap="round"/>`}${cloth}`;
    const itemSvg = (p.item || o.item) === 'phone' ? `<rect x="${f1(nw[0] - 3)}" y="${f1(nw[1] - 7)}" width="6" height="11" rx="1.4" fill="#22262c" transform="rotate(${f1(p.tilt + p.head)} ${f1(nw[0])} ${f1(nw[1])})"/>` : (p.item || o.item) === 'clip' ? `<g transform="translate(${f1(nw[0] + 2)} ${f1(nw[1] - 20)}) rotate(8)"><rect width="18" height="25" rx="1.6" fill="#a2825e"/><rect x="2" y="4" width="14" height="19" fill="#f6f3ec"/><rect x="5" y="-1" width="8" height="4" rx="1" fill="#7b8087"/><path d="M4.5 9 h9 M4.5 13 h9 M4.5 17 h6" stroke="#9aa0a8" stroke-width="1"/></g>` : '';
    const g = id('g'), sk = id('s');
    const defs = `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${f1(H[0] - 12)}" y1="0" x2="${f1(H[0] + 12)}" y2="0"><stop offset="0" stop-color="${shade(shirt, .84)}"/><stop offset=".55" stop-color="${shirt}"/><stop offset="1" stop-color="${shade(shirt, 1.08)}"/></linearGradient>
      <linearGradient id="${sk}" gradientUnits="userSpaceOnUse" x1="${f1(C[0] - 12)}" y1="0" x2="${f1(C[0] + 14)}" y2="0"><stop offset="0" stop-color="${s1}"/><stop offset=".6" stop-color="${s0}"/><stop offset="1" stop-color="${s0}"/></linearGradient></defs>`;
    o._g = g; o._s = sk;
    const trunk2 = `<path d="${smooth(torsoPts)}" fill="url(#${g})"/>`;
    const headSvg2 = headSvg.replace(`url(#x)`, `url(#${sk})`);
    const shadow = o.noShadow ? '' : `<ellipse cx="${f1(H[0] + 4)}" cy="1" rx="${p.kneel ? 40 : 26}" ry="4.5" fill="#000" opacity=".16"/>`;
    const chair = p.chair ? `<g class="pv-chair"><path d="M${f1(H[0] - 14)} 0 V${f1(H[1] + 8)} M${f1(H[0] + 16)} 0 V${f1(H[1] + 8)}" stroke="#7d848d" stroke-width="3"/><rect x="${f1(H[0] - 18)}" y="${f1(H[1] + 4)}" width="38" height="6" rx="2" fill="#b58f64"/><path d="M${f1(H[0] - 16)} ${f1(H[1] + 6)} V${f1(H[1] - 36)}" stroke="#7d848d" stroke-width="3"/><rect x="${f1(H[0] - 21)}" y="${f1(H[1] - 40)}" width="8" height="26" rx="2" fill="#b58f64"/></g>` : '';
    return `${defs}${shadow}${chair}${arm(sf, fe, fw, 1)}${legs(hipF, fk, fa, 1)}${trunk2}${belt}${legs(hipN, nk, na, 0)}${headSvg2}${arm(sn, ne, nw, 0)}${itemSvg}`;
  }
  // 놓는 자리와 크기, 방향을 붙인 사람
  function person(pose, o = {}) {
    const s = o.scale || 1, fl = o.flip ? -1 : 1;
    return `<g class="${o.cls || 'pv-fig'}" transform="translate(${f1(o.x || 0)} ${f1(o.y || 0)}) scale(${f1(s * fl * 100) / 100} ${f1(s * 100) / 100})">${figure(pose, o)}</g>`;
  }

  // ---- 원근이 있는 교실 (400 × 250) ----
  // 뒷벽 x 96~304, y 44~168. 소실점 (200, 104). depth 0 = 맨 앞(바닥 y 250), 1 = 뒷벽
  const RM = { W: 400, H: 250, bx0: 96, bx1: 304, by0: 44, by1: 168 };
  const floorY = d => lerp(RM.H, RM.by1, d);
  const floorX = (u, d) => lerp(lerp(0, RM.bx0, d), lerp(RM.W, RM.bx1, d), u);
  const scaleAt = d => lerp(1, (RM.bx1 - RM.bx0) / RM.W, d);
  function desk(u, d, o = {}) {
    const x = floorX(u, d), y = floorY(d), s = scaleAt(d), w = 96 * s, dp = 30 * s, h = 62 * s;
    const top = o.top || '#c9a77c', leg = '#7d848d';
    const k = (x - 200) / 200 * 6 * s;
    return `<g class="pv-desk">
      <path d="M${f1(x - w / 2 + 3 * s)} ${f1(y)} v${f1(-h)} M${f1(x + w / 2 - 3 * s)} ${f1(y)} v${f1(-h)}" stroke="${leg}" stroke-width="${f1(2.6 * s)}"/>
      <path d="M${f1(x - w / 2 + 6 * s - k)} ${f1(y - dp)} v${f1(-h + dp)} M${f1(x + w / 2 - 6 * s - k)} ${f1(y - dp)} v${f1(-h + dp)}" stroke="${shade(leg, .8)}" stroke-width="${f1(2.2 * s)}"/>
      <path d="M${f1(x - w / 2)} ${f1(y - h)} L${f1(x + w / 2)} ${f1(y - h)} L${f1(x + w / 2 - 5 * s - k)} ${f1(y - h - dp * .55)} L${f1(x - w / 2 + 5 * s - k)} ${f1(y - h - dp * .55)} Z" fill="${top}"/>
      <rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(3.2 * s)}" fill="${shade(top, .78)}"/>
      <rect x="${f1(x - w / 2 + 4 * s)}" y="${f1(y - h + 3.2 * s)}" width="${f1(w - 8 * s)}" height="${f1(7 * s)}" fill="#6d737b" opacity=".55"/>
    </g>`;
  }
  function room(o = {}) {
    const g = id('r');
    const { bx0, bx1, by0, by1, W, H } = RM;
    const floorLines = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return `<path d="M${f1(lerp(0, W, u))} ${H} L${f1(lerp(bx0, bx1, u))} ${by1}" stroke="#8a6a48" stroke-opacity=".22" stroke-width="1"/>`; }).join('')
      + [0.18, 0.4, 0.62, 0.82].map(d => `<path d="M${f1(floorX(0, d))} ${f1(floorY(d))} H${f1(floorX(1, d))}" stroke="#8a6a48" stroke-opacity=".16"/>`).join('');
    const win = o.window !== false ? `<path d="M${bx1 + 14} 70 L${W - 28} 46 L${W - 28} 164 L${bx1 + 14} 152 Z" fill="url(#${g}sky)"/>
      <path d="M${bx1 + 14} 70 L${W - 28} 46 L${W - 28} 164 L${bx1 + 14} 152 Z M${f1((bx1 + 14 + W - 28) / 2)} ${f1((70 + 46) / 2)} V${f1((152 + 164) / 2)} M${bx1 + 14} 111 L${W - 28} 105" fill="none" stroke="#e8e4dc" stroke-width="3.4" class="pv-winframe"/>
      <path class="pv-beam" d="M${bx1 + 14} 152 L${W - 28} 164 L${W - 120} ${H} L${bx1 - 60} ${H} Z" fill="#fff8e6" opacity=".28"/>` : '';
    const door = o.door !== false ? `<path d="M28 ${f1(lerp(H, by1, .72) - 0)} L28 62 L70 52 L70 ${f1(by1 + 10)} Z" fill="url(#${g}door)"/><path d="M28 62 L70 52 L70 ${by1 + 10}" fill="none" stroke="#6a5546" stroke-width="2"/>
      <circle cx="62" cy="128" r="2.4" fill="#c9c2b4"/><rect x="38" y="66" width="22" height="26" fill="#a9c1cf" opacity=".6" transform="skewY(-13) translate(0 14)"/>` : '';
    const board = o.board === false ? '' : `<rect x="${bx0 + 30}" y="${by0 + 22}" width="${bx1 - bx0 - 60}" height="58" rx="2" fill="#35504a"/><rect x="${bx0 + 30}" y="${by0 + 78}" width="${bx1 - bx0 - 60}" height="4" fill="#a89a86"/>
      <path d="M${bx0 + 44} ${by0 + 40} h40 M${bx0 + 44} ${by0 + 50} h62 M${bx0 + 44} ${by0 + 60} h30" stroke="#d9e2dc" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>
      ${o.boardText ? `<text x="${bx1 - 48}" y="${by0 + 44}" text-anchor="end" font-size="9" fill="#dfe8e2" fill-opacity=".8" font-family="Pretendard, system-ui, sans-serif">${o.boardText}</text>` : ''}`;
    const lamps = [[150, 18, 1], [250, 18, 1], [128, 34, .7], [272, 34, .7]].map(([x, y, s], i) => `<g class="pv-lamp" data-i="${i}" style="transform-origin:${x}px ${f1(y - 14 * s)}px"><path d="M${x} ${f1(y - 14 * s)} V${y}" stroke="#8d8a84" stroke-width="1"/><rect x="${f1(x - 26 * s)}" y="${y}" width="${f1(52 * s)}" height="${f1(5 * s)}" rx="2" fill="#f4f2ec"/><rect x="${f1(x - 24 * s)}" y="${f1(y + 4 * s)}" width="${f1(48 * s)}" height="${f1(2 * s)}" fill="#fffbe9"/></g>`).join('');
    const lockers = o.lockers ? `<g class="pv-lockers"><path d="M${bx0 - 2} ${by1} L${bx0 - 2} ${by1 - 64} L${bx0 - 30} ${by1 - 74} L${bx0 - 30} ${by1 + 10} Z" fill="#8c96a0"/>
      <path d="M${bx0 - 16} ${by1 - 69} V${by1 + 5} M${bx0 - 30} ${by1 - 38} L${bx0 - 2} ${by1 - 32}" stroke="#6d7680" stroke-width="1.2"/></g>` : '';
    return `<defs>
        <linearGradient id="${g}back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe6dd"/><stop offset="1" stop-color="#ddd6ca"/></linearGradient>
        <linearGradient id="${g}left" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc7ba"/><stop offset="1" stop-color="#e2dcd1"/></linearGradient>
        <linearGradient id="${g}right" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#d5cdc0"/><stop offset="1" stop-color="#e6e0d6"/></linearGradient>
        <linearGradient id="${g}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b99a76"/><stop offset="1" stop-color="#a1805d"/></linearGradient>
        <linearGradient id="${g}ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f0ea"/><stop offset="1" stop-color="#e7e2d9"/></linearGradient>
        <linearGradient id="${g}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe1ea"/><stop offset="1" stop-color="#eef3ef"/></linearGradient>
        <linearGradient id="${g}door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6e58"/><stop offset="1" stop-color="#a3846a"/></linearGradient>
        <radialGradient id="${g}vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
      </defs>
      <path d="M0 0 H${W} L${bx1} ${by0} H${bx0} Z" fill="url(#${g}ceil)"/>
      <rect x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}" fill="url(#${g}back)"/>
      <path d="M0 0 L${bx0} ${by0} V${by1} L0 ${H} Z" fill="url(#${g}left)"/>
      <path d="M${W} 0 L${bx1} ${by0} V${by1} L${W} ${H} Z" fill="url(#${g}right)"/>
      <path d="M0 ${H} L${bx0} ${by1} H${bx1} L${W} ${H} Z" fill="url(#${g}floor)"/>${floorLines}
      <path d="M0 ${H - 2} L${bx0} ${by1 - 1} H${bx1} L${W} ${H - 2}" fill="none" stroke="#7c6a58" stroke-opacity=".35" stroke-width="3"/>
      ${o.cab === false ? '' : `<g class="pv-cab"><rect x="${bx1 - 30}" y="${by1 - 56}" width="26" height="56" fill="#a9aeb3"/><rect x="${bx1 - 30}" y="${by1 - 56}" width="26" height="3" fill="#c3c7cb"/><path d="M${bx1 - 17} ${by1 - 52} V${by1 - 2}" stroke="#8b9096" stroke-width="1"/><rect class="pv-cabtop" x="${bx1 - 28}" y="${by1 - 66}" width="8" height="10" fill="#a9483d"/><rect x="${bx1 - 19}" y="${by1 - 64}" width="12" height="8" fill="#4f6f95"/></g>`}
      ${board}${win}${door}${lockers}${lamps}`;
  }
  const vignette = () => `<rect class="pv-vig" width="${RM.W}" height="${RM.H}" fill="url(#${'pvvig'})" pointer-events="none"/>`;

  // 연기: 흐릿한 덩어리 여러 개. depth(0~1)로 천장에서 얼마나 내려왔는지 정해요
  function smokeDefs() { return `<filter id="pvblur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><linearGradient id="pvsmkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3238"/><stop offset=".7" stop-color="#4a4e56"/><stop offset="1" stop-color="#5d626a"/></linearGradient>`; }
  // 연기는 한 덩어리 층으로 내려와요. 아래 가장자리만 출렁이고, 가장자리에 덩이가 부풀어요. 투명도는 묶음 전체에 한 번만 줘서 겹친 곳이 따로 짙어지지 않아요
  function smoke(n = 16) {
    const m = Math.min(n, 12);
    return `<g class="pv-smoke" filter="url(#pvblur)" opacity=".74"><path class="pv-smk-body" d="M-30 -30 H430 V10 H-30 Z" fill="url(#pvsmkg)"/>${Array.from({ length: m }, (_, i) => `<ellipse class="pv-pf" data-i="${i}" cx="${f1(i * 38 - 10)}" cy="10" rx="${30 + (i * 13) % 18}" ry="${12 + (i * 7) % 8}" fill="#5a5f67"/>`).join('')}</g>`;
  }
  function smokeTo(svg, depth, t) {
    const body = svg.querySelector('.pv-smk-body');
    if (body) {
      let d = 'M-30 -30 H430 V' + f1(depth);
      for (let x = 430; x >= -30; x -= 20) d += ` L${x} ${f1(depth + Math.sin(x * .035 + t * .9) * 5 + Math.sin(x * .011 - t * .5) * 4)}`;
      body.setAttribute('d', d + ' Z');
    }
    svg.querySelectorAll('.pv-pf').forEach(p => { const i = +p.dataset.i; p.setAttribute('cy', f1(depth - 2 + Math.sin(t * 1.1 + i * 1.7) * 4)); p.setAttribute('cx', f1(((i * 38 + t * (8 + i % 4 * 2)) % 470) - 35)); });
  }
  // 흔들림: 장면 안 한 그룹을 흔들고, 전등을 흔들어요
  function shake(svg, k, amp = 3) {
    const g = svg.querySelector('.pv-world'); if (g) g.setAttribute('transform', `translate(${f1(Math.sin(k * 37) * amp)} ${f1(Math.cos(k * 29) * amp * .5)})`);
    svg.querySelectorAll('.pv-lamp').forEach(l => { l.style.transform = `rotate(${f1(Math.sin(k * 6 + +l.dataset.i) * amp * 4)}deg)`; });
  }

  // 부드럽게 반복하는 움직임 도우미. 장면이 사라지면 멈춰요
  function loop(host, fn) {
    const RMo = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t0 = 0, on = true;
    const step = ts => { if (!on || !host.isConnected) return; if (!t0) t0 = ts; fn((ts - t0) / 1000); if (!RMo) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    return { stop() { on = false; } };
  }
  // 한 번 움직이는 도우미: ms 동안 k 가 0→1
  function tween(host, ms, fn, end) {
    let t0 = 0;
    const step = ts => { if (!host.isConnected) return; if (!t0) t0 = ts; const k = Math.min(1, (ts - t0) / ms); fn(k); if (k < 1) requestAnimationFrame(step); else end && end(); };
    requestAnimationFrame(step);
  }
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

  // 고를 거리: 장면 밖, 얇은 선의 목록
  function pick(F, items, o = {}) {
    let box = F.st.querySelector('.pv-pick');
    if (!box) { box = document.createElement('div'); box.className = 'pv-pick'; F.st.querySelector('.el-bar').insertBefore(box, F.act); }
    box.className = 'pv-pick' + (o.cols ? ' pv-c' + o.cols : '') + (o.toggle ? ' pv-tg' : '');
    box.innerHTML = (o.title ? `<p class="pv-pt">${o.title}</p>` : '') + items.map(it => `<button type="button" class="pv-op" data-k="${it.k}"${o.toggle ? ' aria-pressed="false"' : ''}>${it.ico ? `<span class="pv-ico" aria-hidden="true">${it.ico}</span>` : ''}<span>${it.t}</span>${it.sub ? `<small>${it.sub}</small>` : ''}</button>`).join('');
    return box;
  }
  const clearPick = F => { const b = F.st.querySelector('.pv-pick'); if (b) b.remove(); };

  // ---- 실제 모양 물건 (가운데 아래가 0,0, 너비 약 40) ----
  const OBJ = {
    water: `<rect x="-8" y="-46" width="16" height="42" rx="6" fill="#bfe0ef" opacity=".9"/><rect x="-8" y="-30" width="16" height="12" fill="#3f86b5"/><rect x="-4.6" y="-52" width="9.2" height="7" rx="1.6" fill="#2f6f9a"/><path d="M-5 -40 v28" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`,
    food: `<rect x="-16" y="-26" width="22" height="24" rx="2" fill="#c8a25b"/><rect x="-16" y="-26" width="22" height="6" fill="#a9843f"/><rect x="2" y="-34" width="16" height="32" rx="2" fill="#e0c88b"/><rect x="4" y="-28" width="12" height="8" fill="#b3463a"/>`,
    light: `<rect x="-18" y="-16" width="26" height="12" rx="4" fill="#3b4048"/><path d="M8 -19 L18 -23 V3 L8 -1 Z" fill="#5b616a"/><ellipse cx="18" cy="-10" rx="2.4" ry="13" fill="#f5e6a6"/><rect x="-10" y="-17" width="6" height="3" rx="1" fill="#c9462f"/>`,
    radio: `<rect x="-20" y="-28" width="40" height="26" rx="4" fill="#4d5560"/><circle cx="-8" cy="-15" r="8" fill="#2b3037"/><circle cx="-8" cy="-15" r="5" fill="#3b424b"/><rect x="4" y="-22" width="12" height="6" rx="1" fill="#9fc3a6"/><path d="M12 -28 L22 -46" stroke="#8d939b" stroke-width="2" stroke-linecap="round"/>`,
    aid: `<rect x="-19" y="-28" width="38" height="26" rx="4" fill="#f3f1ec"/><rect x="-19" y="-28" width="38" height="5" rx="2" fill="#dcd8cf"/><rect x="-6" y="-34" width="12" height="6" rx="2" fill="none" stroke="#9a968d" stroke-width="2"/><path d="M0 -22 v14 M-7 -15 h14" stroke="#c84a3c" stroke-width="4.4"/>`,
    batt: `<rect x="-17" y="-18" width="28" height="16" rx="3" fill="#2f3d36"/><rect x="11" y="-13" width="4" height="6" rx="1" fill="#2f3d36"/><rect x="-14" y="-15" width="12" height="10" rx="1.5" fill="#5dab7a"/><rect x="-24" y="-10" width="6" height="8" rx="1" fill="#c0c6cc"/>`,
    card: `<rect x="-18" y="-26" width="36" height="24" rx="3" fill="#faf8f3"/><rect x="-18" y="-26" width="36" height="6" rx="2" fill="#c0503f"/><path d="M-13 -15 h20 M-13 -10 h24 M-13 -5 h14" stroke="#9aa0a8" stroke-width="1.6"/>`,
    whistle: `<path d="M-16 -16 h18 a9 9 0 1 1 -8 10 h-10 z" fill="#e2b94a"/><circle cx="4" cy="-8" r="3" fill="#a57f1d"/><path d="M-16 -16 C-22 -24 -14 -30 -8 -26" fill="none" stroke="#c84a3c" stroke-width="1.6"/>`,
    mask: `<path d="M-15 -20 Q0 -28 15 -20 V-10 Q0 0 -15 -10 Z" fill="#f4f6f8"/><path d="M-15 -18 Q-22 -14 -19 -8 M15 -18 Q22 -14 19 -8" stroke="#c7cdd3" stroke-width="1.4" fill="none"/><path d="M-11 -17 h22 M-11 -13 h22" stroke="#dde2e6" stroke-width="1.2"/>`,
    blanket: `<path d="M-18 -22 L14 -26 L18 -4 L-14 -2 Z" fill="#d6b95e"/><path d="M-18 -22 L14 -26 L16 -15 L-16 -11 Z" fill="#e8d48e"/><path d="M-12 -18 L12 -8" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`,
    clothes: `<rect x="-18" y="-16" width="36" height="14" rx="4" fill="#59779a"/><rect x="-16" y="-24" width="32" height="10" rx="4" fill="#7895b6"/><path d="M-10 -20 h20" stroke="#fff" stroke-opacity=".35"/>`,
    meds: `<rect x="-9" y="-30" width="18" height="28" rx="3" fill="#f2efe8"/><rect x="-10" y="-36" width="20" height="8" rx="2" fill="#6d6fa8"/><rect x="-6" y="-22" width="12" height="9" fill="#d9d3e8"/>`,
    copy: `<rect x="-14" y="-30" width="26" height="28" rx="1.5" fill="#e9e6df"/><rect x="-10" y="-34" width="26" height="30" rx="1.5" fill="#faf8f3"/><path d="M-6 -26 h16 M-6 -21 h18 M-6 -16 h12" stroke="#a3a8ae" stroke-width="1.4"/>`,
    game: `<rect x="-22" y="-20" width="44" height="18" rx="8" fill="#3a3f47"/><path d="M-13 -15 v8 M-17 -11 h8" stroke="#c9ced4" stroke-width="2.2"/><circle cx="11" cy="-13" r="2.2" fill="#c56b5f"/><circle cx="16" cy="-9" r="2.2" fill="#6a8fb8"/>`,
    pot: `<path d="M-24 -30 h48 v20 q0 8 -8 8 h-32 q-8 0 -8 -8 z" fill="#9aa3ac"/><path d="M-24 -30 h48 v5 h-48 z" fill="#b8c0c7"/><path d="M-30 -26 h6 M24 -26 h6" stroke="#6d757d" stroke-width="3.4" stroke-linecap="round"/><path d="M-14 -30 q14 -12 28 0" fill="#c2c9cf"/>`,
    doll: `<ellipse cx="0" cy="-14" rx="16" ry="13" fill="#c9a17a"/><circle cx="0" cy="-34" r="11" fill="#c9a17a"/><circle cx="-9" cy="-43" r="4.4" fill="#b88e66"/><circle cx="9" cy="-43" r="4.4" fill="#b88e66"/><circle cx="-3.6" cy="-35" r="1.3" fill="#3a2a22"/><circle cx="3.6" cy="-35" r="1.3" fill="#3a2a22"/><ellipse cx="0" cy="-30" rx="3.4" ry="2.4" fill="#e0c3a4"/>`,
    glass: `<path d="M-5 -52 h10 v10 q8 5 8 14 v24 q0 2 -2 2 h-22 q-2 0 -2 -2 v-24 q0 -9 8 -14 z" fill="#6fa57f" opacity=".85"/><rect x="-5.6" y="-56" width="11.2" height="5" rx="1" fill="#c9a24b"/><path d="M-6 -28 v20" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`,
    laptop: `<path d="M-18 -36 h36 v24 h-36 z" fill="#3d434b"/><rect x="-15" y="-33" width="30" height="18" fill="#8fb0c7"/><path d="M-24 -10 h48 l-3 6 h-42 z" fill="#aab1b9"/>`,
    books: `<rect x="-20" y="-10" width="40" height="8" rx="1.5" fill="#a9483d"/><rect x="-18" y="-18" width="36" height="8" rx="1.5" fill="#4f6f95"/><rect x="-20" y="-26" width="38" height="8" rx="1.5" fill="#5f8a63"/><path d="M-16 -22 h30 M-14 -14 h28 M-16 -6 h32" stroke="#fff" stroke-opacity=".3"/>`,
  };
  const obj = (k, x = 0, y = 0, s = 1, cls = '') => `<g class="pv-obj ${cls}" data-o="${k}" transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><ellipse cx="0" cy="-1" rx="20" ry="3" fill="#000" opacity=".14"/>${OBJ[k] || ''}</g>`;
  const objIcon = k => `<svg viewBox="-28 -58 56 62" aria-hidden="true">${OBJ[k] || ''}</svg>`;

  // 움직이는 사람: 목표 자리(gx, gy, gs)를 주면 걸어가고, 닿으면 then 을 불러요
  const actor = o => Object.assign({ x: 0, y: 240, s: .8, gx: null, gy: null, gs: null, op: 1, gop: 1, pose: 'idle', flip: false, sp: 90, crouch: false, wait: 0, then: null, look: {} }, o);
  function stepActor(a, dt) {
    if (a.wait > 0) { a.wait -= dt; a._mv = false; return false; }
    let moving = false;
    if (a.gx != null) {
      const dx = a.gx - a.x, dy = (a.gy ?? a.y) - a.y, d = Math.hypot(dx, dy);
      if (d > 1) { const k = Math.min(1, dt * a.sp / d); a.x += dx * k; a.y += dy * k; if (a.gs != null) a.s += (a.gs - a.s) * k; a.flip = dx < -.3 ? true : dx > .3 ? false : a.flip; moving = true; }
      else { a.x = a.gx; a.y = a.gy ?? a.y; if (a.gs != null) a.s = a.gs; a.gx = a.gy = a.gs = null; if (a.then) { const f = a.then; a.then = null; f(a); } }
    }
    if (Math.abs(a.gop - a.op) > .01) a.op += Math.sign(a.gop - a.op) * Math.min(Math.abs(a.gop - a.op), dt * 1.2);
    a._mv = moving;
    return moving;
  }
  function drawActor(a, t) {
    if (a.op <= .02) return '';
    const pose = a._mv ? walkPose(t * (a.crouch ? 8 : 10) + a.x * .01, a.crouch) : a.pose;
    const fig = person(pose, Object.assign({ x: a.x, y: a.y, scale: a.s, flip: a.flip }, a.look));
    return a.op < .99 ? `<g opacity="${f1(a.op)}">${fig}</g>` : fig;
  }
  // 세계 좌표(wx, wy)에 손을 두는 자세를 만들어요 (사람 자리 x, y, 크기 s, 뒤집힘 flip)
  const reachTo = (base, a, wx, wy, hand = 'nh') => Object.assign({}, typeof base === 'string' ? POSE[base] : base, { [hand]: [(wx - a.x) / (a.s * (a.flip ? -1 : 1)), (wy - a.y) / a.s] });
  const text = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 9}" font-weight="${o.w || 600}" fill="${o.c || '#fff'}"${o.op ? ` opacity="${o.op}"` : ''} font-family="Pretendard, system-ui, sans-serif"${o.cls ? ` class="${o.cls}"` : ''}>${t}</text>`;

  return { actor, stepActor, drawActor, reachTo, text, figure, person, POSE, walkPose, room, desk, floorX, floorY, scaleAt, RM, smokeDefs, smoke, smokeTo, shake, loop, tween, ease, pick, clearPick, obj, objIcon, OBJ, shade, smooth, lerp };
})();

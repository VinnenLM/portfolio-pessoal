// Sprites do SpriteCook guardados em arte-guardada/. Para usar de novo: mova o PNG de volta para www/ e troque a chave para true.
var SPRITE_ART = { mages: false, visitors: false, slimes: false, fly: false };
/* =====================================================================
   POPMANCER · arte desenhada por código
   - Art.mage: magos com esqueleto animado (um visual único por mago).
     Mesmo tamanho em todas as poses (parado, andar, pulo, magia, escada, dano),
     e a mão livre balança de forma contínua (sem "teleporte" entre quadros).
   - Art.coin, Art.shield, Art.visitor: moeda, barreira e visitantes da fase.
   Tudo é desenhado em unidades lógicas (o mago mede ~58 de altura com o chapéu).
   ===================================================================== */
(function () {
  'use strict';
  const TAU = Math.PI * 2, OL = '#1d1428';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const shade = (h, k) => {                 // k > 0 clareia, k < 0 escurece
    if (!/^#[0-9a-f]{6}$/i.test(h)) return h;
    const c = hx(h).map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)));
    return '#' + c.map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join('');
  };

  // ---------- Visual de cada mago ----------
  // robe/trim = manto e acabamento · skin = pele · hair [cor, estilo] · hat [tipo, cor, faixa, emblema]
  // staff = cabeça do cajado · cape = capa (ou null) · eyes = cor dos olhos · x = acessórios
  const D = {
    hero:      { robe: '#3b5bdb', trim: '#ffd43b', skin: '#ffd8b0', hair: ['#f2d28b', 'short'], hat: ['wizard', '#4263eb', '#ffd43b', 'star'], staff: 'orb', cape: null, eyes: '#2b6cd4', x: [] },
    fogo:      { robe: '#c92a2a', trim: '#ffa94d', skin: '#ffd1a8', hair: ['#ff8a1f', 'flame'], hat: ['none'], staff: 'flame', cape: '#7a1414', eyes: '#e8590c', x: ['scarfFire'] },
    bruxa:     { robe: '#7b2f9e', trim: '#2b1b33', skin: '#bfe8a0', hair: ['#2a1b38', 'long'], hat: ['witch', '#2b1b33', '#a05cd6', 'buckle'], staff: 'moon', cape: null, eyes: '#9c36b5', x: ['wart'] },
    druida:    { robe: '#2b8a3e', trim: '#a9e34b', skin: '#f2c49b', hair: ['#7a4b26', 'long'], hat: ['leaves', '#69db7c'], staff: 'leaf', cape: '#5c3d1e', eyes: '#2f9e44', x: ['shortBeard'] },
    necro:     { robe: '#2f3438', trim: '#8ce99a', skin: '#c9d1d6', hair: ['#000000', 'none'], hat: ['hood', '#23272b', '#3d444a'], staff: 'skull', cape: null, eyes: '#69ff8a', shadowFace: true, x: ['bones'] },
    arqui:     { robe: '#f1f3f5', trim: '#fab005', skin: '#ffd8b0', hair: ['#f8f9fa', 'short'], hat: ['tall', '#f8f9fa', '#fab005', 'stars'], staff: 'crystal', cape: '#4c6ef5', eyes: '#1c7ed6', x: ['longBeard'] },
    crio:      { robe: '#4dabf7', trim: '#f1f8ff', skin: '#e7f5ff', hair: ['#e3f6ff', 'short'], hat: ['wizard', '#a5d8ff', '#ffffff', 'snow'], staff: 'ice', cape: null, eyes: '#1c7ed6', x: ['furCollar'] },
    eletro:    { robe: '#f5b700', trim: '#3b2a1a', skin: '#ffd1a8', hair: ['#ffe066', 'spiky'], hat: ['none'], staff: 'bolt', cape: '#e8590c', eyes: '#f08c00', x: ['goggles'] },
    invoc:     { robe: '#6741d9', trim: '#d0bfff', skin: '#ffd8b0', hair: ['#000000', 'none'], hat: ['hood', '#5235b5', '#d0bfff'], staff: 'rune', cape: null, eyes: '#e5dbff', shadowFace: true, x: ['book'] },
    geo:       { robe: '#8d6e63', trim: '#c9a227', skin: '#e8b98f', hair: ['#5c4033', 'short'], hat: ['none'], staff: 'stone', cape: null, eyes: '#8d6e63', x: ['rockPads', 'shortBeard'] },
    ilu:       { robe: '#74c0fc', trim: '#ffffff', skin: '#ffe0c2', hair: ['#364fc7', 'short'], hat: ['top', '#1c3d6e', '#74c0fc', 'star'], staff: 'wand', cape: '#1c7ed6', eyes: '#364fc7', x: ['halfMask'] },
    crono:     { robe: '#12b886', trim: '#ffd43b', skin: '#ffd8b0', hair: ['#c0c0c0', 'short'], hat: ['wizard', '#0ca678', '#ffd43b', 'clock'], staff: 'hourglass', cape: null, eyes: '#087f5b', x: ['monocle'] },
    alqui:     { robe: '#f76707', trim: '#5f3dc4', skin: '#ffd8b0', hair: ['#a0522d', 'long'], hat: ['witch', '#5f3dc4', '#ffa94d', 'goggles'], staff: 'flask', cape: null, eyes: '#5f3dc4', x: ['potions'] },
    sombra:    { robe: '#3b2f63', trim: '#9775fa', skin: '#b8b8d0', hair: ['#000000', 'none'], hat: ['hood', '#2a2148', '#4c3d80'], staff: 'shadow', cape: '#1a1330', eyes: '#c0a8ff', shadowFace: true, x: ['maskScarf', 'wisps'] },
    lumi:      { robe: '#fff3bf', trim: '#fab005', skin: '#ffe8cc', hair: ['#ffd43b', 'long'], hat: ['halo', '#ffe066'], staff: 'sun', cape: '#ffffff', eyes: '#f08c00', x: [] },
    xama:      { robe: '#d9480f', trim: '#66a80f', skin: '#d9a070', hair: ['#2b1d12', 'long'], hat: ['feathers', '#66a80f', '#ffd43b'], staff: 'totem', cape: null, eyes: '#5c3d1e', x: ['facePaint', 'beads'] },
    magmaista: { robe: '#7c2d12', trim: '#ff6b35', skin: '#e8a888', hair: ['#000000', 'none'], hat: ['hood', '#5a1f0c', '#ff6b35'], staff: 'magma', cape: null, eyes: '#ffb347', shadowFace: true, x: ['lava'] },
    aero:      { robe: '#99e9f2', trim: '#0c8599', skin: '#ffe8d0', hair: ['#e9fbff', 'short'], hat: ['beret', '#3bc9db', '#ffffff'], staff: 'swirl', cape: null, eyes: '#0b7285', x: ['scarfWind'] },
    sangue:    { robe: '#7a0e1c', trim: '#d6336c', skin: '#e8c0c0', hair: ['#000000', 'none'], hat: ['hood', '#5c0a15', '#d6336c'], staff: 'blood', cape: '#3a050c', eyes: '#ff2e4d', shadowFace: true, x: [] },
    demo:      { robe: '#5c0a0a', trim: '#ff6b6b', skin: '#ff8f8f', hair: ['#1a0505', 'spiky'], hat: ['horns', '#2b1b1b'], staff: 'trident', cape: '#1a0505', eyes: '#ffd43b', x: ['tail'] },
  };
  const designOf = sk => D[sk && sk.id] || Object.assign({}, D.hero, { robe: (sk && sk.body) || D.hero.robe });

  // ---------- primitivas ----------
  function P(g, pts, fill, stroke, lw) {
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i];
      if (p.length === 4) g.quadraticCurveTo(p[0], p[1], p[2], p[3]); else g.lineTo(p[0], p[1]);
    }
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.5; g.lineJoin = 'round'; g.stroke(); }
  }
  function C(g, x, y, r, fill, stroke, lw) {
    g.beginPath(); g.arc(x, y, r, 0, TAU);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.5; g.stroke(); }
  }
  function E(g, x, y, rx, ry, rot, fill, stroke, lw) {
    g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, TAU);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.5; g.stroke(); }
  }
  function L(g, x1, y1, x2, y2, col, lw, cap) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = cap || 'round'; g.stroke(); }
  function star(g, x, y, r, col, n) {
    n = n || 5; g.beginPath();
    for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = OL; g.lineWidth = .8; g.stroke();
  }
  function glow(g, x, y, r, col) {
    const o = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter';
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalCompositeOperation = o;
  }
  function rgba(h, a) { const c = hx(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; }

  // ---------- pose: tudo o que muda com a animação ----------
  function rig(pose, anim, o) {
    const t = o.t || 0, R = { bob: 0, fl: [-4, 0], fr: [4, 0], arm: .15, hand: null, staffA: 0, flare: 0, tilt: 0, blink: (t % 210) > 203, mouth: 'smile', capeA: 0 };
    if (o.hurt) {
      Object.assign(R, { fl: [-5, -1], fr: [5, -2], arm: -2.2, staffA: -.6, mouth: 'ouch', tilt: -.12, blink: false, flare: 2, hurt: true });
      return R;
    }
    if (pose === 'climb') {
      const s = Math.sin(anim * 2);
      Object.assign(R, { climb: true, s, fl: [-4, -Math.max(0, s) * 4], fr: [4, -Math.max(0, -s) * 4] });
      return R;
    }
    if (pose === 'air') {
      const vy = o.vy || 0;
      if (vy < -1.5) Object.assign(R, { fl: [-5, -4], fr: [3, -2], arm: -2.4, flare: 3, staffA: .25, capeA: .5 });
      else if (vy > 1.5) Object.assign(R, { fl: [-4, 1], fr: [5, 0], arm: -1.2, flare: -2.5, staffA: .1, capeA: -.6 });
      else Object.assign(R, { fl: [-5, -2], fr: [4, -1], arm: -1.8, flare: 1, staffA: .18, capeA: .1 });
      R.mouth = vy < -1.5 ? 'open' : 'smile';
    } else if (o.walking) {
      const s = Math.sin(anim), c = Math.cos(anim);
      R.fl = [-1 + s * 5.5, -Math.max(0, c) * 2.6];
      R.fr = [1 - s * 5.5, -Math.max(0, -c) * 2.6];
      R.bob = -Math.abs(Math.cos(anim)) * 1.3 + .6;
      R.arm = .15 - s * .75;                       // a mão livre acompanha a perna oposta, sempre contínua
      R.staffA = s * .05; R.capeA = .25 + Math.abs(s) * .15; R.flare = Math.abs(s) * .8;
    } else {
      R.arm = .18 + Math.sin(t * .05) * .06; R.bob = Math.sin(t * .08) * .5;
    }
    if (pose === 'shoot') {
      const c01 = o.c01 === undefined ? .5 : o.c01;   // 1 → 0 durante o lançamento
      R.cast = c01; R.staffA = c01 > .6 ? -.25 : .55 * Math.min(1, (1 - c01) * 3) ; R.hand = [12.5, -27 + c01 * 6]; R.arm = .9; R.mouth = 'open';
    }
    return R;
  }

  // ---------- partes ----------
  function cape(g, d, R, t) {
    if (!d.cape) return;
    const fl = Math.sin(t * .12) * 1.5, a = R.capeA || 0, tipX = -13 - a * 8 + fl, tipY = -3 - a * 10;
    P(g, [[-3, -22], [3, -22], [-4, -12, -8 + fl * .4, -2 - a * 4], [tipX, tipY], [tipX + 3, tipY - 3], [-10, -12, -6, -22]], d.cape, OL, 1.4);
    P(g, [[-5, -21], [-8, -13, tipX + 4, tipY - 2], [-9, -14, -4, -21]], shade(d.cape, .18));
  }
  function boot(g, x, y, col) {
    P(g, [[x - 3.4, y - 7], [x + 2.2, y - 7], [x + 2.6, y - 3.4], [x + 5, y - 2], [x + 5, y], [x - 3.6, y], [x - 3.8, y - 2]], col, OL, 1.3);
    L(g, x - 2.6, y - 2.2, x + 3.6, y - 2.2, 'rgba(255,255,255,.25)', 1);
  }
  function robe(g, d, R, t, walking) {
    const f = R.flare, w0 = 7.6, hem = -6.2, wob = k => Math.sin(t * .15 + k) * .5 + (walking ? Math.sin(t * .3 + k) * .5 : 0);
    const L1 = -12 - f, R1 = 12 + f;
    const pts = [[-w0, -23], [w0, -23], [9 + f * .5, -14, R1, hem], [R1 * .5, hem + 1.2 + wob(1)], [0, hem + wob(2)], [L1 * .5, hem + 1.2 + wob(3)], [L1, hem], [-9 - f * .5, -14, -w0, -23]];
    const gr = g.createLinearGradient(-10, 0, 11, 0); gr.addColorStop(0, shade(d.robe, -.28)); gr.addColorStop(.55, d.robe); gr.addColorStop(1, shade(d.robe, .16));
    P(g, pts, gr, OL, 1.6);
    // barra e faixa de acabamento
    g.save(); g.beginPath(); P(g, pts); g.clip();
    g.fillStyle = d.trim; g.fillRect(-16, hem - 2.6 + wob(2) * .3, 32, 2.6);
    g.fillStyle = shade(d.robe, -.35); g.fillRect(-16, -14.6, 32, 2.6);          // cinto
    g.fillStyle = d.trim; g.fillRect(2.2, -14.9, 3, 3.2);                         // fivela
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(4.5, -22, 2.2, 15);
    g.fillStyle = shade(d.trim, -.1); g.fillRect(-.6, -23, 1.8, 8);               // gola
    g.restore();
  }
  function arm(g, d, sx, sy, ang, len, sleeve) {
    const hx2 = sx + Math.sin(ang) * len, hy2 = sy + Math.cos(ang) * len;
    L(g, sx, sy, hx2, hy2, OL, 6.4); L(g, sx, sy, hx2, hy2, sleeve, 4.4);
    C(g, hx2, hy2, 2.5, d.skin, OL, 1.2);
    return [hx2, hy2];
  }
  function staffHead(g, d, x, y, orb, t, cast) {
    const pr = 3.3 + (cast ? 1.4 * cast : 0) + Math.sin(t * .2) * .3;
    const orbBall = (yy, r) => {
      glow(g, x, yy, r * 3.2, rgba(orb.startsWith('#') ? orb : '#c9a6ff', cast ? .7 : .4));
      C(g, x, yy, r, orb, OL, 1.1); C(g, x - r * .35, yy - r * .35, r * .35, 'rgba(255,255,255,.85)');
    };
    switch (d.staff) {
      case 'flame': {
        const f = Math.sin(t * .4);
        P(g, [[x - 3, y + 1], [x - 4.5, y - 4, x - 1 + f, y - 9], [x + 1, y - 5], [x + 2.5 - f, y - 10], [x + 4.5, y - 3, x + 3, y + 1]], '#ff922b', OL, 1);
        P(g, [[x - 1.5, y], [x, y - 5 + f], [x + 1.6, y]], '#ffe066'); orbBall(y + 1, 2.2); break;
      }
      case 'moon': P(g, [[x + 1, y - 9], [x - 7, y - 4, x + 1, y + 1], [x - 3, y - 4, x + 1, y - 9]], '#ffe066', OL, 1); orbBall(y - 4, 2.3); break;
      case 'leaf':
        E(g, x - 3, y - 3, 2.2, 4.6, -.6, '#69db7c', OL, 1); E(g, x + 3, y - 3, 2.2, 4.6, .6, '#40c057', OL, 1); orbBall(y - 5, pr * .8); break;
      case 'skull':
        C(g, x, y - 4, 4.4, '#f1f3f5', OL, 1.1); g.fillStyle = OL; C(g, x - 1.6, y - 4.4, 1.1, '#1d1428'); C(g, x + 1.6, y - 4.4, 1.1, '#1d1428');
        g.fillRect(x - 1.8, y - 1.2, 3.6, 1.4); glow(g, x, y - 4, 9, rgba(orb, .45)); break;
      case 'crystal':
        P(g, [[x, y - 12], [x + 3.6, y - 5], [x, y + 1], [x - 3.6, y - 5]], orb, OL, 1.1);
        P(g, [[x, y - 11], [x + 1.4, y - 5], [x, y - 1]], 'rgba(255,255,255,.6)'); glow(g, x, y - 5, 12, rgba(orb, .45));
        L(g, x - 5, y + 1, x + 5, y + 1, '#fab005', 2.2); break;
      case 'ice':
        for (const a of [-.5, 0, .5]) P(g, [[x + Math.sin(a) * 10, y - Math.cos(a) * 10 - 2], [x + Math.sin(a) * 3 + 1.4, y - 2], [x + Math.sin(a) * 3 - 1.4, y - 2]], '#d0ebff', OL, .9);
        orbBall(y - 3, 2.3); break;
      case 'bolt':
        P(g, [[x - 1, y - 12], [x + 4, y - 6], [x + 1, y - 5.5], [x + 3, y], [x - 3, y - 6.5], [x, y - 7]], '#ffe066', OL, 1); glow(g, x, y - 6, 11, rgba(orb, .5)); break;
      case 'rune': {
        const r = Math.sin(t * .1) * .4;
        C(g, x, y - 5, 5, null, '#d0bfff', 1.2); for (let i = 0; i < 4; i++) { const a = r + i * TAU / 4; C(g, x + Math.cos(a) * 5, y - 5 + Math.sin(a) * 5, 1, '#fff'); }
        orbBall(y - 5, 2.6); break;
      }
      case 'stone':
        P(g, [[x - 4, y - 2], [x - 3, y - 8], [x + 2, y - 10], [x + 4.5, y - 5], [x + 3, y]], '#868e96', OL, 1.1);
        P(g, [[x - 1, y - 7], [x + 2, y - 8.5], [x + 3, y - 5]], orb); break;
      case 'wand':
        star(g, x, y - 5, 5.2, '#ffe066'); glow(g, x, y - 5, 10, rgba(orb, .45)); break;
      case 'hourglass':
        P(g, [[x - 4, y - 11], [x + 4, y - 11], [x + .8, y - 5.5], [x + 4, y], [x - 4, y], [x - .8, y - 5.5]], '#e3fafc', OL, 1);
        P(g, [[x - 2.6, y - 1], [x + 2.6, y - 1], [x, y - 3.5 - Math.sin(t * .05)]], '#ffd43b');
        L(g, x - 5, y - 11, x + 5, y - 11, '#ffd43b', 1.8); L(g, x - 5, y, x + 5, y, '#ffd43b', 1.8); break;
      case 'flask':
        C(g, x, y - 4, 4.4, rgba(orb, .85), OL, 1.1); g.fillStyle = '#e9ecef'; g.fillRect(x - 1.4, y - 11, 2.8, 4); g.strokeStyle = OL; g.lineWidth = .9; g.strokeRect(x - 1.4, y - 11, 2.8, 4);
        C(g, x - 1.2, y - 5.6, 1.1, 'rgba(255,255,255,.8)'); C(g, x + 1 + Math.sin(t * .2), y - 7 - (t % 30) / 6, .9, 'rgba(255,255,255,.7)'); break;
      case 'shadow':
        for (let i = 0; i < 3; i++) { const a = t * .08 + i * TAU / 3; C(g, x + Math.cos(a) * 4, y - 5 + Math.sin(a) * 2.5, 1.6, 'rgba(160,130,255,.8)'); }
        orbBall(y - 5, 2.6); break;
      case 'sun':
        for (let i = 0; i < 8; i++) { const a = t * .03 + i * TAU / 8; L(g, x + Math.cos(a) * 4, y - 5 + Math.sin(a) * 4, x + Math.cos(a) * 7, y - 5 + Math.sin(a) * 7, '#fab005', 1.4); }
        orbBall(y - 5, 3.4); break;
      case 'totem':
        g.fillStyle = '#8d5a2b'; g.fillRect(x - 3, y - 9, 6, 9); g.strokeStyle = OL; g.lineWidth = 1; g.strokeRect(x - 3, y - 9, 6, 9);
        C(g, x - 1.2, y - 6, .9, '#fff'); C(g, x + 1.2, y - 6, .9, '#fff'); g.fillStyle = OL; g.fillRect(x - 1.5, y - 3, 3, 1);
        E(g, x - 4.5, y - 2, 1.4, 4, .5, '#e03131', OL, .7); E(g, x + 4.5, y - 2, 1.4, 4, -.5, '#1c7ed6', OL, .7); break;
      case 'magma':
        P(g, [[x - 4.5, y], [x - 4, y - 7], [x, y - 10], [x + 4.5, y - 6], [x + 4, y]], '#3d2a25', OL, 1.1);
        L(g, x - 2, y - 7, x + 1, y - 3, '#ff922b', 1.2); L(g, x + 2, y - 7, x, y - 3, '#ffd43b', 1); glow(g, x, y - 5, 10, 'rgba(255,120,40,.45)'); break;
      case 'swirl':
        g.beginPath(); for (let i = 0; i < 26; i++) { const a = i * .5 + t * .1, r = i * .22; g.lineTo(x + Math.cos(a) * r, y - 5 + Math.sin(a) * r); }
        g.strokeStyle = '#e3fafc'; g.lineWidth = 1.4; g.stroke(); orbBall(y - 5, 2.2); break;
      case 'blood':
        P(g, [[x, y - 12], [x + 3.4, y - 5], [x, y], [x - 3.4, y - 5]], '#c2255c', OL, 1); glow(g, x, y - 5, 10, 'rgba(255,40,80,.45)'); break;
      case 'trident':
        L(g, x - 4.5, y - 1, x + 4.5, y - 1, OL, 2.6); L(g, x - 4.5, y - 1, x + 4.5, y - 1, '#ffd43b', 1.4);
        for (const dx of [-4.5, 0, 4.5]) { L(g, x + dx, y - 1, x + dx, y - (dx ? 8 : 11), OL, 2.4); L(g, x + dx, y - 1, x + dx, y - (dx ? 8 : 11), '#ffd43b', 1.2); }
        glow(g, x, y - 6, 9, rgba(orb, .4)); break;
      default:                                          // orb
        g.beginPath(); g.arc(x, y - 5, 5, .2 * Math.PI, .8 * Math.PI, true); g.strokeStyle = OL; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#c08a3e'; g.lineWidth = 1.4; g.stroke();
        orbBall(y - 5, pr);
    }
  }
  function staff(g, d, hx2, hy2, ang, orb, t, cast) {
    g.save(); g.translate(hx2, hy2); g.rotate(ang);
    const wood = d.staff === 'trident' || d.staff === 'crystal' ? '#a9792b' : '#7a4a22';
    L(g, 0, 15, 0, -15, OL, 3.6); L(g, 0, 15, 0, -15, wood, 2); L(g, -.5, 13, -.5, -13, 'rgba(255,255,255,.25)', .7);
    staffHead(g, d, 0, -15, orb, t, cast);
    g.restore();
  }
  function hairBack(g, d) {
    const [c, st] = d.hair; if (st !== 'long') return;
    P(g, [[-9, -36], [-12, -24, -9, -16], [-4, -17], [-2, -24], [2, -30]], c, OL, 1.4);
  }
  function head(g, d, R, t) {
    const gr = g.createRadialGradient(3, -34, 2, 1, -31, 12); gr.addColorStop(0, shade(d.skin, .12)); gr.addColorStop(1, shade(d.skin, -.1));
    C(g, 1, -31, 10.2, gr, OL, 1.6);
    C(g, -7.6, -31, 2.4, shade(d.skin, -.06), OL, 1.1);       // orelha
  }
  function drawFace(g, d, R, t) {
    if (d.shadowFace) return;
    const ey = -30.5;
    if (R.hurt) {
      for (const ex of [1.2, 6.6]) { L(g, ex - 1.6, ey - 1.6, ex + 1.6, ey + 1.6, OL, 1.3); L(g, ex - 1.6, ey + 1.6, ex + 1.6, ey - 1.6, OL, 1.3); }
    } else if (R.blink) {
      for (const ex of [1.2, 6.6]) { g.beginPath(); g.arc(ex, ey, 1.9, .1 * Math.PI, .9 * Math.PI); g.strokeStyle = OL; g.lineWidth = 1.2; g.stroke(); }
    } else {
      for (const ex of [1.2, 6.6]) {
        E(g, ex, ey, 2.1, 2.8, 0, '#fff', OL, .9);
        E(g, ex + .5, ey + .4, 1.5, 2.1, 0, d.eyes); C(g, ex + .6, ey + .6, .85, OL); C(g, ex - .1, ey - .7, .65, '#fff');
      }
    }
    C(g, -1.5, -25.6, 1.7, 'rgba(255,120,120,.35)'); C(g, 8.8, -25.8, 1.4, 'rgba(255,120,120,.35)');
    g.strokeStyle = OL; g.lineWidth = 1.1; g.beginPath();
    if (R.mouth === 'open' || R.mouth === 'ouch') { E(g, 4.6, -24.8, 1.5, R.mouth === 'ouch' ? 1.8 : 1.2, 0, '#8c2f39', OL, .9); }
    else { g.arc(4.4, -26, 1.8, .2 * Math.PI, .8 * Math.PI); g.stroke(); }
  }
  function hairFront(g, d, t) {
    const [c, st] = d.hair; if (st === 'none') return;
    if (st === 'spiky') {
      P(g, [[-9, -31], [-12, -38], [-7, -37], [-8, -44], [-2, -40], [0, -46], [3, -40], [8, -44], [7, -37], [12, -36], [10, -31], [4, -35], [-1, -33]], c, OL, 1.3);
      return;
    }
    if (st === 'flame') {
      const f = k => Math.sin(t * .35 + k) * 1.6;
      P(g, [[-9, -30], [-12 + f(1), -40], [-6, -38], [-6 + f(2), -48], [-1, -40], [2 + f(3), -50], [5, -40], [10 + f(4), -45], [9, -36], [12, -33], [10, -30], [3, -35], [-2, -33]], c, OL, 1.3);
      P(g, [[-4, -38], [-3 + f(2), -44], [0, -39], [3 + f(3), -45], [5, -39]], '#ffe066');
      return;
    }
    // curto / longo: franja
    P(g, [[-9.4, -30], [-10, -38, -3, -41.6], [5, -42, 10, -37], [11, -33], [7, -35.5], [6, -32.5], [3, -35.5], [1, -33], [-2, -35.5], [-5, -32]], c, OL, 1.3);
  }
  function emblem(g, kind, x, y, t) {
    if (kind === 'star') star(g, x, y, 3.4, '#ffe066');
    else if (kind === 'stars') { star(g, x, y, 2.8, '#ffe066'); star(g, x - 3, y + 6, 1.8, '#ffe066'); }
    else if (kind === 'snow') for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; L(g, x - Math.cos(a) * 3, y - Math.sin(a) * 3, x + Math.cos(a) * 3, y + Math.sin(a) * 3, '#fff', 1.1); }
    else if (kind === 'clock') { C(g, x, y, 3.2, '#fff9db', OL, .9); L(g, x, y, x, y - 2.2, OL, .8); L(g, x, y, x + 1.6 * Math.cos(t * .05), y + 1.6 * Math.sin(t * .05), OL, .8); }
    else if (kind === 'buckle') { g.fillStyle = '#ffd43b'; g.fillRect(x - 2.2, y - 2, 4.4, 3.6); g.strokeStyle = OL; g.lineWidth = .8; g.strokeRect(x - 2.2, y - 2, 4.4, 3.6); }
    else if (kind === 'goggles') { C(g, x - 2.4, y, 2.2, '#99e9f2', OL, .9); C(g, x + 2.4, y, 2.2, '#99e9f2', OL, .9); }
  }
  function hat(g, d, R, t, lean) {
    const [k, c, band, em] = d.hat, sw = Math.sin(t * .07) * 1.2 - (lean || 0) * 18;
    switch (k) {
      case 'wizard': case 'tall': {
        const tall = k === 'tall' ? 8 : 0, tx = -9 + sw - tall * .3, ty = -60 - tall;
        P(g, [[-8.5, -39], [-7, -48, tx, ty], [-1, -50, 9, -39]], c, OL, 1.6);
        P(g, [[-6, -41], [-5, -48, tx + 1, ty + 2], [-4, -47, -3, -41]], 'rgba(255,255,255,.15)');
        E(g, 0, -38.5, 14, 3.4, 0, shade(c, -.12), OL, 1.5);
        P(g, [[-8.2, -41.5], [8.6, -41.5], [9, -39.5], [-8.6, -39.5]], band, OL, 1);
        emblem(g, em, 2, -46 - tall * .5, t); break;
      }
      case 'witch': {
        const tx = -10 + sw;
        E(g, 0, -38.8, 17, 3.6, -.05, shade(c, .08), OL, 1.5);
        P(g, [[-7, -40], [-6, -49, -2, -52], [tx + 2, -55, tx, -59], [2, -55, 2, -52], [6, -48, 8, -40]], c, OL, 1.6);
        P(g, [[-7.4, -43], [7.6, -43], [8, -40.2], [-7.8, -40.2]], band, OL, 1);
        emblem(g, em, 1, -41.6, t); break;
      }
      case 'hood': break;                                     // desenhado em hoodFront
      case 'leaves':
        for (let i = 0; i < 6; i++) { const a = -Math.PI * .95 + i * Math.PI * .19, x = 1 + Math.cos(a) * 10, y = -32 + Math.sin(a) * 10;
          E(g, x, y, 2.4, 4.6, a + Math.PI / 2 + Math.sin(t * .08 + i) * .1, i % 2 ? c : shade(c, -.2), OL, 1); }
        C(g, 1, -43, 1.8, '#ff6b6b', OL, .8); break;
      case 'halo':
        g.save(); g.globalAlpha = .9; E(g, 1, -46 + Math.sin(t * .08) * 1, 8, 2.4, 0, null, '#fff3bf', 3.4); E(g, 1, -46 + Math.sin(t * .08) * 1, 8, 2.4, 0, null, c, 1.8); g.restore();
        glow(g, 1, -46, 12, 'rgba(255,230,120,.35)'); break;
      case 'feathers':
        P(g, [[-9, -37], [10, -37], [10, -34], [-9, -34]], c, OL, 1.1);
        for (let i = 0; i < 4; i++) { const x = -6 + i * 4, a = -.35 + i * .22 + Math.sin(t * .1 + i) * .05;
          g.save(); g.translate(x, -37); g.rotate(a); E(g, 0, -6, 2, 6.4, 0, i % 2 ? band : '#e03131', OL, .9); L(g, 0, -1, 0, -11, 'rgba(0,0,0,.35)', .6); g.restore(); }
        break;
      case 'beret':
        E(g, 0, -40, 11, 4.4, -.15, c, OL, 1.4); C(g, 1, -44.2, 1.4, shade(c, -.2), OL, .8);
        g.save(); g.translate(-7, -42); g.rotate(-.9 + Math.sin(t * .12) * .12); E(g, -1, -6, 1.8, 7, 0, band, OL, .9); L(g, -1, 0, -1, -12, 'rgba(0,0,0,.3)', .6); g.restore(); break;
      case 'top':
        E(g, 1, -39.5, 12.5, 3, 0, shade(c, .1), OL, 1.4);
        P(g, [[-6, -40], [-6.5, -54], [8.5, -54], [8, -40]], c, OL, 1.5);
        P(g, [[-6.2, -44], [8.2, -44], [8.1, -41.5], [-6.1, -41.5]], band, OL, .9);
        star(g, 3.5, -49, 2.6, '#ffe066'); break;
      case 'horns':
        P(g, [[-5, -38], [-12, -42, -12, -50], [-8, -45, -2, -41]], '#e9ecef', OL, 1.2);
        P(g, [[5, -39], [11, -44, 12, -52], [9, -45, 9, -38]], '#e9ecef', OL, 1.2); break;
    }
  }
  function hoodBack(g, d) { if (d.hat[0] === 'hood') { P(g, [[-12, -26], [-14, -40, -4, -44.5], [2, -45, 5, -50], [7, -44, 12, -37], [12, -24]], d.hat[1], OL, 1.6); } }
  function hoodFront(g, d, R, t) {
    if (d.hat[0] !== 'hood') return;
    const c = d.hat[1];
    g.save();
    g.beginPath(); g.moveTo(-12.4, -23); g.quadraticCurveTo(-14.5, -40, -4, -44.5); g.quadraticCurveTo(2, -45, 5, -50); g.quadraticCurveTo(7, -44, 12.6, -37); g.lineTo(13, -22); g.closePath();
    g.ellipse(4.2, -29.5, 7.2, 8.6, 0, 0, TAU);
    g.fillStyle = c; g.fill('evenodd'); g.strokeStyle = OL; g.lineWidth = 1.6; g.stroke();
    g.restore();
    E(g, 4.2, -29.5, 7.2, 8.6, 0, null, d.hat[2], 1.1);
    if (d.shadowFace) {
      E(g, 4.2, -29.5, 6.4, 7.8, 0, 'rgba(12,8,20,.92)');
      const blink = (t % 240) > 234;
      if (!blink) for (const ex of [1.6, 6.8]) { glow(g, ex, -30, 4.5, rgba(d.eyes, .75)); E(g, ex, -30, 1.4, R.hurt ? .5 : 1.1, 0, d.eyes); }
    }
  }
  function extras(g, d, R, t, stage) {
    for (const x of d.x) {
      if (stage === 'body') {
        if (x === 'bones') { C(g, 2, -19, 2.1, '#f1f3f5', OL, .9); g.fillStyle = OL; g.fillRect(1.1, -19.6, .8, .8); g.fillRect(2.4, -19.6, .8, .8); }
        else if (x === 'furCollar') { for (let i = 0; i < 6; i++) C(g, -6 + i * 2.6, -22.4 + (i % 2) * .6, 2, '#f8f9fa', OL, .8); }
        else if (x === 'rockPads') { P(g, [[-9, -24], [-4, -26], [-2, -21], [-8, -19]], '#868e96', OL, 1.1); P(g, [[4, -26], [10, -24], [10, -19], [3, -21]], '#adb5bd', OL, 1.1); }
        else if (x === 'potions') { for (let i = 0; i < 3; i++) { const px = -6 + i * 4.4; C(g, px, -11.2, 1.8, ['#ff6b6b', '#69db7c', '#4dabf7'][i], OL, .8); } }
        else if (x === 'beads') { for (let i = 0; i < 5; i++) C(g, -3 + i * 2.2, -21 + Math.abs(i - 2) * .8, 1.1, i % 2 ? '#ffd43b' : '#e03131', OL, .5); }
        else if (x === 'lava') { L(g, -5, -20, -2, -12, '#ff922b', 1.1); L(g, 3, -18, 6, -9, '#ffd43b', .9); glow(g, 0, -14, 9, 'rgba(255,110,40,.25)'); }
        else if (x === 'scarfWind' || x === 'scarfFire') {
          const col = x === 'scarfWind' ? '#e64980' : '#ffd43b', f = Math.sin(t * .2);
          P(g, [[-6, -24], [7, -24], [7, -21], [-6, -21]], col, OL, 1);
          P(g, [[-5, -23], [-12, -22 + f * 2, -18, -19 + f * 3], [-17, -17 + f * 3], [-11, -19 + f, -5, -21]], col, OL, 1);
        }
      } else if (stage === 'face') {
        if (x === 'longBeard') { P(g, [[-2, -26.5], [3, -24.6, 9.6, -26.5], [9, -18, 4, -12 + Math.sin(t * .07)], [0, -18, -2, -26.5]], '#f8f9fa', OL, 1.2); L(g, 3, -24, 6, -24, OL, .9); }
        else if (x === 'shortBeard') P(g, [[-2.5, -27], [3, -24.6, 10, -27], [9, -21, 4, -19.6], [-1, -21, -2.5, -27]], d.hair[0], OL, 1.1);
        else if (x === 'goggles') { L(g, -9, -35.5, 10, -35.5, OL, 2.2); C(g, 1.5, -36, 2.6, '#99e9f2', OL, 1); C(g, 7, -36, 2.6, '#99e9f2', OL, 1); }
        else if (x === 'monocle') { C(g, 6.6, -30.5, 3.1, 'rgba(200,240,255,.25)', '#ffd43b', 1.1); L(g, 8.6, -28, 9, -20, '#ffd43b', .6); }
        else if (x === 'halfMask') P(g, [[3.6, -36], [11, -35.5], [11.2, -28], [3.6, -27]], 'rgba(255,255,255,.95)', OL, 1);
        else if (x === 'facePaint') { L(g, -.5, -27.5, 2.2, -27.5, '#e03131', 1); L(g, 7.2, -27.5, 9.6, -27.5, '#e03131', 1); }
        else if (x === 'wart') C(g, 8.6, -28.4, .9, '#69db7c', OL, .5);
        else if (x === 'maskScarf') P(g, [[-1, -27], [11.4, -27], [11, -21.5], [-1.5, -22]], '#1a1330', OL, 1);
      } else if (stage === 'back') {
        if (x === 'book') { const b = Math.sin(t * .09) * 1.6; g.save(); g.translate(-15, -34 + b); g.rotate(-.2);
          P(g, [[-5, -3.5], [0, -2.5], [5, -3.5], [5, 3.5], [0, 4.5], [-5, 3.5]], '#e5dbff', OL, 1); L(g, 0, -2.5, 0, 4.5, OL, .8); glow(g, 0, 0, 10, 'rgba(180,140,255,.35)'); g.restore(); }
        else if (x === 'tail') { const f = Math.sin(t * .12) * 2; g.beginPath(); g.moveTo(-6, -8); g.quadraticCurveTo(-15, -6 + f, -16, -14 + f); g.strokeStyle = OL; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#c92a2a'; g.lineWidth = 1.3; g.stroke();
          P(g, [[-16, -14 + f], [-19, -17 + f], [-14, -18 + f]], '#c92a2a', OL, .8); }
        else if (x === 'wisps') for (let i = 0; i < 3; i++) { const a = t * .04 + i * 2.1; C(g, Math.cos(a) * 14, -22 + Math.sin(a * 1.3) * 10, 1.6, 'rgba(160,130,255,.6)'); }
      }
    }
  }

  // ---------- costas (escada) ----------
  function back(g, d, R, sk, t) {
    const s = R.s;
    if (d.cape) P(g, [[-7, -23], [7, -23], [11, -6], [-11, -6]], d.cape, OL, 1.4);
    // braços para cima, alternando nos degraus
    const la = [-6, -23], ra = [6, -23], lh = [-8, -39 + s * 4], rh = [8, -39 - s * 4];
    for (const [a, h] of [[la, lh], [ra, rh]]) { L(g, a[0], a[1], h[0], h[1], OL, 6.4); L(g, a[0], a[1], h[0], h[1], d.robe, 4.4); C(g, h[0], h[1], 2.5, d.skin, OL, 1.2); }
    boot(g, R.fl[0], R.fl[1], '#3b2a1a'); boot(g, R.fr[0], R.fr[1], '#3b2a1a');
    const gr = g.createLinearGradient(-10, 0, 11, 0); gr.addColorStop(0, shade(d.robe, -.3)); gr.addColorStop(1, shade(d.robe, .05));
    P(g, [[-7, -23], [7, -23], [10.5, -4.2], [-10.5, -4.2]], gr, OL, 1.6);
    g.fillStyle = d.trim; g.fillRect(-10, -7, 20, 2.4);
    // cajado preso nas costas
    g.save(); g.rotate(.55); L(g, -2, -2, -2, -40, OL, 3.4); L(g, -2, -2, -2, -40, '#7a4a22', 1.8); g.restore();
    // cabeça de costas
    if (d.hat[0] === 'hood') { C(g, 0, -31, 11.5, d.hat[1], OL, 1.6); P(g, [[-5, -41], [0, -50], [5, -41]], d.hat[1], OL, 1.4); return; }
    C(g, 0, -31, 10.2, d.hair[1] === 'none' ? d.skin : d.hair[0], OL, 1.6);
    if (d.hair[1] === 'long') P(g, [[-9, -31], [-9, -18], [9, -18], [9, -31]], d.hair[0], OL, 1.3);
    const fake = Object.assign({}, d, { hat: d.hat.slice() });
    g.save(); g.translate(1, 0); hat(g, fake, R, t, 0); g.restore();
  }

  // ---------- mago completo ----------
  // g: contexto · sc: escala (1 = clássico, .5 = pixel) · (x, feetY) em unidades do contexto
  // ---------- sprites gerados (SpriteCook): mages.png, um mago por retângulo [x, y, w, h] ----------
  const SHEET = new Image(); let sheetOk = false;
  if (SPRITE_ART.mages) { SHEET.onload = () => { sheetOk = true; }; SHEET.src = 'mages.png'; }
  const SPR = {
    hero: [17, 5, 56, 66], fogo: [93, 5, 52, 66], bruxa: [163, 5, 58, 66], druida: [241, 9, 58, 63], necro: [385, 14, 54, 57],
    arqui: [17, 74, 54, 70], crio: [90, 82, 57, 62], eletro: [167, 81, 51, 63], invoc: [314, 86, 50, 58], geo: [384, 85, 54, 59],
    ilu: [20, 147, 50, 69], crono: [91, 148, 55, 68], alqui: [236, 147, 55, 69], sombra: [305, 156, 58, 60], lumi: [384, 149, 54, 67],
    xama: [15, 218, 60, 70], magmaista: [92, 227, 53, 61], aero: [152, 225, 68, 63], sangue: [310, 227, 52, 61], demo: [448, 223, 61, 65]
  };
  const K = .72;   // pixel da folha → unidade lógica (o mago fica com ~45 de altura)
  function mageSprite(g, sc, x, feetY, face, pose, anim, r, orb, o) {
    const t = o.t || 0, k = K * sc;
    let rot = 0, sx = o.sqx || 1, sy = o.sqy || 1, dy = 0, dx = 0;
    if (o.hurt) { rot = -.22; dy = -2; }
    else if (pose === 'climb') { rot = Math.sin(anim * 2) * .09; dx = Math.sin(anim * 2) * 1.5; dy = -Math.abs(Math.cos(anim * 2)) * 1.5; }
    else if (pose === 'air') { const vy = o.vy || 0; sy *= vy < -1.5 ? 1.08 : vy > 1.5 ? .95 : 1; sx *= vy < -1.5 ? .94 : 1.03; rot = vy < -1.5 ? -.06 : .05; }
    else if (o.walking) { dy = -Math.abs(Math.sin(anim)) * 3; rot = Math.sin(anim) * .07; sy *= 1 + Math.abs(Math.cos(anim)) * .03; }
    else { sy *= 1 + Math.sin(t * .08) * .018; }
    if (pose === 'shoot') rot += .1;
    if (o.lean && !o.hurt) rot += o.lean * .6;
    g.save(); g.translate(x + dx * sc, feetY + dy * sc); g.rotate(rot * face);
    g.scale(face < 0 ? -sx : sx, sy);
    const sm = g.imageSmoothingEnabled; g.imageSmoothingEnabled = sc > .75 && sc < 1.3;
    g.drawImage(SHEET, r[0], r[1], r[2], r[3], -r[2] * k / 2, -r[3] * k, r[2] * k, r[3] * k);
    g.imageSmoothingEnabled = sm;
    if (pose === 'shoot') {   // brilho da magia na ponta do cajado (sempre à frente)
      const c = o.c01 === undefined ? .5 : o.c01, px = r[2] * k * .42, py = -r[3] * k * .78, rad = (4 + (1 - c) * 9) * sc;
      const gr = g.createRadialGradient(px, py, 0, px, py, rad * 1.6);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, orb); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = .55 + c * .45; g.fillStyle = gr; g.beginPath(); g.arc(px, py, rad * 1.6, 0, 7); g.fill(); g.globalAlpha = 1;
    }
    g.restore(); return true;
  }

  function mage(g, sc, x, feetY, face, pose, anim, sk, orb, o) {
    o = o || {};
    const spr = sheetOk && SPR[sk && sk.id];
    if (spr && !o.rig) return mageSprite(g, sc, x, feetY, face, pose, anim, spr, /^#[0-9a-f]{6}$/i.test(orb || '') ? orb : '#c9a6ff', o);
    const d = designOf(sk), t = o.t || 0, R = rig(pose, anim, o), cast = R.cast;
    orb = /^#[0-9a-f]{6}$/i.test(orb || '') ? orb : '#c9a6ff';
    g.save(); g.translate(x, feetY); g.scale(sc, sc);
    if (R.climb) { back(g, d, R, sk, t); g.restore(); return true; }
    if (o.lean && !o.hurt) g.rotate(o.lean * .6);
    if (R.tilt) g.rotate(R.tilt * face);
    g.scale(face < 0 ? -(o.sqx || 1) : (o.sqx || 1), o.sqy || 1);
    g.translate(0, R.bob);
    g.lineCap = 'round'; g.lineJoin = 'round';
    extras(g, d, R, t, 'back');
    cape(g, d, R, t);
    hoodBack(g, d);
    hairBack(g, d);
    boot(g, R.fl[0], R.fl[1], '#3b2a1a');
    boot(g, R.fr[0], R.fr[1], '#4a3422');
    robe(g, d, R, t, !!o.walking);
    extras(g, d, R, t, 'body');
    // braço livre: ângulo contínuo a partir do ombro, nunca pula de lugar
    arm(g, d, -5, -17.5, R.arm, 9, shade(d.robe, -.18));
    { const hd = R.hand || [12, -12 + Math.sin(t * .08) * .3]; staff(g, d, hd[0] + .5, hd[1], R.staffA, orb, t, cast); }   // cajado atrás da cabeça; a mão fica na frente
    // com barba, o braço do cajado fica atrás dela
    const beard = (d.x || []).some(v => /Beard/.test(v));
    const frontArm = () => { const hd = R.hand || [12, -12 + Math.sin(t * .08) * .3]; L(g, 6.5, -17.5, hd[0], hd[1], OL, 6.4); L(g, 6.5, -17.5, hd[0], hd[1], shade(d.robe, -.1), 4.4); C(g, hd[0], hd[1], 2.6, d.skin, OL, 1.2); };
    if (beard) frontArm();
    head(g, d, R, t);
    drawFace(g, d, R, t);
    extras(g, d, R, t, 'face');
    hairFront(g, d, t);
    hoodFront(g, d, R, t);
    hat(g, d, R, t, o.lean);
    // braço do cajado (na frente)
    const hand = R.hand || [12, -12 + Math.sin(t * .08) * .3];
    if (!beard) frontArm();
    if (cast) { g.globalAlpha = cast; g.save(); g.translate(hand[0], hand[1]); g.rotate(R.staffA); C(g, 0, -20, 6 + (1 - cast) * 12, null, orb, 1.8); g.restore(); g.globalAlpha = 1; }
    g.restore(); return true;
  }

  // ---------- moeda comum (gira em 3D) ----------
  function coin(g, x, y, size, ph) {
    const r = size / 2, c = Math.cos(ph), w = Math.max(.12, Math.abs(c)), edge = (1 - w) * r * .28;
    g.save(); g.translate(x, y);
    if (edge > .3) E(g, -Math.sign(c || 1) * edge * .6, 0, r * w + edge, r, 0, '#b07a12', '#6b4500', Math.max(.6, r * .1));
    const gr = g.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, '#fff3a8'); gr.addColorStop(.45, '#ffd43b'); gr.addColorStop(1, '#e09a12');
    E(g, 0, 0, r * w, r, 0, gr, '#7a5200', Math.max(.7, r * .12));
    if (w > .35) {
      E(g, 0, 0, r * w * .68, r * .68, 0, null, '#c98a10', Math.max(.6, r * .09));
      g.save(); g.scale(w, 1); star(g, 0, 0, r * .4, '#ffe680'); g.restore();
    }
    g.globalAlpha = .7; L(g, -r * w * .45, -r * .55, -r * w * .15, -r * .75, '#ffffff', Math.max(.6, r * .14)); g.globalAlpha = 1;
    g.restore();
  }

  // ---------- Barreira Arcana (bolha hexagonal) ----------
  function shield(g, x, y, r, t, hit) {
    g.save(); g.translate(x, y);
    const pulse = 1 + Math.sin(t * .12) * .03, R = r * pulse;
    const gr = g.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R);
    gr.addColorStop(0, 'rgba(160,210,255,.05)'); gr.addColorStop(.75, 'rgba(110,180,255,.16)'); gr.addColorStop(1, 'rgba(150,215,255,.5)');
    C(g, 0, 0, R, gr);
    g.save(); g.beginPath(); g.arc(0, 0, R - 1, 0, TAU); g.clip();
    const hs = R * .34, rot = t * .01;
    g.strokeStyle = 'rgba(190,230,255,.38)'; g.lineWidth = .9;
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      const cx = (i + (j % 2 ? .5 : 0)) * hs * 1.73, cy = j * hs * 1.5;
      const px = cx * Math.cos(rot) - cy * Math.sin(rot), py = cx * Math.sin(rot) + cy * Math.cos(rot);
      const fade = 1 - Math.hypot(px, py) / R; if (fade <= 0) continue;
      g.globalAlpha = .25 + fade * .5 * (.6 + .4 * Math.sin(t * .1 + i + j));
      g.beginPath(); for (let k = 0; k < 6; k++) { const a = rot + k * Math.PI / 3 + Math.PI / 6; g.lineTo(px + Math.cos(a) * hs * .95, py + Math.sin(a) * hs * .95); } g.closePath(); g.stroke();
    }
    g.restore(); g.globalAlpha = 1;
    C(g, 0, 0, R, null, 'rgba(200,235,255,.95)', 1.8);
    g.beginPath(); g.arc(0, 0, R - 3, -2.4, -1.4); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke();
    for (let i = 0; i < 4; i++) { const a = t * .045 + i * TAU / 4; glow(g, Math.cos(a) * R, Math.sin(a) * R, 6, 'rgba(170,220,255,.7)'); C(g, Math.cos(a) * R, Math.sin(a) * R, 1.3, '#fff'); }
    if (hit) { g.globalAlpha = hit; C(g, 0, 0, R * (1 + (1 - hit) * .5), null, '#ffffff', 3); g.globalAlpha = 1; }
    g.restore();
  }

  // ---------- Visitantes mágicos ----------
  // ---------- visitantes gerados (SpriteCook): visitors.png, 2 quadros de voo cada ----------
  const VSHEET = new Image(); let vOk = false;
  if (SPRITE_ART.visitors) { VSHEET.onload = () => { vOk = true; }; VSHEET.src = 'visitors.png'; }
  const VFR = {"fada":[[0,0,24,23],[26,0,26,21]],"cometa":[[0,25,39,27],[41,25,43,21]],"coruja":[[0,54,29,23],[31,54,30,19]],"bau":[[0,79,27,22],[29,79,37,14]],"sorte":[[0,103,24,19],[26,103,24,19]],"dragao":[[0,124,32,27],[34,124,32,27]]};
  const VGLOW = { fada: 'rgba(255,230,140,.45)', cometa: 'rgba(150,200,255,.5)', sorte: 'rgba(120,240,150,.4)' };
  function visitorSprite(g, k, x, y, t, d, flash) {
    const fr = VFR[k], f = fr[Math.sin(t * (k === 'coruja' ? .18 : .3)) > 0 ? 0 : 1], s = 1.39, bob = Math.sin(t * .08) * 1.5;
    g.save(); g.translate(x, y + bob); g.scale(d, 1);
    if (VGLOW[k]) glow(g, 0, 0, 26, VGLOW[k]);
    g.imageSmoothingEnabled = false;
    g.drawImage(VSHEET, f[0], f[1], f[2], f[3], -f[2] * s / 2, -f[3] * s / 2, f[2] * s, f[3] * s);
    if (flash) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .6; g.drawImage(VSHEET, f[0], f[1], f[2], f[3], -f[2] * s / 2, -f[3] * s / 2, f[2] * s, f[3] * s); }
    g.restore();
  }
  function visitor(g, k, x, y, t, d, flash) {
    if (vOk && VFR[k]) return visitorSprite(g, k, x, y, t, d, flash);
    g.save(); g.translate(x, y); g.scale(d, 1);
    const wf = Math.sin(t * .6);
    if (k === 'fada') {
      glow(g, 0, 0, 26, 'rgba(255,230,140,.5)');
      for (const s of [-1, 1]) { g.save(); g.rotate(s * (.5 + wf * .35)); E(g, -2, -9, 4.2, 9, s * .2, 'rgba(220,245,255,.75)', 'rgba(120,170,255,.9)', 1); E(g, -2, 5, 3, 6, -s * .2, 'rgba(220,245,255,.6)', 'rgba(120,170,255,.8)', .9); g.restore(); }
      P(g, [[-3.6, 0], [3.6, 0], [5, 8], [-5, 8]], '#ff8fc8', OL, 1.1);
      C(g, 0, -4.5, 4.6, '#ffe3cc', OL, 1.1);
      P(g, [[-4.8, -5], [-5, -10, 0, -10], [5, -10, 4.8, -5], [3, -7], [0, -8.4], [-3, -7]], '#ffd43b', OL, 1);
      C(g, 1.4, -4.4, .9, OL); C(g, 3.6, -4.4, .9, OL);
      L(g, 4.5, 2, 10, -4, '#c08a3e', 1.2); star(g, 10.5, -5, 2.6, '#fff3a0');
    } else if (k === 'cometa') {
      for (let i = 0; i < 6; i++) { g.globalAlpha = .5 - i * .07; C(g, -6 - i * 6, Math.sin(t * .3 + i) * 1.2, 7 - i, i % 2 ? '#a5d8ff' : '#e7f5ff'); }
      g.globalAlpha = 1; glow(g, 0, 0, 24, 'rgba(150,200,255,.7)');
      star(g, 0, 0, 9, '#e7f5ff', 5); C(g, 1.5, -.5, 1, OL); C(g, 4.5, -.5, 1, OL);
    } else if (k === 'coruja') {
      for (const s of [-1, 1]) E(g, -1, 1, 4.5, 10, s * (1.2 + wf * .35), '#8d6e63', OL, 1.1);
      E(g, 0, 2, 9, 10.5, 0, '#a1887f', OL, 1.4); E(g, 1, 6, 5.5, 6, 0, '#efebe9');
      for (let i = 0; i < 3; i++) L(g, -2 + i * 3, 5, -1 + i * 3, 7, '#bcaaa4', .8);
      P(g, [[-7, -6], [-9, -13], [-3, -8]], '#8d6e63', OL, 1); P(g, [[7, -6], [9, -13], [3, -8]], '#8d6e63', OL, 1);
      C(g, -2.5, -2, 3.8, '#fff8e1', OL, 1); C(g, 4.5, -2, 3.8, '#fff8e1', OL, 1);
      const bl = (t % 160) > 152; if (bl) { L(g, -5, -2, 0, -2, OL, 1); L(g, 2, -2, 7, -2, OL, 1); } else { C(g, -1.8, -2, 1.9, '#ffb300'); C(g, -1.8, -2, 1, OL); C(g, 5.2, -2, 1.9, '#ffb300'); C(g, 5.2, -2, 1, OL); }
      P(g, [[.2, 0], [2.2, 0], [1.2, 2.6]], '#ffb300', OL, .7);
      L(g, -6, -10, 7, -10, '#5f3dc4', 1.6); P(g, [[-5, -10], [0, -16], [6, -10]], '#5f3dc4', OL, 1);
    } else if (k === 'bau') {
      for (const s of [-1, 1]) { g.save(); g.translate(s * 9, -3); g.rotate(s * (.4 + wf * .4)); E(g, s * 6, -4, 8, 4, s * .3, '#ffffff', OL, 1); E(g, s * 4, -2, 5, 2.4, s * .3, '#e9ecef'); g.restore(); }
      P(g, [[-10, -2], [10, -2], [10, 8], [-10, 8]], '#8d5a2b', OL, 1.4);
      P(g, [[-10, -2], [-10, -8, 0, -10], [10, -8, 10, -2]], '#a0652f', OL, 1.4);
      L(g, -10, 2, 10, 2, '#ffd43b', 1.6); L(g, -5, -9, -5, 8, '#ffd43b', 1.4); L(g, 5, -9, 5, 8, '#ffd43b', 1.4);
      P(g, [[-1.8, -1], [1.8, -1], [1.8, 3.4], [-1.8, 3.4]], '#ffd43b', OL, .8);
      if ((t >> 3) % 3 === 0) star(g, 7, -9, 2.2, '#fff3a0');
    } else if (k === 'sorte') {
      glow(g, 0, 0, 24, 'rgba(120,240,150,.55)');
      for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + t * .04; g.save(); g.rotate(a); P(g, [[0, 0], [-6, -4, -4.5, -8], [0, -9.5, 0, -6], [0, -9.5, 4.5, -8], [6, -4, 0, 0]], '#51cf66', OL, 1); g.restore(); }
      C(g, 0, 0, 4.6, '#d3f9d8', OL, 1);
      C(g, -1.5, -.6, .9, OL); C(g, 1.5, -.6, .9, OL); g.beginPath(); g.arc(0, .6, 1.5, .15 * Math.PI, .85 * Math.PI); g.strokeStyle = OL; g.lineWidth = .9; g.stroke();
      L(g, 0, 4.6, -2, 11 + Math.sin(t * .2), '#2f9e44', 1.4);
    } else if (k === 'dragao') {
      for (const s of [-1, 1]) { g.save(); g.translate(-2, -4); g.rotate(-.4 + s * .1 + wf * .45); P(g, [[0, 0], [-8, -10], [-3, -8], [-1, -12], [3, -4]], s > 0 ? '#ff8787' : '#fa5252', OL, 1); g.restore(); }
      g.beginPath(); g.moveTo(-6, 3); g.quadraticCurveTo(-14, 4, -15, -2 + Math.sin(t * .2)); g.strokeStyle = OL; g.lineWidth = 3.6; g.stroke(); g.strokeStyle = '#e8590c'; g.lineWidth = 2; g.stroke();
      E(g, -1, 2, 7.5, 6, 0, '#ff6b35', OL, 1.3); E(g, 0, 4.4, 4.4, 3, 0, '#ffd8a8');
      E(g, 7, -4, 6, 5, 0, '#ff6b35', OL, 1.3); E(g, 11.6, -2.6, 2.8, 2.2, 0, '#ff8f5a', OL, 1);
      P(g, [[3, -8], [1, -13], [6, -9]], '#ffd43b', OL, .8);
      C(g, 8, -5.5, 1.7, '#fff', OL, .7); C(g, 8.6, -5.4, .9, OL);
      C(g, 12.5, -3.4, .5, OL);
    }
    if (flash) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(-30, -30, 60, 60); }
    g.restore();
  }

  // ---------- recolorir faixa de um atlas (Rainha Tóxica) ----------
  function recolor(img, rect, fromH, toH, satMin) {
    const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
    const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
    try {
      const [rx, ry, rw, rh] = rect, id = g.getImageData(rx, ry, rw, rh), q = id.data;
      const hsl2rgb = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0) * 255, f(8) * 255, f(4) * 255]; };
      for (let i = 0; i < q.length; i += 4) {
        if (q[i + 3] < 8) continue;
        const r = q[i] / 255, gg = q[i + 1] / 255, b = q[i + 2] / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2, dd = mx - mn;
        if (!dd) continue;
        const s = dd / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((gg - b) / dd + 6) % 6 : mx === gg ? (b - r) / dd + 2 : (r - gg) / dd + 4; h *= 60;
        if (h < fromH[0] || h > fromH[1] || s < satMin) continue;
        // manchas claras do corpo viram o mesmo verde (lumin. comprimida = cor uniforme)
        const nl = .22 + Math.min(l, .82) * .52, ns = Math.max(.55, s);
        const c = hsl2rgb(toH, ns, nl); q[i] = c[0]; q[i + 1] = c[1]; q[i + 2] = c[2];
      }
      g.putImageData(id, rx, ry);
    } catch (e) { /* canvas protegido: mantém o original */ }
    return cv;
  }

  // ---------- alinhar quadros de um atlas por um ponto fixo do corpo ----------
  // mode 'tip': ponta mais à direita (bico/cabeça de quem olha para a direita) · 'mid': meio vertical da faixa central
  // frames: [[x, y, w, h, ancoraX, ancoraY], ...] — as âncoras são corrigidas no lugar, tomando o quadro 0 como base
  function alignFrames(img, frames, mode, skip) {
    try {
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height;
      const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
      const feat = f => {
        const [x, y, w, h] = f, d = g.getImageData(x, y, w, h).data, A = (i, j) => d[(j * w + i) * 4 + 3] > 120;
        if (mode === 'tip') {
          for (let i = w - 1; i >= 0; i--) { let s = 0, n = 0; for (let j = 0; j < h; j++) if (A(i, j)) { s += j; n++; } if (n >= 2) return [i, s / n]; }
          return null;
        }
        const i0 = Math.floor(w * .38), i1 = Math.ceil(w * .62); let top = -1, bot = -1;
        for (let j = 0; j < h; j++) { let n = 0; for (let i = i0; i < i1; i++) if (A(i, j)) n++; if (n >= (i1 - i0) * .3) { if (top < 0) top = j; bot = j; } }
        return top < 0 ? null : [w / 2, (top + bot) / 2];
      };
      const b0 = feat(frames[0]); if (!b0) return;
      const off = [frames[0][4] - b0[0], frames[0][5] - b0[1]];
      for (let k = 1; k < frames.length; k++) {
        if (skip && skip.includes(k)) continue;
        const b = feat(frames[k]); if (!b) continue;
        if (mode === 'tip') frames[k][4] = b[0] + off[0];
        frames[k][5] = b[1] + off[1];
      }
    } catch (e) { /* sem acesso aos pixels: mantém as âncoras originais */ }
  }

  window.Art = { mage, coin, shield, visitor, recolor, alignFrames, designs: D, shade };
})();

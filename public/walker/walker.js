/* Le petit bonhomme de l'accueil.
   Il passe la tête au-dessus du trait du header, grimpe dessus, tire sur le « m » de
   « i'm » pour faire sortir « valentin. », saute sur un dossier, se suspend à son nom,
   tombe sur « in » ou « between », saute sur le cadre de la citation, le longe, puis
   saute dans les fleurs et les arrose.
   La scène complète ne se joue qu'une fois par session (sessionStorage « walker-done »),
   et jamais si le visiteur préfère moins d'animations : il est alors assis dans les fleurs.
   Tout est dessiné à la main dans un petit SVG qui suit le bonhomme. */
(() => {
  "use strict";
  window.__walkerStarted = true;

  const root = document.documentElement;
  const intro = root.classList.contains("walker-intro");
  const NS = "http://www.w3.org/2000/svg";

  // ── Outils ──────────────────────────────────────────────────────────────
  const rad = (d) => (d * Math.PI) / 180;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeOut = (t) => 1 - (1 - t) * (1 - t);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  function docRect(el) {
    const r = el.getBoundingClientRect();
    return {
      left: r.left + scrollX,
      right: r.right + scrollX,
      top: r.top + scrollY,
      bottom: r.bottom + scrollY,
      width: r.width,
      height: r.height,
    };
  }
  // Rectangle d'un mot dans un nœud texte (première ligne où il apparaît)
  function wordRect(container, word) {
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const re = new RegExp(`\\b${word}\\b`);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const m = re.exec(node.textContent);
      if (!m) continue;
      const range = document.createRange();
      range.setStart(node, m.index);
      range.setEnd(node, m.index + word.length);
      const r = range.getClientRects()[0];
      if (!r) return null;
      return {
        left: r.left + scrollX,
        right: r.right + scrollX,
        top: r.top + scrollY,
        bottom: r.bottom + scrollY,
        width: r.width,
        height: r.height,
      };
    }
    return null;
  }

  // ── Le squelette ───────────────────────────────────────────────────────
  // Angles en degrés, mesurés depuis la verticale vers le bas, positifs vers l'avant
  // (le côté où il regarde). Bras et jambes sont en angles absolus.
  const SCALE = matchMedia("(max-width: 520px)").matches ? 0.82 : 1;
  const L = {
    torso: 9 * SCALE,
    neck: 1.6 * SCALE,
    head: 3.3 * SCALE,
    upper: 5 * SCALE,
    fore: 5 * SCALE,
    thigh: 6 * SCALE,
    shin: 6.2 * SCALE,
    toe: 1.8 * SCALE,
  };
  const BASE = {
    lean: 0, tilt: 0, look: 1,
    aU: 8, aE: 12, bU: -8, bE: 12,
    lT: 3, lK: 3, rT: -3, rK: 3,
    can: 0, canTilt: 0,
  };
  const P = (o) => ({ ...BASE, ...o });
  const POSE = {
    stand: P({}),
    front: P({ look: 0 }),
    breathe: (t) => P({ look: 0, lean: Math.sin(t * 2.2) * 1.5, aU: 6 + Math.sin(t * 2.2) * 2 }),
    peek: P({ look: 0, aU: 0, bU: 0, aE: 0, bE: 0, lT: 0, rT: 0 }),
    grip: P({ look: 0, aU: 60, aE: 150, bU: 55, bE: 150, lT: 4, lK: 8, rT: -4, rK: 8 }),
    push: P({ look: 1, lean: 14, aU: 6, aE: 0, bU: 2, bE: 0, lT: 6, lK: 12, rT: -4, rK: 10 }),
    kneeUp: P({ look: 1, lean: 22, aU: 4, aE: 8, bU: 0, bE: 8, lT: 98, lK: 112, rT: -6, rK: 14 }),
    rise: P({ look: 1, lean: 12, aU: 30, aE: 20, bU: -10, bE: 20, lT: 45, lK: 60, rT: -2, rK: 30 }),
    reach: P({ look: 1, lean: 6, aU: 78, aE: 8, bU: 72, bE: 10 }),
    pull: P({ look: 1, lean: -24, aU: 92, aE: 6, bU: 86, bE: 8, lT: -24, lK: 18, rT: 12, rK: 30 }),
    recoil: P({ look: 0, lean: -40, aU: 150, aE: 20, bU: 130, bE: 25, lT: 70, lK: 30, rT: 50, rK: 40 }),
    sit: P({ look: 0, lean: -6, aU: 70, aE: 22, bU: 62, bE: 26, lT: 120, lK: 130, rT: 112, rK: 122 }),
    crouch: P({ lean: 28, aU: -38, aE: 12, bU: -44, bE: 12, lT: 58, lK: 104, rT: 48, rK: 96 }),
    air: P({ lean: 8, aU: 145, aE: 14, bU: 125, bE: 18, lT: 38, lK: 60, rT: -14, rK: 30 }),
    fall: P({ look: 0, lean: -4, aU: 160, aE: 20, bU: 200, bE: 20, lT: 16, lK: 30, rT: -10, rK: 24 }),
    land: P({ lean: 22, aU: 30, aE: 20, bU: 20, bE: 20, lT: 46, lK: 84, rT: 36, rK: 76 }),
    hang: P({ look: 0, aU: 158, aE: 4, bU: 202, bE: -4, lT: 6, lK: 10, rT: -6, rK: 12 }),
    lookDown: P({ look: 1, tilt: -28, lean: 10 }),
    water: P({ look: 1, tilt: -12, lean: 4, aU: 96, aE: -12, bU: -10, bE: 20, can: 1 }),
  };
  function walkPose(phase, extra = {}) {
    const s = Math.sin(phase), c = Math.cos(phase);
    return P({
      lean: 5,
      lT: 24 * s, lK: 6 + 32 * Math.max(0, c),
      rT: -24 * s, rK: 6 + 32 * Math.max(0, -c),
      aU: -22 * s, aE: 16,
      bU: 22 * s, bE: 16,
      ...extra,
    });
  }
  function mixPose(a, b, t) {
    const out = {};
    for (const k in BASE) out[k] = lerp(a[k], b[k], t);
    return out;
  }

  // Positions des articulations, hanche en (0, 0), y vers le bas
  function bones(pose, dir) {
    const v = (len, ang) => [dir * len * Math.sin(rad(ang)), len * Math.cos(rad(ang))];
    const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
    const up = 180 - pose.lean;
    const hip = [0, 0];
    const neck = add(hip, v(L.torso, up));
    const head = add(neck, v(L.neck + L.head, up - pose.tilt));
    const shoulder = add(hip, v(L.torso - 1 * SCALE, up));
    const arm = (u, e) => {
      const elbow = add(shoulder, v(L.upper, u));
      return [shoulder, elbow, add(elbow, v(L.fore, u + e))];
    };
    const leg = (t, k) => {
      const knee = add(hip, v(L.thigh, t));
      const foot = add(knee, v(L.shin, t - k));
      return [hip, knee, foot, add(foot, v(L.toe, t - k + 90))];
    };
    return {
      hip, neck, head, shoulder,
      armA: arm(pose.aU, pose.aE),
      armB: arm(pose.bU, pose.bE),
      legA: leg(pose.lT, pose.lK),
      legB: leg(pose.rT, pose.rK),
    };
  }
  // Placements : on calcule la hanche pour que les pieds, les mains ou les fesses
  // tombent au bon endroit.
  function onGround(x, ground, pose, dir) {
    const b = bones(pose, dir);
    const low = Math.max(...b.legA.map((p) => p[1]), ...b.legB.map((p) => p[1]));
    return { x, y: ground - low, pose, dir, ground };
  }
  function byHands(px, py, pose, dir) {
    const b = bones(pose, dir);
    const hx = (b.armA[2][0] + b.armB[2][0]) / 2;
    const hy = (b.armA[2][1] + b.armB[2][1]) / 2;
    return { x: px - hx, y: py - hy, pose, dir };
  }
  function seated(x, ground, pose, dir) {
    return { x, y: ground - 3 * SCALE, pose, dir, ground };
  }

  // ── Le dessin ──────────────────────────────────────────────────────────
  const W = 160, H = 150, OX = 80, OY = 88; // la hanche est dessinée en (OX, OY)
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "walker");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  Object.assign(svg.style, {
    position: "absolute",
    left: "0",
    top: "0",
    zIndex: "30",
    pointerEvents: "none",
    overflow: "visible",
    color: "var(--gray)",
    visibility: "hidden",
  });
  const el = (tag, attrs, parent = svg) => {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    parent.append(node);
    return node;
  };
  const ink = {
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 1.3 * SCALE,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  };
  const drops = el("path", { ...ink, "stroke-width": 0.9, opacity: 0.75 });
  // Un liseré couleur papier sous les traits le détache des fleurs et du texte
  const halo = el("path", { ...ink, stroke: "var(--background-color)", "stroke-width": 3.6 * SCALE });
  const haloHead = el("circle", { r: L.head + 1.6 * SCALE, fill: "var(--background-color)" });
  const limbB = el("path", { ...ink, opacity: 0.8 });
  const body = el("path", ink);
  const limbA = el("path", ink);
  const headEl = el("circle", { ...ink, r: L.head, fill: "var(--background-color)" });
  const eyes = el("path", { ...ink, "stroke-width": 1.1 * SCALE });
  const can = el("g", { ...ink, "stroke-width": 1 * SCALE });
  el("path", { d: "M1,-1 L8,-1 L7.4,5 L1.6,5 Z", fill: "var(--background-color)" }, can);
  el("path", { d: "M2.2,-1 Q4.5,-5.2 6.8,-1" }, can);
  el("path", { d: "M7.8,1.2 L12.6,-2.6 M11.8,-3.6 L13.6,-1.6" }, can);

  const fmt = (n) => Math.round(n * 100) / 100;
  const line = (pts) => "M" + pts.map((p) => `${fmt(p[0] + OX)},${fmt(p[1] + OY)}`).join("L");
  let waterDrops = [];
  let origin = [0, 0];
  let spout = null;

  function render(state) {
    const { pose, dir } = state;
    const b = bones(pose, dir);
    origin = [state.x - OX, state.y - OY];
    svg.style.transform = `translate(${fmt(origin[0])}px, ${fmt(origin[1])}px)`;
    // Pendant l'escalade, seul ce qui dépasse du trait est visible
    if (state.clip != null) {
      const visible = clamp(state.clip - origin[1], 0, H);
      svg.style.clipPath = `inset(0 0 ${fmt(H - visible)}px 0)`;
    } else svg.style.clipPath = "";
    body.setAttribute("d", line([b.hip, b.neck]));
    limbA.setAttribute("d", line(b.armA) + line(b.legA));
    limbB.setAttribute("d", line(b.armB) + line(b.legB));
    halo.setAttribute("d", line([b.hip, b.neck]) + line(b.armA) + line(b.legA) + line(b.armB) + line(b.legB));
    headEl.setAttribute("cx", fmt(b.head[0] + OX));
    headEl.setAttribute("cy", fmt(b.head[1] + OY));
    haloHead.setAttribute("cx", fmt(b.head[0] + OX));
    haloHead.setAttribute("cy", fmt(b.head[1] + OY));
    // Un œil de profil, deux de face
    const ex = b.head[0] + OX, ey = b.head[1] + OY - 0.3 * SCALE;
    const dot = (x) => `M${fmt(x)},${fmt(ey)}l0,0.01`;
    eyes.setAttribute(
      "d",
      pose.look > 0.35
        ? dot(ex + dir * 1.4 * SCALE)
        : pose.look < -0.35
          ? dot(ex - dir * 1.4 * SCALE)
          : dot(ex - 1 * SCALE) + dot(ex + 1 * SCALE),
    );
    // L'arrosoir, tenu par la main du bras avant
    if (pose.can > 0.02) {
      const hand = b.armA[2];
      can.setAttribute(
        "transform",
        `translate(${fmt(hand[0] + OX)} ${fmt(hand[1] + OY)}) scale(${fmt(pose.can * dir * SCALE)} ${fmt(pose.can * SCALE)}) rotate(${fmt(pose.canTilt)}) translate(-4.5 4.4)`,
      );
      can.style.display = "";
      const a = rad(pose.canTilt);
      const tip = [12.9 - 4.5, -2.4 + 4.4];
      const rx = tip[0] * Math.cos(a) - tip[1] * Math.sin(a);
      const ry = tip[0] * Math.sin(a) + tip[1] * Math.cos(a);
      spout = [
        state.x + hand[0] + dir * rx * pose.can * SCALE,
        state.y + hand[1] + ry * pose.can * SCALE,
        dir,
      ];
    } else {
      can.style.display = "none";
      spout = null;
    }
    drops.setAttribute(
      "d",
      waterDrops
        .map((d) => {
          const x = d.x - origin[0], y = d.y - origin[1];
          const n = Math.hypot(d.vx, d.vy) || 1;
          return `M${fmt(x)},${fmt(y)}l${fmt((d.vx / n) * 2.2)},${fmt((d.vy / n) * 2.2)}`;
        })
        .join(""),
    );
  }

  function updateWater(dt, pouring, ground) {
    if (pouring && spout) {
      const count = Math.random() < dt * 28 ? 1 : 0;
      for (let i = 0; i < count + (Math.random() < 0.3 ? 1 : 0); i++)
        waterDrops.push({
          x: spout[0], y: spout[1],
          vx: spout[2] * rand(14, 34), vy: rand(-6, 10),
          ground: ground + rand(-5, 5),
        });
    }
    for (const d of waterDrops) {
      d.vy += 420 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
    }
    waterDrops = waterDrops.filter((d) => d.y < d.ground).slice(-70);
  }

  // ── La scène : une suite de segments ───────────────────────────────────
  function mix(a, b, t) {
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      dir: t < 0.5 ? a.dir : b.dir,
      pose: mixPose(a.pose, b.pose, t),
      clip: t < 1 ? (a.clip ?? b.clip) : b.clip,
    };
  }
  function build(m) {
    const plan = [];
    let cur;
    const push = (seg) => plan.push(seg);
    const set = (s) => {
      cur = s;
      push({ dur: 0, at: () => s });
    };
    const to = (b, dur, ease = smooth) => {
      const a = cur;
      push({ dur, at: (u) => mix(a, b, ease(u)) });
      cur = b;
    };
    const hold = (dur, poseFn) => {
      const a = cur;
      push({ dur, at: (u, t) => (poseFn ? { ...a, pose: poseFn(t) } : a) });
    };
    const call = (fn) => push({ dur: 0, fire: fn });
    const walk = (x, ground, speed = 46, extra = {}, face) => {
      const a = cur, dist = Math.abs(x - a.x);
      if (dist < 1) return;
      const dir = face ?? Math.sign(x - a.x);
      const stride = 13 * SCALE;
      const end = onGround(x, ground, POSE.stand, dir);
      push({
        dur: dist / speed,
        at: (u) => {
          const pose = walkPose((u * dist * Math.PI) / stride, extra);
          return onGround(lerp(a.x, x, u), ground, pose, dir);
        },
      });
      cur = end;
      to(end, 0.15);
    };
    // Saut ou chute : la hanche suit une parabole entre deux états
    const fly = (b, rise, dur, poseFn = (u) => (u < 0.7 ? POSE.air : mixPose(POSE.air, POSE.fall, (u - 0.7) / 0.3))) => {
      const a = cur;
      push({
        dur,
        at: (u) => {
          const y = lerp(a.y, b.y, u) - 4 * rise * u * (1 - u);
          return { x: lerp(a.x, b.x, u), y, dir: b.dir, pose: poseFn(u), clip: null };
        },
      });
      cur = { ...b, pose: poseFn(1) };
    };
    const jumpTo = (x, ground, opts = {}) => {
      const dir = Math.sign(x - cur.x) || cur.dir;
      const from = cur;
      to(onGround(from.x, from.ground, POSE.crouch, dir), 0.22);
      const drop = ground - from.ground;
      const rise = opts.rise ?? (drop < 0 ? -drop + 16 : 12);
      const dur = opts.dur ?? clamp(0.42 + Math.sqrt(Math.abs(drop) + rise * 2) / 34, 0.5, 1.5);
      fly(onGround(x, ground, POSE.land, dir), rise, dur);
      to(onGround(x, ground, POSE.land, dir), 0.12, easeOut);
      to(onGround(x, ground, POSE.stand, dir), 0.28);
    };

    // 1. La tête dépasse du trait, puis il grimpe
    const rule = m.ruleY;
    const cx = m.climbX;
    set({ ...onGround(cx, rule + 34, POSE.peek, 1), y: rule + 26, clip: rule });
    call(() => (svg.style.visibility = "visible"));
    hold(0.6);
    to({ x: cx, y: rule + 16.5 * SCALE, dir: 1, pose: POSE.peek, clip: rule }, 0.9, easeOut);
    hold(0.5);
    to({ x: cx, y: rule + 12 * SCALE, dir: 1, pose: P({ look: 1 }), clip: rule }, 0.45);
    hold(0.45);
    to({ x: cx, y: rule + 12 * SCALE, dir: -1, pose: P({ look: 1 }), clip: rule }, 0.2);
    hold(0.5);
    to({ x: cx, y: rule + 12 * SCALE, dir: 1, pose: POSE.front, clip: rule }, 0.25);
    hold(0.4);
    to({ ...byHands(cx + 2, rule, POSE.grip, 1), clip: rule }, 0.55);
    hold(0.35);
    to({ ...byHands(cx + 2, rule, POSE.push, 1), clip: rule }, 0.75);
    to({ ...byHands(cx + 3, rule, POSE.kneeUp, 1), clip: rule }, 0.5);
    to({ ...onGround(cx + 4, rule, POSE.rise, 1), clip: rule }, 0.45);
    to(onGround(cx + 4, rule, POSE.stand, 1), 0.4);
    hold(0.35, () => POSE.front);
    to(onGround(cx + 4, rule, POSE.front, 1), 0.01);
    hold(0.5);

    // 2. Il va tirer sur le « m » de « i'm »
    const grabX = m.mRect.right + 9.2 * SCALE;
    walk(grabX, rule, 40, {}, -1);
    to(onGround(grabX, rule, POSE.reach, -1), 0.35);
    hold(0.25);
    const pullTo = grabX + 15;
    const pullDur = 1.5;
    {
      const a = cur;
      push({
        dur: pullDur,
        at: (u, t) => {
          const k = easeOut(u);
          const pose = mixPose(POSE.reach, POSE.pull, Math.min(1, u * 3));
          // petits pas en arrière
          pose.lT += Math.sin(t * 9) * 6;
          pose.rT -= Math.sin(t * 9) * 6;
          return onGround(lerp(a.x, pullTo, k), rule, pose, -1);
        },
        frame: (state) => {
          const b = bones(state.pose, -1);
          const hand = state.x + (b.armA[2][0] + b.armB[2][0]) / 2;
          m.stretchM(hand);
        },
      });
      cur = onGround(pullTo, rule, POSE.pull, -1);
    }
    call(() => m.release());
    // Le « m » le relâche : il part en arrière et tombe sur les fesses
    fly(seated(pullTo + 16, rule, POSE.sit, -1), 8, 0.42, (u) => mixPose(POSE.recoil, POSE.sit, u));
    hold(1.1, (t) => ({ ...POSE.sit, look: t > 0.5 ? 0 : -1 }));
    to(onGround(pullTo + 16, rule, POSE.crouch, -1), 0.3);
    to(onGround(pullTo + 16, rule, POSE.front, -1), 0.3);
    hold(0.6);

    // 3. Il saute sur un dossier
    const f = m.folder;
    const fx = f.left + f.width * 0.55;
    jumpTo(fx, f.top, { rise: 22 });
    hold(0.3);
    to(onGround(fx, f.top, POSE.lookDown, cur.dir), 0.3);
    hold(0.5);
    // ... se laisse glisser devant et s'accroche à son nom
    const hangX = m.label.left + m.label.width / 2;
    const hangState = byHands(hangX, m.label.top + 1.5, POSE.hang, cur.dir);
    fly(hangState, 6, 0.45, (u) => mixPose(POSE.air, POSE.hang, smooth(u)));
    {
      const a = cur;
      push({
        dur: 1.9,
        at: (u, t) => {
          const swing = Math.sin(t * 3.1) * (1 - u * 0.5);
          return byHands(hangX, m.label.top + 1.5, P({
            ...POSE.hang,
            look: t > 0.8 ? 0 : 1,
            lT: 6 + swing * 16, rT: -6 + swing * 14,
            lK: 10 + Math.max(0, swing) * 18, rK: 12 + Math.max(0, -swing) * 18,
          }), a.dir);
        },
      });
    }
    // 4. Il lâche, tombe sur « in » ou « between » et marche un peu
    const w = m.word;
    const wordGround = w.top + w.height * 0.27;
    const landX = w.left + Math.min(6, w.width / 2);
    const landDir = Math.sign(landX - hangX) || 1;
    fly(onGround(landX, wordGround, POSE.land, landDir), 4,
      clamp(0.5 + Math.sqrt(Math.max(0, wordGround - m.label.top)) / 30, 0.55, 1.1),
      (u) => mixPose(POSE.fall, POSE.air, smooth(u)));
    to(onGround(landX, wordGround, POSE.land, landDir), 0.12);
    to(onGround(landX, wordGround, POSE.stand, landDir), 0.3);
    hold(0.35, () => POSE.front);
    walk(landX + m.wordWalk, wordGround, 38, {}, 1);
    hold(0.3);

    // 5. Il saute sur le cadre de la citation et le longe jusqu'au bout
    const q = m.quote;
    const qX = clamp(cur.x + 26, q.left + 24, q.right - 40);
    jumpTo(qX, q.top, { rise: 14 });
    hold(0.3, () => POSE.front);
    walk(q.right - 7 * SCALE, q.top, 64, {}, 1);
    hold(0.35, () => POSE.lookDown);

    // 6. Il saute dans les fleurs
    const g = m.garden;
    jumpTo(m.gardenX, g.ground, { rise: 18, dur: clamp(0.6 + Math.sqrt(Math.max(0, g.ground - q.top)) / 30, 0.7, 1.6) });
    // il attend qu'on le voie avant d'arroser
    const waiting = cur;
    push({ dur: Infinity, until: () => m.gardenSeen(), at: (u, t) => ({ ...waiting, pose: POSE.breathe(t) }) });
    hold(0.5, () => POSE.front);

    // 7. L'arrosoir
    const ground = g.ground;
    const wx = cur.x;
    const pouring = (x) => ({
      dur: 2.6,
      pour: true,
      at: (u, t) => onGround(x, ground, P({ ...POSE.water, canTilt: 38 + Math.sin(t * 5) * 4 }), 1),
    });
    to(onGround(wx, ground, P({ ...POSE.water, can: 0, canTilt: -10 }), 1), 0.35);
    to(onGround(wx, ground, P({ ...POSE.water, can: 1.15, canTilt: -10 }), 1), 0.18, easeOut);
    to(onGround(wx, ground, P({ ...POSE.water, canTilt: -6 }), 1), 0.15);
    to(onGround(wx, ground, P({ ...POSE.water, canTilt: 38 }), 1), 0.5);
    push(pouring(wx));
    // un petit pas en avant sans arrêter d'arroser
    const stepX = wx + 16 * SCALE;
    push({
      dur: 0.9,
      pour: true,
      at: (u) =>
        onGround(lerp(wx, stepX, u), ground, P({
          ...walkPose((u * 16 * Math.PI) / 13),
          aU: POSE.water.aU, aE: POSE.water.aE, can: 1, canTilt: 36,
        }), 1),
    });
    cur = onGround(stepX, ground, P({ ...POSE.water, canTilt: 38 }), 1);
    push(pouring(stepX));
    to(onGround(stepX, ground, P({ ...POSE.water, canTilt: -8 }), 1), 0.45);
    hold(0.6, () => P({ ...POSE.water, canTilt: -8, look: 0 }));
    to(onGround(stepX, ground, P({ ...POSE.stand, can: 0 }), 1), 0.25);
    hold(0.4, () => POSE.front);
    to(seated(stepX, ground, POSE.sit, 1), 0.6);
    call(() => m.done());
    return plan;
  }

  // ── Mesures sur la page ────────────────────────────────────────────────
  function measure() {
    const ruleEl = document.querySelector(".title-rule");
    const mEl = document.querySelector(".title-m");
    const nameEl = document.querySelector(".title-name");
    const quoteEl = document.querySelector(".intro blockquote");
    const textEl = document.querySelector(".intro .my-text");
    const gardenEl = document.querySelector(".flowers .garden-wrap");
    if (!ruleEl || !mEl || !nameEl || !quoteEl || !textEl || !gardenEl) return null;
    const rule = docRect(ruleEl);
    const kinds = ["musee", "music"].filter((k) => document.querySelector(`.folder-link[data-kind="${k}"]`));
    if (!kinds.length) return null;
    const link = document.querySelector(`.folder-link[data-kind="${pick(kinds)}"]`);
    const folder = docRect(link.querySelector(".folder"));
    const label = docRect(link.querySelector(".folder-label"));
    const which = pick(["in", "between"]);
    const word = wordRect(textEl, which);
    const between = wordRect(textEl, "between");
    if (!word || !between) return null;
    const quote = docRect(quoteEl);
    const garden = docRect(gardenEl);
    const mRect = docRect(mEl);
    const name = docRect(nameEl);
    const view = document.documentElement.clientWidth;
    return {
      ruleY: rule.top + 0.5,
      climbX: clamp(name.left + name.width * 0.55, rule.left + 20, rule.right - 20),
      mRect,
      folder,
      label,
      word,
      // de « in », il avance jusque sur « between » ; sur « between », il en fait la moitié
      wordWalk: which === "in" ? Math.max(12, between.left + 10 - (word.left + 6)) : Math.max(12, word.width * 0.45),
      quote,
      // posé sur le feuillage plutôt qu'enfoui dedans
      garden: { ...garden, ground: garden.bottom - Math.min(26, garden.height * 0.1) },
      gardenX: clamp(quote.right + 34, 24, view - 60),
      gardenEl,
      mEl,
      nameEl,
    };
  }

  // ── Effets sur le titre ────────────────────────────────────────────────
  function letters(nameEl) {
    if (nameEl.dataset.split) return [...nameEl.children];
    const text = nameEl.textContent;
    nameEl.textContent = "";
    nameEl.dataset.split = "1";
    return [...text].map((ch) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.display = "inline-block";
      nameEl.append(s);
      return s;
    });
  }
  function reveal() {
    root.classList.remove("walker-intro");
  }

  // ── Lancement ──────────────────────────────────────────────────────────
  let raf = 0;

  // Fin de l'histoire (ou visite suivante) : il est assis dans les fleurs
  function placeFinal() {
    const m = measure();
    reveal();
    if (!m) {
      svg.style.visibility = "hidden";
      return;
    }
    waterDrops = [];
    render(seated(m.gardenX + 16 * SCALE, m.garden.ground, POSE.sit, 1));
    svg.style.visibility = "visible";
  }

  function play() {
    const m = measure();
    if (!m) return placeFinal();
    let seen = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) seen = true;
      },
      { threshold: 0.6 },
    );
    io.observe(m.gardenEl);
    m.gardenSeen = () => seen;
    // Le « m » s'étire avec ses mains, puis « valentin. » jaillit en rebondissant
    const mBox = m.mRect;
    m.mEl.style.transformOrigin = "left 70%";
    m.stretchM = (handX) => {
      const s = clamp((handX - mBox.left) / mBox.width, 1, 2.4);
      m.mEl.style.transform = `scaleX(${fmt(s)}) skewX(${fmt(-(s - 1) * 8)}deg)`;
    };
    m.release = () => {
      const current = m.mEl.style.transform || "none";
      m.mEl.style.transform = "";
      m.mEl.animate(
        [
          { transform: current },
          { transform: "scaleX(0.7)", offset: 0.35 },
          { transform: "scaleX(1.15)", offset: 0.6 },
          { transform: "scaleX(0.95)", offset: 0.8 },
          { transform: "none" },
        ],
        { duration: 520, easing: "ease-out" },
      );
      letters(m.nameEl).forEach((s, i) => {
        const dx = mBox.right - docRect(s).left;
        s.animate(
          [
            { transform: `translateX(${fmt(dx)}px) scale(0.2)`, opacity: 0 },
            { transform: "translateX(5px) translateY(-6px) scale(1.18)", opacity: 1, offset: 0.5 },
            { transform: "translateX(-2px) translateY(1px) scale(0.94)", offset: 0.72 },
            { transform: "translateX(1px) translateY(-1px)", offset: 0.88 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 760, delay: i * 55, easing: "ease-out", fill: "backwards" },
        );
      });
      reveal();
    };
    m.done = () => io.disconnect();

    const plan = build(m);
    // Contrôle de lecture pour la mise au point depuis la console : __walker.paused, .skip(s)
    const ctl = (window.__walker = { plan, paused: false, ahead: 0, skip: (s) => (ctl.ahead += s), get clock() { return clock; } });
    let index = 0, t0 = 0, clock = 0, last = performance.now();
    const step = (now) => {
      const dt = (ctl.paused ? 0 : Math.min(0.05, (now - last) / 1000)) + ctl.ahead;
      ctl.ahead = 0;
      last = now;
      clock += dt;
      let seg = plan[index];
      // On passe les segments instantanés et ceux qui sont terminés
      while (seg) {
        if (seg.dur === 0) {
          if (seg.fire) seg.fire();
          if (seg.at) render(seg.at(1, 0));
        } else {
          const elapsed = clock - t0;
          const over = seg.until ? seg.until() && elapsed >= 1 : elapsed >= seg.dur;
          if (!over) break;
          t0 = seg.until ? clock : t0 + seg.dur;
        }
        index++;
        seg = plan[index];
      }
      if (!seg) {
        updateWater(dt, false, m.garden.ground);
        if (waterDrops.length) raf = requestAnimationFrame(step);
        else finish();
        return;
      }
      const local = clock - t0;
      const u = seg.until ? 0 : clamp(local / seg.dur, 0, 1);
      const state = seg.at(u, local);
      if (seg.frame) seg.frame(state);
      render(state);
      updateWater(dt, Boolean(seg.pour), m.garden.ground);
      render(state);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame((now) => {
      last = now;
      step(now);
    });
  }

  function finish() {
    cancelAnimationFrame(raf);
    raf = 0;
    placeFinal();
  }

  function start() {
    document.body.append(svg);
    if (!intro) return placeFinal();
    try {
      sessionStorage.setItem("walker-done", "1");
    } catch {}
    try {
      play();
    } catch (error) {
      console.error("walker", error);
      finish();
    }
  }

  // Un redimensionnement fausse les positions : on passe à la fin de l'histoire
  let resizeTimer = 0, lastWidth = innerWidth;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (Math.abs(innerWidth - lastWidth) < 2 && raf) return;
      lastWidth = innerWidth;
      if (raf) finish();
      else placeFinal();
    }, 150);
  });

  const ready = document.fonts ? document.fonts.ready : Promise.resolve();
  ready.then(() => setTimeout(start, 350));
})();

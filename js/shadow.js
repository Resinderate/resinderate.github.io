// A small browser version of the mechanic from Shadow Madness (2014, C#/XNA),
// by Ronan Murphy and Aaron Conroy: https://github.com/Resinderate/ShadowMadness
// The light casts a shadow from every letter. While the light is held, the top
// edge of each shadow is solid and can be walked on.
{
  // Outlines of "mur-phy" in Source Serif 4 ExtraBold (Display): 1000 units per em, y down, baseline at 0.
  const MARK = [[[[22,0],[22,-23],[105,-38],[189,-38],[268,-23],[268,0]],[[68,0],[69,-14],[70,-28],[71,-45],[72,-62],[72,-80],[73,-99],[73,-117],[74,-136],[74,-155],[74,-174],[74,-192],[74,-209],[74,-236],[74,-252],[74,-266],[74,-280],[74,-293],[74,-305],[74,-317],[74,-329],[74,-340],[73,-351],[73,-362],[72,-374],[72,-385],[18,-401],[18,-420],[206,-474],[220,-463],[220,-374],[220,-366],[220,-209],[220,-192],[220,-174],[220,-155],[220,-136],[221,-117],[221,-99],[222,-80],[222,-62],[223,-45],[224,-28],[225,-14],[226,0]],[[306,0],[306,-23],[385,-38],[470,-38],[548,-23],[548,0]],[[348,0],[349,-14],[351,-28],[352,-45],[352,-62],[353,-80],[354,-99],[354,-117],[354,-136],[354,-155],[354,-174],[354,-192],[354,-209],[354,-318],[353,-337],[351,-354],[346,-366],[340,-376],[333,-383],[324,-388],[313,-391],[300,-392],[291,-392],[282,-390],[273,-388],[264,-385],[254,-381],[244,-376],[235,-371],[226,-364],[217,-357],[208,-348],[200,-340],[192,-330],[191,-358],[202,-358],[215,-378],[227,-395],[240,-411],[254,-424],[267,-436],[281,-447],[295,-455],[310,-462],[325,-467],[341,-471],[358,-473],[375,-474],[402,-472],[426,-465],[448,-453],[466,-438],[482,-417],[492,-390],[499,-359],[501,-322],[501,-209],[501,-192],[501,-174],[501,-155],[502,-136],[502,-117],[502,-99],[503,-80],[503,-62],[504,-45],[504,-28],[505,-14],[506,0]],[[586,0],[586,-23],[665,-38],[750,-38],[829,-23],[829,0]],[[629,0],[630,-14],[632,-28],[632,-45],[633,-62],[633,-80],[634,-99],[634,-117],[634,-136],[634,-155],[634,-174],[634,-192],[634,-209],[634,-318],[633,-337],[631,-354],[626,-366],[620,-376],[613,-383],[604,-388],[593,-391],[580,-392],[571,-392],[562,-390],[553,-388],[544,-384],[535,-380],[525,-375],[516,-369],[506,-362],[497,-355],[489,-347],[480,-338],[472,-328],[471,-358],[482,-358],[495,-378],[507,-395],[520,-411],[534,-424],[547,-436],[561,-447],[576,-455],[590,-462],[606,-467],[622,-471],[638,-473],[655,-474],[682,-472],[706,-465],[728,-453],[746,-438],[762,-417],[772,-390],[779,-359],[781,-322],[781,-209],[781,-192],[781,-174],[781,-155],[781,-136],[781,-117],[781,-99],[782,-80],[782,-62],[783,-45],[784,-28],[786,-14],[787,0]]],[[[1042,15],[1014,13],[988,6],[966,-6],[947,-23],[932,-45],[921,-74],[915,-110],[913,-152],[918,-421],[949,-393],[867,-409],[867,-432],[1050,-474],[1065,-465],[1061,-330],[1061,-131],[1062,-113],[1065,-98],[1069,-86],[1076,-77],[1084,-71],[1094,-66],[1105,-64],[1118,-63],[1125,-63],[1133,-65],[1141,-67],[1149,-70],[1158,-73],[1166,-78],[1175,-84],[1184,-90],[1192,-98],[1201,-107],[1209,-118],[1217,-129],[1218,-82],[1204,-82],[1194,-67],[1184,-52],[1172,-40],[1160,-28],[1148,-18],[1135,-9],[1121,-1],[1106,4],[1091,9],[1076,12],[1059,14],[1042,15]],[[1196,13],[1196,-80],[1196,-82],[1196,-400],[1144,-409],[1144,-432],[1331,-474],[1346,-465],[1342,-330],[1342,-32],[1389,-23],[1389,0]]],[[[1433,0],[1433,-23],[1516,-38],[1600,-38],[1691,-23],[1691,0]],[[1479,0],[1480,-14],[1482,-28],[1482,-45],[1483,-62],[1483,-80],[1484,-99],[1484,-117],[1484,-136],[1485,-155],[1485,-174],[1485,-192],[1485,-209],[1485,-236],[1485,-252],[1485,-266],[1485,-280],[1485,-293],[1485,-305],[1485,-317],[1485,-329],[1484,-340],[1484,-351],[1484,-362],[1483,-374],[1483,-385],[1429,-401],[1429,-420],[1617,-474],[1631,-463],[1631,-338],[1631,-334],[1631,-209],[1631,-192],[1631,-174],[1631,-155],[1632,-136],[1632,-117],[1632,-99],[1633,-80],[1633,-62],[1634,-45],[1634,-28],[1636,-14],[1637,0]],[[1627,-279],[1612,-325],[1626,-325],[1634,-349],[1643,-371],[1652,-391],[1662,-408],[1672,-424],[1682,-437],[1694,-448],[1706,-458],[1719,-465],[1732,-470],[1746,-473],[1761,-474],[1776,-473],[1790,-470],[1803,-464],[1814,-457],[1824,-447],[1832,-435],[1838,-420],[1842,-403],[1839,-385],[1834,-369],[1827,-356],[1818,-346],[1806,-338],[1794,-332],[1781,-329],[1767,-328],[1756,-329],[1745,-331],[1735,-334],[1725,-340],[1716,-347],[1707,-356],[1698,-368],[1690,-383],[1675,-414],[1699,-408],[1689,-399],[1679,-387],[1669,-372],[1658,-355],[1647,-336],[1639,-318],[1632,-298],[1627,-279]]],[[[1883,-211],[1883,-259],[2126,-259],[2126,-211]]],[[[2184,243],[2184,220],[2267,205],[2351,205],[2442,220],[2442,243]],[[2230,243],[2231,229],[2232,214],[2233,198],[2234,180],[2234,163],[2235,144],[2235,126],[2236,106],[2236,88],[2236,69],[2236,51],[2236,34],[2236,-236],[2236,-252],[2236,-266],[2236,-280],[2236,-293],[2236,-305],[2236,-317],[2236,-329],[2236,-340],[2235,-351],[2235,-362],[2234,-374],[2234,-385],[2180,-401],[2180,-420],[2368,-474],[2382,-463],[2382,-381],[2382,-378],[2382,-83],[2381,-79],[2381,34],[2381,51],[2381,69],[2381,88],[2382,106],[2382,126],[2382,144],[2383,163],[2383,180],[2384,198],[2384,214],[2385,229],[2386,243]],[[2500,15],[2486,14],[2473,12],[2460,9],[2448,4],[2436,-2],[2425,-10],[2414,-20],[2404,-30],[2394,-43],[2385,-58],[2376,-74],[2368,-92],[2359,-92],[2366,-108],[2376,-95],[2386,-85],[2395,-76],[2403,-70],[2412,-64],[2421,-61],[2432,-59],[2443,-58],[2455,-59],[2466,-62],[2477,-68],[2486,-76],[2495,-86],[2503,-99],[2510,-115],[2516,-134],[2522,-155],[2525,-179],[2527,-205],[2528,-235],[2527,-278],[2522,-313],[2515,-342],[2504,-364],[2492,-380],[2477,-392],[2461,-399],[2443,-401],[2436,-401],[2428,-399],[2421,-397],[2414,-394],[2408,-389],[2402,-385],[2395,-380],[2390,-374],[2384,-368],[2378,-361],[2372,-354],[2366,-346],[2360,-366],[2368,-366],[2376,-382],[2384,-398],[2394,-411],[2404,-424],[2415,-435],[2426,-445],[2439,-454],[2452,-461],[2466,-467],[2480,-471],[2496,-473],[2512,-474],[2537,-472],[2560,-468],[2582,-459],[2602,-448],[2620,-433],[2636,-416],[2649,-395],[2661,-370],[2670,-343],[2677,-313],[2681,-280],[2682,-244],[2681,-205],[2676,-170],[2669,-136],[2660,-106],[2647,-79],[2632,-55],[2615,-34],[2596,-16],[2575,-3],[2552,7],[2527,13],[2500,15]]],[[[2736,0],[2736,-23],[2819,-38],[2903,-38],[2982,-23],[2982,0]],[[2782,0],[2783,-14],[2784,-28],[2785,-45],[2786,-62],[2786,-80],[2787,-99],[2787,-117],[2788,-136],[2788,-155],[2788,-174],[2788,-192],[2788,-209],[2788,-643],[2732,-659],[2732,-678],[2924,-728],[2938,-716],[2934,-509],[2934,-373],[2934,-371],[2934,-209],[2934,-192],[2934,-174],[2934,-155],[2934,-136],[2935,-117],[2935,-99],[2936,-80],[2936,-62],[2937,-45],[2938,-28],[2939,-14],[2940,0]],[[3020,0],[3020,-23],[3099,-38],[3184,-38],[3263,-23],[3263,0]],[[3063,0],[3064,-14],[3066,-28],[3067,-45],[3068,-62],[3068,-80],[3069,-99],[3069,-117],[3069,-136],[3069,-155],[3069,-174],[3069,-192],[3069,-209],[3069,-318],[3068,-337],[3066,-354],[3061,-366],[3055,-376],[3047,-383],[3038,-388],[3027,-391],[3014,-392],[3005,-392],[2996,-390],[2987,-388],[2978,-385],[2969,-381],[2959,-376],[2950,-371],[2940,-364],[2931,-357],[2923,-348],[2914,-340],[2906,-330],[2905,-358],[2916,-358],[2929,-378],[2941,-395],[2954,-411],[2968,-424],[2981,-436],[2995,-447],[3010,-455],[3024,-462],[3040,-467],[3056,-471],[3072,-473],[3089,-474],[3116,-472],[3140,-465],[3162,-453],[3180,-438],[3196,-417],[3206,-390],[3213,-359],[3215,-322],[3215,-209],[3215,-192],[3215,-174],[3215,-155],[3216,-136],[3216,-117],[3216,-99],[3217,-80],[3217,-62],[3218,-45],[3218,-28],[3220,-14],[3221,0]]],[[[3379,243],[3370,243],[3360,242],[3351,240],[3341,237],[3331,234],[3322,229],[3313,224],[3305,218],[3298,210],[3291,201],[3286,191],[3282,180],[3284,169],[3289,158],[3295,149],[3302,140],[3312,134],[3323,129],[3335,126],[3348,125],[3359,126],[3370,128],[3380,131],[3391,136],[3402,143],[3413,152],[3424,164],[3436,179],[3455,202],[3440,218],[3424,208],[3432,202],[3440,195],[3448,188],[3454,181],[3461,173],[3468,164],[3475,153],[3482,142],[3488,128],[3495,114],[3503,97],[3510,79],[3547,-25],[3550,-33],[3641,-289],[3701,-459],[3733,-459],[3536,84],[3527,109],[3517,131],[3506,152],[3496,170],[3484,187],[3472,202],[3459,214],[3445,224],[3430,233],[3414,238],[3397,242],[3379,243]],[[3525,59],[3321,-459],[3478,-459],[3598,-123],[3559,-26]],[[3291,-436],[3291,-459],[3559,-459],[3559,-436],[3476,-421],[3362,-421]],[[3623,-436],[3623,-459],[3771,-459],[3771,-436],[3711,-425],[3702,-425]]]];
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const stage = document.querySelector('.stage');
  const canvas = stage.querySelector('canvas');
  const handle = stage.querySelector('.light');
  const status = document.querySelector('.sr');
  const c = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MAX_SLOPE = 1.75;
  const CONFETTI = ['#ffffff', '#ffd9a0', '#5cc6d4', '#f3a6a0', '#1f97a8'];
  const all = MARK.flat(2), xs0 = all.map(p => p[0]), left0 = Math.min(...xs0), wide = Math.max(...xs0) - left0;
  const tall = -Math.min(...all.map(p => p[1]));

  let W = 0, H = 0, u = 24;               // stage size, and the character's height
  let letters = [], ledge = { x: 0, y: 0 }, door = 0;
  let light = { x: 0, y: 0 };
  let solid = false, drifting = !still, playing = false, won = false, since = 0, bits = [];
  const keys = { left: false, right: false, jump: false };
  const guy = { x: 0, y: 0, vx: 0, vy: 0, grounded: true, face: 1, step: 0, fade: 1 };

  const cross = (a, b) => a.x * b.y - a.y * b.x;
  const from = (o, p) => ({ x: p.x - o.x, y: p.y - o.y });
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function hullOf(points) {
    const p = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
    const half = list => {
      const h = [];
      for (const q of list) {
        while (h.length > 1 && cross(from(h.at(-2), h.at(-1)), from(h.at(-2), q)) <= 0) h.pop();
        h.push(q);
      }
      return h.slice(0, -1);
    };
    return [...half(p), ...half(p.reverse())];
  }

  // The highest point of the letter in each pixel column, so its top can be walked on.
  function topOf(polys, x0, x1) {
    const top = new Array(Math.ceil(x1 - x0) + 1).fill(Infinity);
    for (const poly of polys) poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length];
      const [l, r] = a.x < b.x ? [a, b] : [b, a];
      for (let i = Math.max(0, Math.ceil(l.x - x0)); i <= r.x - x0; i++) {
        const t = r.x === l.x ? 0 : (x0 + i - l.x) / (r.x - l.x);
        top[i] = Math.min(top[i], l.y + t * (r.y - l.y));
      }
    });
    return top;
  }

  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    const was = W ? { x: guy.x / W, lx: light.x / W, ly: light.y / H } : null;
    W = w; H = h;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    u = clamp(Math.min(W / 42, H / 15.5), 17, 42);
    const narrow = W < 700;
    const s = Math.min(W * (narrow ? .64 : .6) / wide, H * .3 / tall);
    const x0 = W * (narrow ? .19 : .21) - left0 * s, base = H * .72;
    letters = MARK.map(polys => {
      const ps = polys.map(q => q.map(([x, y]) => ({ x: x0 + x * s, y: base + y * s })));
      const xs = ps.flat().map(p => p.x), l = Math.min(...xs), r = Math.max(...xs);
      const path = new Path2D();
      for (const q of ps) { q.forEach((p, i) => i ? path.lineTo(p.x, p.y) : path.moveTo(p.x, p.y)); path.closePath(); }
      return { ps, path, l, r, hull: hullOf(ps.flat()), top: topOf(ps, l, r) };
    });
    ledge = { x: W - Math.max(u * 3.2, W * .085), y: H * .4 };
    door = W - u * 1.5;
    light = was ? { x: was.lx * W, y: was.ly * H } : { x: W * .62, y: H * .3 };
    if (was) { guy.x = was.x * W; guy.y = H; guy.vy = 0; } else guy.x = W * .08, guy.y = H;
    bits = []; cast();
  }

  // The two rays from the light that graze a letter. Everything between them is in shadow.
  function edges(hull) {
    let a = from(light, hull[0]), b = a, inside = true;
    hull.forEach((p, i) => {
      const d = from(light, p);
      if (cross(d, from(light, hull[(i + 1) % hull.length])) < 0) inside = false;
      if (cross(a, d) < 0) a = d;
      if (cross(b, d) > 0) b = d;
    });
    return inside ? null : [a, b];
  }
  const cast = () => { for (const L of letters) L.edges = edges(L.hull); };

  // Every height the character could stand at, for a given x.
  function surfaces(x) {
    const ys = [H];
    if (x > ledge.x - u * .4) ys.push(ledge.y);
    for (const L of letters) {
      if (x >= L.l && x <= L.r) ys.push(L.top[Math.round(x - L.l)]);
      if (!solid) continue;
      const e = L.edges;
      if (!e) continue;
      for (const d of e) {
        if (Math.abs(d.x) < 1 || Math.abs(d.y / d.x) > MAX_SLOPE) continue;
        const t = (x - light.x) / d.x;
        if (t < 1) continue;
        const y = light.y + t * d.y, below = from(light, { x, y: y + 2 });
        if (cross(e[0], below) >= 0 && cross(below, e[1]) >= 0) ys.push(y);
      }
    }
    return ys;
  }
  const landing = (x, lo, hi) => {
    const ys = surfaces(x).filter(y => y >= lo && y <= hi);
    return ys.length ? Math.min(...ys) : null;
  };

  const did = what => document.querySelector(`[data-did=${what}]`).classList.add('did');

  function move(dt) {
    if (won) return leave(dt);
    const want = (keys.right - keys.left) * u * 7.5;
    guy.vx += (want - guy.vx) * Math.min(1, dt * 14);
    if (want) { guy.face = Math.sign(want); did('walk'); }
    if (keys.jump && guy.grounded) { guy.vy = -Math.sqrt(2 * 62 * 2.3) * u; guy.grounded = false; did('jump'); }
    keys.jump = false;

    const x = guy.x;
    let dx = guy.vx * dt;
    if (guy.grounded) {
      const ahead = landing(clamp(x + dx, u, W - u), guy.y - Math.abs(dx) * 2 - 2, guy.y + Math.abs(dx) * 2 + 2);
      if (ahead !== null && dx) dx *= Math.abs(dx) / Math.hypot(dx, ahead - guy.y);
    }
    guy.x = clamp(x + dx, u, W - u);
    guy.step += Math.abs(guy.x - x);
    const reach = Math.abs(dx) * 2 + 1;
    if (guy.grounded) {
      const y = landing(guy.x, guy.y - reach - u * .3, guy.y + reach + u * .3);
      if (y === null) guy.grounded = false; else { guy.y = y; guy.vy = 0; }
    }
    if (!guy.grounded) {
      const y0 = guy.y;
      guy.vy = Math.min(guy.vy + 62 * u * dt, 30 * u);
      guy.y += guy.vy * dt;
      if (guy.vy >= 0) {
        const y = landing(guy.x, y0 - reach, guy.y);
        if (y !== null) { guy.y = y; guy.vy = 0; guy.grounded = true; }
      }
    }
    if (!won && guy.grounded && guy.y === ledge.y && Math.abs(guy.x - door) < u * .5) finish();
  }

  function finish() {
    won = true; since = 0;
    status.textContent = 'You reached the door.';
    if (still) return;
    for (let i = 0; i < 170; i++) {
      const angle = Math.PI * (.98 + Math.random() * .5), v = u * (8 + Math.random() * 46);
      bits.push({ x: door, y: ledge.y - u, vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, turn: Math.random() * 6, spin: 4 + Math.random() * 8, size: u * (.2 + Math.random() * .16), color: CONFETTI[i % CONFETTI.length], life: 3 + Math.random() * 2.5 });
    }
  }

  // Through the door, then drop back in at the start for another go
  function leave(dt) {
    since += dt;
    guy.x += (door - guy.x) * Math.min(1, dt * 9); guy.vx = 0;
    guy.fade = clamp(1 - (since - .25) * 3, 0, 1);
    if (since < 2.6) return;
    won = false; status.textContent = '';
    Object.assign(guy, { x: W * .08, y: -u * .2, vx: 0, vy: 0, grounded: false, face: 1, fade: 1 });
  }

  // Confetti settles on the letters, the floor and any solid shadow
  function flutter(dt) {
    for (const b of bits) {
      b.life -= dt;
      if (b.rest && landing(b.x, b.y - 1, b.y + 1) !== null) continue;
      b.rest = false;
      const y0 = b.y, drag = Math.exp(-2.6 * dt);
      b.vx *= drag; b.vy = b.vy * drag + 24 * u * dt; b.turn += b.spin * dt;
      b.x += (b.vx + Math.sin(b.turn) * u * 1.2) * dt; b.y += b.vy * dt;
      const y = b.vy > 0 && b.x > 0 && b.x < W ? landing(b.x, y0 - 1, b.y) : null;
      if (y !== null) { b.y = y; b.rest = true; b.vx = b.vy = 0; }
    }
    bits = bits.filter(b => b.life > 0);
  }

  function draw() {
    const glow = c.createRadialGradient(light.x, light.y, 0, light.x, light.y, Math.max(W, H) * .75);
    glow.addColorStop(0, '#c9777a'); glow.addColorStop(.35, '#985058'); glow.addColorStop(1, '#6b343c');
    c.fillStyle = glow; c.fillRect(0, 0, W, H);

    // Shadows: push every edge that faces the light out past the stage. Overlaps get darker.
    const far = (W + H) * 4;
    const out = p => { const d = from(light, p), k = far / (Math.hypot(d.x, d.y) || 1); return [p.x + d.x * k, p.y + d.y * k]; };
    c.fillStyle = solid ? 'rgba(28,8,13,.5)' : 'rgba(28,8,13,.24)';
    for (const L of letters) {
      if (!L.edges) continue;
      c.beginPath();
      for (const q of L.ps) q.forEach((a, i) => {
        const b = q[(i + 1) % q.length];
        if (cross(from(a, b), from(light, a)) <= 0) return;
        c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(...out(b)); c.lineTo(...out(a)); c.closePath();
      });
      c.fill();
    }

    // Ledge and door
    c.fillStyle = '#3b1d21'; c.fillRect(ledge.x, ledge.y, W - ledge.x, u * .5);
    c.fillStyle = '#e2b1ab'; c.fillRect(ledge.x, ledge.y, W - ledge.x, 3);
    const arch = (w, h) => { c.beginPath(); c.moveTo(door - w, ledge.y); c.lineTo(door - w, ledge.y - h + w); c.arc(door, ledge.y - h + w, w, Math.PI, 0); c.lineTo(door + w, ledge.y); c.fill(); };
    c.fillStyle = '#f3d6d1'; arch(u * .86, u * 2.05);
    c.fillStyle = won ? '#fff6d8' : '#1f97a8'; arch(u * .66, u * 1.85);
    if (!won) { c.fillStyle = '#0b3d45'; c.fillRect(door + u * .24, ledge.y - u * .95, u * .16, u * .3); }

    const lit = c.createRadialGradient(light.x, light.y, 0, light.x, light.y, W * .7);
    lit.addColorStop(0, '#ffffff'); lit.addColorStop(1, '#efcdc7');
    c.fillStyle = lit;
    for (const L of letters) c.fill(L.path);

    // The character, from the original sprite: a white block with two eyes and stubby feet
    const w = u * 1.33, h = u * .87, walking = guy.grounded && Math.abs(guy.vx) > u * .5;
    const lift = walking ? Math.sin(guy.step / u * 5) * u * .09 : 0;
    c.save();
    c.globalAlpha = guy.fade;
    c.translate(guy.x, guy.y); c.scale(guy.face, 1);
    c.fillStyle = '#fff';
    c.fillRect(-w / 2, -u, w, h);
    c.fillRect(-w * .4, -u * .14, w * .24, u * .14 - Math.max(0, lift));
    c.fillRect(w * .12, -u * .14, w * .24, u * .14 - Math.max(0, -lift));
    c.fillStyle = '#1b0f10';
    c.fillRect(-w * .22, -u * .84, u * .34, u * .34);
    c.fillRect(w / 2 - u * .34, -u * .84, u * .34, u * .34);
    c.restore();

    for (const b of bits) {
      c.save(); c.globalAlpha = Math.min(1, b.life); c.fillStyle = b.color;
      c.translate(b.x, b.y - (b.rest ? 1.5 : 0));
      if (b.rest) c.fillRect(-b.size / 2, -1.5, b.size, 3);
      else { c.rotate(b.turn * .6); c.scale(1, Math.cos(b.turn)); c.fillRect(-b.size / 2, -b.size * .35, b.size, b.size * .7); }
      c.restore();
    }

    // The firefly
    const halo = c.createRadialGradient(light.x, light.y, 0, light.x, light.y, u * 2.2);
    halo.addColorStop(0, 'rgba(255,244,214,.75)'); halo.addColorStop(1, 'rgba(255,244,214,0)');
    c.fillStyle = halo; c.beginPath(); c.arc(light.x, light.y, u * 2.2, 0, 7); c.fill();
    c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(light.x, light.y, u * (solid ? .34 : .26), 0, 7); c.fill();
    handle.style.left = light.x + 'px'; handle.style.top = light.y + 'px';
  }

  let last = 0, frame = 0, clock = 0;
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (drifting) {
      clock += dt;
      light.x = W * (.62 + .2 * Math.sin(clock * .32)); light.y = H * (.3 + .05 * Math.sin(clock * .7));
    }
    cast();
    for (let i = 0; i < 3; i++) move(dt / 3);
    flutter(dt);
    draw();
    frame = requestAnimationFrame(tick);
  }

  const place = e => {
    const b = stage.getBoundingClientRect();
    light = { x: clamp(e.clientX - b.left, 0, W), y: clamp(e.clientY - b.top, 0, H - 4) };
    drifting = false;
  };
  const start = () => { playing = true; root.classList.add('playing'); };
  const stop = () => { playing = false; keys.left = keys.right = keys.jump = false; root.classList.remove('playing'); };

  // Mouse: move the light, hold to make the shadows solid
  canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && !solid) { place(e); did('light'); } });
  canvas.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.button) return;
    place(e); solid = true; start(); did('solid'); root.classList.add('by-pointer'); canvas.setPointerCapture(e.pointerId);
  });
  for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => { if (e.pointerType !== 'touch') { solid = false; if (t === 'pointerup') place(e); } });

  // Touch: drag the light itself, so swiping anywhere else still scrolls the page
  if (matchMedia('(pointer: coarse)').matches) handle.hidden = false;
  handle.addEventListener('pointerdown', e => { handle.setPointerCapture(e.pointerId); solid = false; drifting = false; });
  handle.addEventListener('pointermove', e => { if (handle.hasPointerCapture(e.pointerId)) place(e); });
  for (const t of ['pointerup', 'pointercancel']) handle.addEventListener(t, () => { solid = true; });
  document.getElementById('play').addEventListener('click', () => { start(); drifting = false; });
  for (const b of document.querySelectorAll('.pad button')) {
    b.addEventListener('pointerdown', e => { e.preventDefault(); keys[b.dataset.k] = true; });
    for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, () => { if (b.dataset.k !== 'jump') keys[b.dataset.k] = false; });
  }

  // Keyboard: letters always work while the hero is on screen. Arrows and space keep
  // scrolling the page until the game has been clicked or focused.
  const MAP = { KeyA: 'left', KeyD: 'right', KeyW: 'jump', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'jump', Space: 'jump' };
  const onScreen = () => hero.getBoundingClientRect().bottom > innerHeight * .3;
  addEventListener('keydown', e => {
    if (e.code === 'Tab') root.classList.remove('by-pointer');
    if (e.metaKey || e.ctrlKey || e.altKey || !onScreen()) return;
    if (e.code === 'Escape') { solid = false; canvas.blur(); return stop(); }
    const el = document.activeElement, free = el === canvas || el === document.body;
    if (!free) return;
    if (playing && e.shiftKey && e.code.startsWith('Arrow')) {
      e.preventDefault(); drifting = false;
      light.x = clamp(light.x + ((e.code === 'ArrowRight') - (e.code === 'ArrowLeft')) * u * .6, 0, W);
      light.y = clamp(light.y + ((e.code === 'ArrowDown') - (e.code === 'ArrowUp')) * u * .6, 0, H - 4);
      return;
    }
    if (playing && e.code === 'Enter') { e.preventDefault(); if (!e.repeat) solid = !solid; drifting = false; return; }
    const k = MAP[e.code];
    if (!k || (!playing && !e.code.startsWith('Key'))) return;
    e.preventDefault();
    if (k !== 'jump') keys[k] = true; else if (!e.repeat) keys.jump = true;
  });
  addEventListener('keyup', e => { const k = MAP[e.code]; if (k && k !== 'jump') keys[k] = false; });
  canvas.addEventListener('focus', start);
  addEventListener('pointerdown', e => { if (!hero.contains(e.target) && !e.target.closest('.pad')) stop(); });
  addEventListener('blur', () => { keys.left = keys.right = false; });

  root.classList.add('js');
  const sizes = new ResizeObserver(layout);
  sizes.observe(stage); layout();
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
  });
  seen.observe(stage);
}

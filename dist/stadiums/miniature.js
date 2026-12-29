// A small orthographic model. Dimensions are in metres, with the pitch centred at (0, 0, 0).
(() => {
  const radians = Math.PI / 180;
  // The gallery may visit every venue. Keep only a few meshes for back-and-forth browsing.
  const models = new Map();
  const { sin, cos, PI } = Math;
  const elevation = 36 * radians;
  const paper = '#f8fbfc';
  const shadow = '#172938';
  const mix = (a, b, amount) => {
    const rgb = hex => parseInt(hex.length === 4 ? hex.slice(1).replace(/./g, '$&$&') : hex.slice(1), 16);
    const x = rgb(a), y = rgb(b);
    const channels = [16, 8, 0].map(n => Math.round(((x >> n) & 255) * (1 - amount) + ((y >> n) & 255) * amount));
    return '#' + channels.map(c => c.toString(16).padStart(2, '0')).join('');
  };
  const tint = (color, strength) => mix(color, strength < 0 ? shadow : paper, Math.abs(strength));
  const interpolate = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  // Each section is a run of precast concrete, seating and (optionally) roof panels.
  // Its inside and outside edges follow the same rounded rectangle at different offsets.
  function model(spec) {
    const {
      shape = 'rounded', tiers = 2, seats = '#2462a3', accent = '#f1ce43',
      facade = '#d6dddf', roof = 'ring', track, lights, detail = 'standard',
      pattern = 'solid', roofColor = '#e3eaec'
    } = spec;
    const { id } = spec;
    const oval = shape === 'oval' || id === 'la-coliseum';
    const split = shape === 'stands';
    const single = ['nicolas-masis','polideportivo-belen','rafael-bolanos','el-labrador'].includes(id);
    const halfLength = track ? 89 : oval ? 70 : 59;
    const halfWidth = track ? 49 : oval ? 48 : 40;
    const radius = track ? 48 : oval ? 40 : shape === 'square' || split ? 2 : 13;
    const run = id === 'la-coliseum' ? 26 : [0, 15, 16, 14][tiers];
    const rise = run * .585;
    const depth = tiers * run;
    const rim = 1.4 + rise * tiers;
    const height = rim + (roof === 'open' ? 1 : 6);
    // Painter's order: turf, terracing, camera-facing façades, trusses, roofs and masts.
    // Each command stores its range of vertices in the shared geometry buffer.
    const points = [], floor = [], bowl = [], walls = [], structure = [], covers = [], extras = [], skyline = [];
    let layer = floor;
    function draw(color, width, ...vertices) {
      const start = points.length / 3 * 2;
      for (const [x, y, z = 0] of vertices) points.push(x, y, z);
      layer.push({ color, width, start, end: start + vertices.length * 2 });
    }
    const face = (color, ...vertices) => draw(color, 0, ...vertices);
    const line = (color, width, ...vertices) => draw(color, width, ...vertices);
    const rect = (color, x, y, w, h, z = 0) => face(color, [x,y,z], [x+w,y,z], [x+w,y+h,z], [x,y+h,z]);
    const corners = [];
    for (let side = 0; side < 4; side++) {
      const a = side * PI / 2;
      const nx = cos(a), ny = sin(a);
      const half = (side % 2 ? halfLength : halfWidth) - radius;
      const edge = (side % 2 ? halfWidth : halfLength) - radius;
      const segments = Math.max(1, Math.round(half / 4));
      for (let j = 0; j < segments; j++) {
        const offset = half * (2 * j / segments - 1);
        corners.push({ x: nx * edge - ny * offset, y: ny * edge + nx * offset, nx, ny, side });
      }
      const arcs = oval || track ? 12 : radius > 2 ? 6 : 3;
      for (let j = 0; j < arcs; j++) {
        const theta = a + PI * j / (2 * arcs);
        corners.push({ x: nx * edge - ny * half, y: ny * edge + nx * half,
          nx: cos(theta), ny: sin(theta), side: side + (j + .5) / arcs });
      }
    }
    const ring = (corner, offset, z = 0) => [
      corner.x + (radius + offset) * corner.nx,
      corner.y + (radius + offset) * corner.ny, z
    ];
    const outline = (offset, z) => corners.map(c => ring(c, offset, z));
    const apron = depth + 10;
    // Soft contact shadow. The slab is left transparent around the model so the
    // same canvas can sit on a white page or a tinted backdrop.
    for (let j = 10; j >= 0; j--) {
      const outlineShadow = outline(apron+j*.75,-2-j*.48).map(([x,y,z])=>[x+2.2,y+1.5,z]);
      face(j > 3 ? '#20364303' : '#20364308',...outlineShadow);
    }
    // Concrete plinth, inset concourse and paving joints.
    face('#a8b6b9', ...outline(apron,-1.7));
    face('#d4dcdb', ...outline(apron,-.6));
    face('#f3f2ea', ...outline(apron,0));
    face('#b6c8c5', ...outline(apron - 1.1,0));
    face('#e0e4df', ...outline(apron - 1.65,0));
    for (const c of corners) line('#bdc9c7', .22, ring(c,depth), ring(c,apron-2));
    for (let j = 5; j > 0; j--) face('#21424a15', ...outline(depth+j*.8,0).map(([x,y])=>[x+1.5,y+2]));
    if (split || shape === 'horseshoe') {
      face('#aac4a1',...outline(depth+.8,0));
      face('#93b77f',...outline(depth-2,0));
      face('#6e966d', ...outline(3.5,0));
      face('#e4e8df', ...outline(2,0));
    }
    face('#327f56', ...outline(0,0));
    if (track) {
      const trackColor = id === 'olympiastadion' ? '#2258AC' : id === 'rommel-fernandez' ? '#799CB3' : '#ba6c55';
      face(trackColor, ...outline(-.7,0));
      for (let lane = 1; lane < 9; lane++) {
        const edge = outline(-.7 - lane * 1.23,0);
        line(tint(trackColor,.59), .22, ...edge, edge[0]);
      }
      face('#34794b', ...outline(-11,0));
    }
    // Regulation 105 × 68 m pitch, striped turf, penalty arcs and goals.
    for (let j = 0; j < 14; j++) rect(j % 2 ? '#59a049' : '#73b755', -52.5 + j * 7.5,-34,7.55,68);
    const markings = (...v) => line('#fcfff1', .51, ...v);
    const arc = (x,y,r,a,b) => Array.from({length:33},(_,j) => [x + r * cos(a + j * (b-a)/32), y + r * sin(a + j * (b-a)/32)]);
    markings([-52.5,-34],[52.5,-34],[52.5,34],[-52.5,34],[-52.5,-34]);
    markings([0,-34],[0,34]);
    markings(...arc(0,0,9.15,0,2*PI));
    rect(paper,-.4,-.4,.8,.8);
    for (const sign of [-1,1]) {
      const end = sign * 52.5;
      for (const [width, inset] of [[20.16,16.5],[9.16,5.5]]) {
        const x = end - sign * inset;
        markings([end,-width],[x,-width],[x,width],[end,width]);
      }
      const penalty = sign * 41.5;
      const angle = sign < 0 ? 0 : PI;
      markings(...arc(penalty,0,9.15,angle-.925,angle+.925));
      rect(paper, penalty-.45,-.45,.9,.9);
      const back = end + 2.4 * sign;
      face('#1c482e66',[end,-3.66],[end,3.66],[back+1,4.66],[back+1,-2.66]);
      face('#f3fff783',[end,-3.66,2.44],[end,3.66,2.44],[back,3.66,1.8],[back,-3.66,1.8]);
      face('#eefaf370',[back,-3.66,1.8],[back,3.66,1.8],[back,3.66],[back,-3.66]);
      for (let j=-3;j<=3;j++) line('#e6f2eb',.13,[end,j,2.44],[back,j,1.8],[back,j]);
      line('#edf8ef',.42,[end,-3.66],[end,-3.66,2.44],[end,3.66,2.44],[end,3.66]);
      for (const side of [-3.66,3.66]) line('#d0ded9',.32,[end,side,2.44],[back,side,1.8],[back,side]);
      for (const side of [-34,34]) {
        line('#faf7cf',.22,[end,side],[end,side,1.7]);
        face('#f6c847',[end,side,1.7],[end+.95,side,1.4],[end,side,1]);
      }
    }
    for (const sign of [-1,1]) {
      const x = sign*12;
      rect('#243942',x-5,-38.6,10,2,0);
      rect('#c2d9dc',x-5,-38.6,10,2,1.7);
      line(seats,.54,[x-5,-36.6,1.7],[x+5,-36.6,1.7]);
    }
    // Cast the silhouette of the roof across the turf and running track.
    const fullRoof = ['ring','canopy','tent'].includes(roof);
    const dist = fullRoof ? height*.93 : roof === 'open' ? height*.39 : height*.78;
    const litEdge = corners.filter(c => c.ny < -.05 && c.nx < .4 || c.nx < -.1 && !split);
    for (let j = 0; j < 2; j++) {
      const edge = litEdge.map(c => ring(c,0));
      const cast = edge.map(([x,y]) => [x + (split ? 0 : dist*.58), y + dist*.66 + j]);
      face(j ? '#14253c0d' : '#112a4246',...edge,...cast.reverse());
    }

    const closed = side => split ? (side === 1 && !single) || side === 3 :
      id === 'cuty-monge' ? side >= 1.9 || side <= .1 :
      shape !== 'horseshoe' || (side >= .24 && side <= 3.76);
    const suite = side => detail === 'bombonera' && side === 3;
    const ends = oval || track ? .435 : .16;
    const covered = side => fullRoof || roof === 'main' && Math.abs(side-3) < ends ||
      roof === 'sides' && Math.abs(side % 2 - 1) < ends;
    const pitch = c => (id === 'camp-nou' ? .86 + .15 * c.nx**2 - .13 * c.ny :
      detail === 'waves' ? 1 + .20 * (c.ny ** 2 - c.nx ** 2) :
      (roof === 'open' || roof === 'main') && !track ? 1 - .16 * (c.ny + 1) : 1);
    const peak = c => {
      const norm = Math.abs(c.x + c.nx * radius) / halfLength;
      if (detail === 'waves') return 4 * cos(norm * PI);
      if (roof === 'tent') return 9 * Math.pow(Math.abs(c.ny)>.6 ? norm : Math.abs(c.y + c.ny*radius)/halfWidth, 2);
      if (detail === 'petals') return 5 * cos(norm * 2 * PI);
      return 0;
    };
    for (let i = 0; i < corners.length; i++) {
      const a = corners[i], b = corners[(i + 1) % corners.length];
      const side = a.side;
      if (!closed(side)) continue;
      const front = (a.nx + b.nx) / 2, right = (a.ny + b.ny) / 2;
      const light = -.65 * front - .75 * right;
      const shade = (base, bias = 0) => tint(base, Math.max(-.85,Math.min(.8,bias + .23 * light)));
      const point = (u, d, z) => interpolate(ring(a,d,z * pitch(a)),ring(b,d,z * pitch(b)),u);
      // A strip can be horizontal, sloped or vertical.
      const strip = (color, d1,z1,d2,z2, lo = 0, hi = 1) =>
        face(color, point(lo,d1,z1),point(hi,d1,z1),point(hi,d2,z2),point(lo,d2,z2));
      const box = suite(side);
      const outer = box ? 7 : depth;
      layer = bowl;
      strip('#aebbb9',0,0,0,1.4);
      strip(i % 4 === 0 ? accent : '#f6f6ee',0,.18,0,1.16,.04,.96);
      if (box) {
        strip(accent,0,1.4,0,rim);
        for (let j = 2; j < rim - 2; j += 3.5) {
          strip('#2d4962',0,j,0,j+2.35,.045,.955);
          strip(seats,0,j-.7,0,j,.035,.965);
        }
      }
      for (let tier = 0; !box && tier < tiers; tier++) {
        const start = tier * run, z = 1.4 + tier * rise;
        const edge = start + run;
        const base = z + (tier ? 1.55 : .2);
        const top = z + rise;
        if (tier) {
          strip('#1c3344',start,z,start,base);
          strip('#eef1ed',start-.7,base-.6,start-.7,base+.3);
          strip('#aab7b7',start-.7,base+.3,start+.45,base+.3);
        }
        const blocks = pattern === 'blocks' && ((i >> 1) + tier) % 3 === 0;
        const stripe = pattern === 'stripes' && i % 2 === 0;
        const baseColor = blocks || stripe || (detail === 'bombonera' && tier === 1) ? accent : seats;
        strip(shade(baseColor,-.21),start,base,edge,top);
        const rows = 7;
        for (let j = 0; j < rows; j++) {
          const u = j / rows, v = (j+.72) / rows;
          const multi = pattern === 'mosaic' && (17*i + 5*j + tier) % 13 < 4;
          const border = pattern === 'bands' && detail !== 'bombonera' && (j === 2 || j === 3);
          const color = border || multi ? accent : baseColor;
          strip(shade(color, .12 - ((i*11+j*7) % 9)/90),start + run*u,base + (top-base)*u,
            start + run*v,base + (top-base)*v);
        }
        if (i % 2 === 0) {
          strip('#c3c8bf',start,base,edge,top,.01,.13);
          if (i % 4 === 0) {
            strip('#273e48',start + run*.56,base+(top-base)*.56, start+run*.8,base+(top-base)*.8,.03,.44);
            line('#d8dcd7',.33,point(.025,start+run*.8,base+(top-base)*.8),point(.45,start+run*.8,base+(top-base)*.8));
          }
        }
        line('#d7dfdc',.52,point(0,edge,top),point(1,edge,top));
        if (covered(side)) {
          strip('#15263830',start,base,edge,top);
          if (tier === tiers-1) strip('#09182e50',start+run*.32,base+(top-base)*.32,edge,top);
        }
      }
      const h = covered(side) ? height : rim + .62;
      // End walls on the discontinuities in the terracing.
      for (const edge of [0,1]) {
        const next = corners[(i + (edge ? 1 : -1) + corners.length) % corners.length].side;
        if (!closed(next) || suite(next)) {
          face(shade(facade,-.2),point(edge,0,0),point(edge,outer,0),point(edge,outer,rim),point(edge,0,1.4));
        }
      }
      const shell = [];
      walls.push({front,right,shell});
      layer = shell;
      if (id === 'akron') {
        strip(shade('#72a546',.02),outer+7,0,outer-1,rim);
        if (i % 6 === 0) strip('#314539',outer+7,0,outer+5,4,.12,.94);
      } else {
        strip(shade(facade,-.09),outer,0,outer,rim+.62);
        strip(shade(facade,-.48),outer,0,outer,2.8);
        strip('#203744',outer,.2,outer,2.75,.15,.85);
        strip(shade(facade,.22),outer,2.75,outer+.8,3.25);
        if (detail === 'containers') {
          const colors = ['#c55843','#e1a822','#4088ac','#435657','#f5e6cd','#ba633b','#2b597d'];
          for (let j = 3.3; j < rim; j += 3.6) {
            const color = colors[(i + Math.round(j / 3.6) * 3) % colors.length];
            strip(shade(color,-.08),outer,j,outer,j+3.25,.03,.97);
            strip(shade(color,-.35),outer,j,outer,j+3.25,.78,.94);
          }
        } else {
          const belts = detail === 'bands' ? 5 : Math.max(1,tiers-1);
          for (let j = 0; j < belts; j++) {
            const z = 4.5 + j * (rim - 4.5) / belts;
            strip(shade('#496678',-.12),outer,z,outer,z+1.8,.06,.94);
            strip(shade(facade,.18),outer,z+1.8,outer+.6,z+2.18);
          }
          if (detail === 'brick') for (let z=3.5; z < rim; z+=1.6)
            line(shade(facade,-.26),.2,point(0,outer,z),point(1,outer,z));
          if (detail === 'bands') {
            for (let j = 0; j < 8; j++) {
              const base = 3.2 + (rim-3.2)*j/8;
              strip(shade(facade,-.18),outer,base,outer,base+1.6);
              strip(shade(facade,.23),outer,base+1.6,outer+.65,base+2.4);
            }
          } else if (detail === 'lattice' || detail === 'cables') {
            strip(shade(facade,-.18),outer,3.8,outer,rim);
            for (const j of [0,1]) line(shade(facade,.32),.64,point(j,outer,3.8),point(1-j,outer,rim));
          } else {
            const count = detail === 'ribbed' ? 5 : detail === 'columns' ? 3 : 1;
            for (let j = 0; j < count; j++) {
              const u = j/count, w = count > 1 ? .13 : .105;
              strip(shade(facade,-.26),outer,0,outer,rim,u,u+w);
              strip(shade(facade,.21),outer,0,outer,rim,u,u+w*.63);
            }
          }
        }
        strip(shade(detail === 'bands' ? facade : seats,-.03),outer,rim-1.05,outer,rim);
        strip(shade(facade,.26),outer,rim,outer,rim+.62);
      }
      if (covered(side)) {
        layer = structure;
        const ridge = (c, d, top) => ring(c,d,h*pitch(c) + peak(c) + top);
        const overhang = roof === 'ring' ? .48 : roof === 'main' || roof === 'sides' ? .18 : .27;
        const inn = outer * overhang;
        const out = outer + 1.9;
        const lift = roof === 'tent' ? 4 : roof === 'canopy' ? 2.8 : 1.2;
        const inside = c => ring(c,inn,h*pitch(c) + (detail === 'waves' ? peak(c)*.5 : 0));
        const eaves = c => ridge(c,out,lift);
        const support = point(0,outer,rim);
        if (roof === 'canopy' || roof === 'tent') {
          layer = shell;
          const skin = roof === 'tent' ? '#382d2d' : facade;
          face(shade(skin,-.23),support,point(1,outer,rim),eaves(b),eaves(a));
          line(shade(skin,.2),.76,support,eaves(a));
          if (roof === 'tent') for (const t of [.25,.7]) {
            line('#e2d5be',.8,interpolate(support,eaves(a),t),interpolate(point(1,outer,rim),eaves(b),t));
          }
          layer = structure;
        }
        line('#839398',.95,support,eaves(a));
        if (i % 2 === 0) line('#647980',.41,point(.85,outer,rim),eaves(a));
        layer = covers;
        const A = inside(a), B = inside(b), C = eaves(b), D = eaves(a);
        const lower = p => [p[0],p[1],p[2]-1.45];
        face('#75888e',A,B,lower(B),lower(A));
        face(shade(roofColor,-.22),C,D,lower(D),lower(C));
        face(tint(roofColor, light * -.07 + (i%2 ? .04 : -.025)),A,B,C,D);
        const seam = roof === 'canopy' ? .21 : .12;
        face(tint(roofColor,-.14),A,B,interpolate(B,C,seam),interpolate(A,D,seam));
        line(tint(roofColor,.62),.55,A,D);
        line(tint(roofColor,-.24),.29,B,C);
        line('#fbfaf3',.48,C,D);
        if (roof === 'tent') {
          for (const u of [.16,.83]) {
            const panel = t => [interpolate(A,D,t),interpolate(B,C,t)];
            face('#504441',...panel(u),...panel(u+.052).reverse());
          }
        }
        if (detail === 'masts' || detail === 'cables') {
          layer = skyline;
          const mast = ridge(a,outer+6, lift + 19);
          if (Math.floor(i*8/corners.length) !== Math.floor((i-1)*8/corners.length)) {
            line('#657982',1.85,D,mast);
            line('#fafafa',1.16,D,mast);
            line('#a3b0b7',.45,A,mast,ring(corners[(i+5)%corners.length],inn,h));
            line('#a3b0b7',.45,mast,ring(corners[(i+corners.length-5)%corners.length],inn,h));
          }
        }
      } else {
        strip('#65797d',outer,rim,outer,rim+.4);
      }
    }
    // Suspension arches. Each pair of cables lands on opposite roof edges.
    if (detail === 'arches') {
      layer = skyline;
      for (const sign of [-1,1]) for (const across of id === 'luz' ? [true,false] : [false]) {
        const half = (across ? halfWidth : halfLength) + depth*(id === 'luz' ? .66 : .24);
        const lateral = (across ? halfLength : halfWidth) + depth*(id === 'luz' ? .66 : .5);
        const locate = (u,v,z) => across ? [sign*v,u,z] : [u,sign*v,z];
        const color = id === 'luz' ? '#ca112d' : paper;
        const crown = id === 'athens-olympic' ? 25 : 15;
        const path = [];
        for (let k = -16; k <= 16; k++) {
          const f = k/16, t = 1-f*f;
          const inset = id === 'luz' ? 0 : 23*(1-t)**2;
          const apex = locate(f*half,lateral + t*5-inset,height + crown*t-1);
          path.push(apex);
          if (k % 2 === 0 && Math.abs(k)<16) {
            line('#92a2aa',.39,locate(f*half,lateral-inset-10,height+1),
              apex,locate(f*half,lateral-inset+4,height+1));
          }
        }
        line(tint(color,-.4),2.65,...path);
        line(color,1.9,...path.map(([x,y,z])=>[x,y,z+.36]));
      }
    }

    // Free-standing elements are sorted around the perimeter at render time.
    function feature(x,y,make) {
      const commands = [];
      layer = commands;
      make();
      extras.push({x,y,commands});
    }
    function block(x,y,z,w,d,h,color) {
      const top = z+h;
      const edges = [[x,y],[x+w,y],[x+w,y+d],[x,y+d]];
      for (let i=0; i<4; i++) {
        const a = edges[i], b = edges[(i+1)%4];
        const side = [];
        walls.push({ front: b[1]-a[1], right: a[0]-b[0], shell: side });
        const before = layer;
        layer = side;
        face(tint(color,[-.19,-.12,-.29,-.1][i]),[...a,z],[...b,z],[...b,top],[...a,top]);
        layer = before;
      }
      face(tint(color,.16),...edges.map(e=>[...e,top]));
    }
    if (detail === 'bombonera') {
      layer = covers;
      const w = halfLength - radius;
      face(seats,[-w,-halfWidth,rim],[w,-halfWidth,rim],[w,-halfWidth-7,rim],[-w,-halfWidth-7,rim]);
      for (let x = -w; x <= w; x+=7.5) line(accent,.48,[x,-halfWidth,rim],[x,-halfWidth-7,rim]);
    }
    if (id === 'la-coliseum') {
      layer = covers;
      const x = halfLength+1;
      for (let k = -6; k <= 6; k++) {
        const post = x - .007*(k*6)**2;
        block(post,k*6-1.4,0,5,2.8,11,facade);
        block(post-.45,k*6-1.4,10,6,7,2.5,'#f3e4cb');
      }
      block(x-1,-4,0,7,8,20,facade);
      block(x-1.5,-4.5,19,8,9,1.4,'#f8e3bf');
      line('#575655',1.7,[x+2,0,20],[x+2,0,25]);
      line('#a47b48',3,[x+2,-2,25],[x+2,2,25]);
    } else if (detail === 'tower') {
      layer = covers;
      const w = id === 'levis' ? 87 : 12;
      // Storeys sit on top of one another so the glass bands read from either side.
      const bottom = id === 'levis' ? 3 : rim + 2;
      const stack = (z,h,color) => block(-w/2,-halfWidth-depth-2,z,w,7,h,color);
      stack(0,bottom,facade);
      for (let z = bottom; z < rim+9; z+=3) {
        stack(z,1.9,'#35505f');
        stack(z+1.9,1.1,facade);
      }
    }
    if (split || id === 'cuty-monge') {
      layer = floor;
      for (const side of [-1,1]) {
        const y = 39*side;
        for (let x = -52; x <= 52; x+=6) line('#b8d1c8',.25,[x,y],[x,y,1.4]);
        line('#e4ece7',.28,[-52,y,1.4],[52,y,1.4]);
        const x = 56*side;
        for (let t = -32; t <= 32; t+=4) line('#88ae9f',.35,[x,t],[x,t,3.5]);
        line('#a2c5b5',.32,[x,-32,3.5],[x,32,3.5]);
        if (single || id === 'cuty-monge') {
          rect('#cddec8',side*14-5,37,10,2);
          rect('#3a556d',side*14-5,37,10,2,1.5);
          line('#a8c3d4',.5,[side*14-5,37,1.5],[side*14+5,37,1.5]);
        }
      }
      const x = -(halfLength+5);
      layer = covers;
      for (const y of [-4,4]) line('#455557',.72,[x,y],[x,y,8]);
      block(x,-6,5,1,12,5,'#293b42');
      line(accent,.62,[x+1,-6,9.6],[x+1,6,9.6]);
    }
    if (lights) {
      for (const sign of [-1,1]) for (const end of [-1,1]) {
        const d = (radius + depth + 2.6) * Math.SQRT1_2;
        const x = (halfLength - radius + d) * end, y = (halfWidth - radius + d)*sign;
        const z = height + (tiers === 1 ? 11 : 7);
        const mast = (offset,u) => [x - offset*sign*.65, y + offset*end*.76,u];
        layer = floor;
        line('#526b704f',1.18,[x,y],[x+4,y+4]);
        feature(x,y,()=>{
          line('#4d666c',1.42,[x,y],[x,y,z-.5]);
          line('#ced6d5',.58,[x-.28,y,z-.5],[x-.28,y]);
          line('#7d9299',.64,mast(-3,z-1),[x,y,z-4],mast(3,z-1));
          face('#2f464c',mast(-4,z-1),mast(4,z-1),mast(4,z+3.6),mast(-4,z+3.6));
          for (let j=0; j<3; j++) for(let k=0;k<5;k++) {
            const a = -3.6 + k*1.48, h = z-.62+j*1.4;
            face(j===2?'#fafbef':'#e0e5da',mast(a,h),mast(a+1.16,h),mast(a+1.16,h+1),mast(a,h+1));
          }
          line('#889aa1',.38,mast(-4,z+3.6),mast(4,z+3.6));
        });
      }
    }
    // A few small trees and their shadows give a sense of scale.
    const treeCount = split ? 14 : 9;
    for (let j = 0; j < treeCount; j++) {
      const i = Math.round((j+.28)*corners.length/treeCount) % corners.length;
      const c = corners[i];
      if (id === 'akron' || detail === 'tower' && c.side === 3) continue;
      for (let k = 0; k < (j%3 === 0 ? 2 : 1); k++) {
        const [px,py] = ring(c,depth+5.9);
        const x = px - c.ny*k*4.7, y = py + c.nx*k*4.7;
        const r = 1.8 + ((i+3*k)%8)*.15;
        layer = floor;
        face('#2146372e',...arc(x+r*.62,y+r*.65,r*1.17,0,PI*2));
        feature(x,y,()=>{
          line('#795e49',.55,[x,y],[x,y,r*1.65]);
          const foliage = j%2 ? '#72a462' : '#559367';
          const base = [x,y,r*.95], apex = [x-r*.12,y-r*.14,r*3.2];
          const outline = t => [x+r*cos(t),y+r*sin(t),r*1.87];
          for(let n=0;n<8;n++) {
            const a = outline(n*PI/4), b=outline((n+1)*PI/4);
            face(tint(foliage,-.38),a,b,base);
          }
          for(let n=0;n<8;n++) {
            const a = outline(n*PI/4), b=outline((n+1)*PI/4);
            face(tint(foliage,-.22*sin((n+1)*PI/4)),a,b,apex);
          }
        });
      }
    }
    // The extrema of an orbit are known analytically. Frame once, including the
    // tips of the floodlights, to keep scale and centre steady during a drag.
    let span = 0, above = 0, below = 0;
    for (let i = 0; i < points.length; i+=3) {
      const radius = Math.hypot(points[i],points[i+1]);
      const y = radius*sin(elevation), z = points[i+2]*cos(elevation);
      span = Math.max(span,radius);
      above = Math.max(above,y+z);
      below = Math.max(below,y-z);
    }
    return { span, above, below, floor, bowl, walls, structure, covers, extras, skyline,
      points: new Float32Array(points), projected: new Float32Array(points.length / 3 * 2) };
  }

  window.drawMiniature = function drawMiniature(canvas, spec = {}, angleDegrees = 0) {
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    if (!ctx || !width || !height) return;
    if (!models.has(spec)) {
      if (models.size >= 4) models.delete(models.keys().next().value);
      models.set(spec, model(spec));
    }
    const mesh = models.get(spec);
    const az = ((spec.spin || 0) + angleDegrees - 29) * radians;
    const sx = cos(az), sy = sin(az), dx = -sy, dy = sx;
    const c = cos(elevation), s = sin(elevation);
    const scale = Math.min(width / (2 * mesh.span + 8), height / (mesh.above + mesh.below + 8));
    ctx.save();
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,width,height);
    ctx.translate(width / 2,height / 2 + (mesh.above - mesh.below)*.5*scale);
    ctx.scale(scale,scale);
    const data = mesh.projected;
    for (let i = 0, j = 0; i < mesh.points.length; i += 3) {
      const x = mesh.points[i], y = mesh.points[i+1], z = mesh.points[i+2];
      data[j++] = x*sx + y*sy;
      data[j++] = (x*dx+y*dy)*s-z*c;
    }
    function paint(commands) {
      for (const {color,width,start,end} of commands) {
        ctx.beginPath();
        for (let i = start; i < end; i+=2) ctx.lineTo(data[i],data[i+1]);
        if (width) {
          ctx.lineWidth = width;
          ctx.strokeStyle = color;
          ctx.stroke();
        } else {
          ctx.closePath();
          ctx.fillStyle = color;
          ctx.fill();
        }
      }
    }
    paint(mesh.floor);
    const depth = item => item.x*dx + item.y*dy;
    mesh.extras.sort((a,b) => depth(a)-depth(b));
    for (const item of mesh.extras) if (depth(item)<0) paint(item.commands);
    paint(mesh.bowl);
    for (const {front,right,shell} of mesh.walls) if (front * dx + right * dy > 0) paint(shell);
    paint(mesh.structure);
    paint(mesh.covers);
    paint(mesh.skyline);
    for (const item of mesh.extras) if (depth(item)>=0) paint(item.commands);
    ctx.restore();
  };
})();

// Utrecht • hoekpand met twee topgevels, een hoektoren en een hof.
// RD in meters, alle bouwpeilen in NAP tot de laatste translatie.
import {
  Manifold, box, prism, rect, hull, ring3, union, downFaces, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000012229";
const sources = [
  "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136408.68,455592.37,136608.68,455792.37,EPSG:28992",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136408.68,455592.37,136608.68,455792.37&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136408.68,455592.37,136608.68,455792.37&WIDTH=400&HEIGHT=400",
  "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136408.68,455592.37,136608.68,455792.37&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
  "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000012229",
];

// BAG via PDOK, RD-ring zonder dubbel sluitpunt. De nummers verwijzen naar
// de eerste hoek op de regel. Ook de inspringende hoeken horen bij dit pand.
const rd = [
  [136472.775, 455674.323], [136472.916, 455674.028], [136448.472, 455661.72], // 0
  [136450.719, 455657.461], [136452.49, 455654.101], [136458.617, 455657.277], // 3
  [136468.928, 455662.562], [136476.668, 455666.01], [136476.414, 455666.524], // 6
  [136480.147, 455668.283], [136481.919, 455665.291], [136482.38, 455665.589], // 9
  [136483.079, 455666.058], [136484.166, 455666.788], [136488.649, 455669.797], // 12
  [136488.31, 455670.302], [136491.11, 455671.997], [136491.355, 455671.56], // 15
  [136491.604, 455671.699], [136491.675, 455671.572], [136496.783, 455674.427], // 18
  [136496.89, 455674.235], [136500, 455675.973], [136503.205, 455677.765], // 21
  [136503.098, 455677.957], [136511.689, 455682.76], [136511.743, 455682.664], // 24
  [136513.396, 455681.903], [136514.897, 455682.773], [136515.475, 455683.728], // 27
  [136515.74, 455684.167], [136515.106, 455685.856], [136513.44, 455686.572], // 30
  [136513.337, 455686.533], [136508.837, 455698.09], [136509.35, 455698.29], // 33
  [136508.689, 455699.988], [136506.893, 455704.601], [136506.252, 455706.248], // 36
  [136505.739, 455706.048], [136500.115, 455720.491], [136500, 455720.447], // 39
  [136495.513, 455718.724], [136495.474, 455718.827], [136492.579, 455717.715], // 42
  [136492.618, 455717.612], [136491.965, 455717.361], [136489.198, 455716.298], // 45
  [136488.567, 455716.056], [136488.606, 455715.954], [136487.54, 455715.544], // 48
  [136487.208, 455716.48], [136486.566, 455718.286], [136485.863, 455718.036], // 51
  [136486.17, 455717.151], [136486.29, 455716.806], [136491.159, 455703.354], // 54
  [136490.482, 455701.807], [136471.216, 455695.196], [136474.527, 455687.867], // 57
  [136473.685, 455690.815], [136476.516, 455691.889], [136476.959, 455690.69], // 60
  [136477.548, 455690.866], [136478.923, 455690.658], [136478.967, 455690.18], // 63
  [136479.491, 455690.2], [136479.479, 455690.508], [136480.384, 455690.816], // 66
  [136480.604, 455690.174], [136480.371, 455689.79], [136480.764, 455689.552], // 69
  [136480.917, 455689.804], [136481.741, 455689.567], [136481.855, 455689.188], // 72
  [136482.29, 455689.319], [136482.204, 455689.603], [136482.638, 455689.944], // 75
  [136482.968, 455689.753], [136483.196, 455690.148], [136482.879, 455690.331], // 78
  [136482.841, 455690.444], [136485.878, 455691.466], [136486.096, 455690.824], // 81
  [136486.721, 455691.036], [136486.503, 455691.678], [136489.439, 455692.675], // 84
  [136489.657, 455692.033], [136490.201, 455692.217], [136489.983, 455692.859], // 87
  [136493.301, 455693.986], [136493.985, 455693.692], [136497.823, 455683.818], // 90
  [136494.175, 455681.744], [136493.611, 455682.693], [136494.669, 455683.303], // 93
  [136491.268, 455689.238], [136483.898, 455685.044], [136487.311, 455679.179], // 96
  [136490.99, 455681.234], [136491.547, 455680.254], [136487.736, 455678.14], // 99
  [136485.151, 455676.706], [136482.911, 455675.463], [136483.721, 455674.052], // 102
  [136480.578, 455671.857], [136481.3, 455670.35], [136481.099, 455670.236], // 105
  [136480.019, 455669.625], [136479.046, 455669.075], [136476.262, 455675.034], // 108
  [136477.572, 455675.662], [136478.275, 455675.999], [136478.5, 455676.107], // 111
  [136474.588, 455682.811], [136469.887, 455680.571], [136472.153, 455675.669], // 114
];
const origin = rd[22];
const direction = ([x,y], [u,v]) => Math.atan2(v-y, u-x);
const angle = direction(rd[24], rd[25]);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const [c,s] = xAxis;
const p = rd.map(([x,y]) => {
  const dx = x-origin[0], dy = y-origin[1];
  return [dx*c+dy*s, dy*c-dx*s];
});
const base = 2.34;
const frame = (a, rad) => {
  const u = Math.cos(rad), v = Math.sin(rad);
  return {
    at: (x,y) => [a[0]+u*x-v*y, a[1]+v*x+u*y],
    put: m => m.rotate([0,0,rad*180/Math.PI]).translate([...a,0]),
  };
};
const edge = (i,j) => frame(p[i], direction(p[i],p[j]));
// u = afstand dwars op de lange straatwand (buiten positief), v = langs die wand.
const east = frame(p[33], direction(p[33],p[40])-Math.PI/2);
const court = edge(81,90);
const roofs = [], relief = [], cuts = [];

// De twee smalle muureinden verbreden tot minimaal 0,95 m. De scherpe
// driehoek bij 59 krijgt een stomp uiteinde met hetzelfde hart.
const outline = p.slice();
outline[52] = east.at(-13.31,39.30);
outline[53] = east.at(-14.29,39.32);
outline[50] = east.at(-13.39,36.39);
outline[51] = east.at(-13.36,37.39);
outline[54] = east.at(-14.31,38.39);
outline[55] = east.at(-14.32,38.02);
outline.splice(59,2, [-16.91,22.86], [-15.95,22.77], [-15.47,25.76]);
const footprint = prism(outline,base,33);
roofs.push(box(-54,-3,base-1,24,45,5.86));

// Een kap is de doorsnede van een prisma met de halfruimtes z <= ax+by+d.
// Kapmaten uit de nokken, goten en kilpunten van 3D BAG LoD2.2 (TU Delft,
// 3DGI, CC BY 4.0), getoetst aan AHN en de PDOK-orthofoto.
function cap(poly, top, ...planes) {
  let m = prism(poly,base-1,top);
  for (const [a,b,d] of planes) {
    const n = Math.hypot(a,b,1);
    m = m.trimByPlane([a/n,b/n,-1/n],-d/n);
  }
  return m;
}
function saddle(poly, y, z, front, back) {
  return cap(poly,z,[0,front,z-y*front],[0,-back,z+y*back]);
}

// Straatvleugel en dwarskap. De buitenste dakvoet volgt de knik om de hoek.
const ridge = 24.70;
const frontSlope = [0,1.79,ridge-4.02*1.79];
roofs.push(
  cap([[-9.57,-0.2],[16.27,-0.2],[16.73,2.7],[13.01,4.02],
       [6.22,4.02],[4.12,8.07],[-9.57,8.07]],ridge,
      frontSlope,[0,-1.78,ridge+4.02*1.78]),
  cap(rect(-3.64,-0.1,3.72,4.13),ridge,[1.78,0,24.61],[-1.78,0,24.79]),
  cap([[-12.25,0.27],[-9.35,0.27],[-9.35,8.05],[-12.56,8.05]],17.19),
  box(-9.36,3.38,20,-8.25,4.64,25.84),
);

// Afgeknot schilddak. Het achterste dak is smaller en hoger. De twee
// binnenste schuine vlakken ontmoeten elkaar naast de korte dwarsvleugel.
const sideTop = 24.73;
const street = [-1.665,0,18.05];
const backHip = [0,-1.645,sideTop+32.34*1.645];
const longRoof = union([
  cap(rect(-13.1,-4.2,0.1,24.26),sideTop, street,
      [1.68,0,sideTop+10.54*1.68],[0,-1.67,sideTop+22.1*1.67]),
  cap(rect(-12.4,21.5,0.1,36.7),sideTop,street,backHip,
      [1.67,0,sideTop+8.39*1.67]),
  cap(rect(-4.2,12.32,0.7,21.03),24.83,
      [0,1.58,24.83-16.72*1.58],[0,-1.58,24.83+16.72*1.58]),
]);
// Het centrale platte veld ligt tussen twee opstaande dakranden.
const side = east.put(longRoof).intersect(
  cap(rect(0,-2,23,42),31,frontSlope)
).subtract(east.put(box(-9.62,1.74,24.29,-4.94,19.65,27)));
roofs.push(side,
  east.put(box(-15.6,2.85,base-1,-12.84,16.9,16.73)),
  east.put(box(-15.6,16.9,base-1,-12.84,21.93,17.29)),
  east.put(box(-14.9,22.3,base-1,-11.9,39.6,8.78)),
);
// Daklichten in twee verschillende groepen en een opbouw aan de sprong.
for (const v of [3.61,7.29,10.97,14.65,18.33]) {
  roofs.push(east.put(saddle(rect(-6.85,v-1.09,-5.04,v+1.09),v,25.12,0.66,0.66)));
}
for (const u of [-7.34,-5.27]) {
  for (const v of [26.45,28.7,30.95]) {
    roofs.push(east.put(saddle(rect(u-0.64,v-0.79,u+0.64,v+0.79),v,25.24,0.53,0.53)));
  }
}
roofs.push(east.put(box(-9.09,19.22,23,-7.77,20.6,25.51)));

// Binnenhof. De lage verbindingsgang, het ondiepe zadeldak van het
// voorgebouw en de kap met een afgeschuind uiteinde liggen los van elkaar.
roofs.push(
  saddle(rect(-9.9,7.82,-0.9,16.03),12.36,7.32,0.235,0.24),
  court.put(cap(rect(-9.85,-1.2,14.63,9.85),8.43,[0.024,0,8.08])),
  court.put(cap(rect(-0.2,-0.2,11.44,6.53),22.78,
      [0,1.67,17.22],[0,-1.71,28.47],[1.68,0,17.61])),
  court.put(box(-0.29,-0.12,base-1,1.07,6.41,17.75)),
  court.put(saddle(rect(-5.52,-1.8,0.7,6.56),3.49,16.71,1.79,1.87)),
  court.put(box(-9.91,3,base-1,-3.39,9.2,10.46)),
  court.put(box(8.82,2.64,19,10.15,3.97,23.36)),
);
// Steunberen op de binnenplaats, met een schuin aflopende afdekking.
for (const x of [3.53,7.23]) {
  relief.push(court.put(cap(rect(x-0.48,-0.7,x+0.48,0.52),17.28,[0,1.36,17.26]))
    .intersect(box(-10,18,base,4,23,20)));
}

// Westwaarts neemt de hoogte in drie sprongen af. De lange pannenkap
// loopt iets scheef t.o.v. de voorgevel. Haar twee gootpeilen verschillen.
const west = frame([-44.62,8.58],Math.atan2(-1,18.52));
roofs.push(
  box(-53,3.06,base-1,-42,13.3,9.19),
  west.put(saddle([[-0.51,-5.3],[19.63,-5.3],[19.63,4.7],[0.33,4.7]],0,16.62,1.29,1.38)),
  cap([[-25.51,2.5],[-21.08,2.5],[-20.67,11.42],[-24.84,11.42]],12.31,
      [-1.36,0,12.31-22.84*1.36]),
  cap([[-24.9,10.26],[-18.4,10.26],[-18.4,19],[-24.36,19]],11.86,
      [0.83,0,11.86+21.96*0.83],[-0.98,0,11.86-21.96*0.98]),
  edge(10,14).put(cap(rect(-1.25,-0.21,9.51,8.43),12.59,
      [0,1.1,9.74],[0,-1.28,15.9],[1.26,0,9.51])),
);

// Gevelgereedschap. In ieder gevelstelsel is +y naar binnen gericht.
// Bij een boog zakt het plafond naar achteren, ook bij het bovenlicht.
// De tweede sponning is een ondiepe stap in het metselwerk.
function light(f,x,w,lo,hi,rise=0.36,depth=0.38,rebate=true) {
  function opening(width,sill,head,d) {
    const profile = y => {
      const z = head-1.28*y, h = width/2;
      const arc = Array.from({length:9},(_,i) => {
        const a = i*Math.PI/8;
        return [x+h*Math.cos(a),y,z+rise*(Math.sin(a)-1)];
      });
      return [[x-h,y,sill],[x+h,y,sill],...arc];
    };
    return f.put(hull([...profile(-0.54),...profile(d)]));
  }
  if (rebate) cuts.push(opening(w,lo,hi,0.16));
  const lip = rebate ? 0.145 : 0;
  cuts.push(opening(w-2*lip,lo+lip,hi-lip,depth));
}
function course(f,x0,x1,z,depth=0.27,height=0.96) {
  const section = x => [[x,0.23,z-height],[x,0,z-height],
    [x,-depth,z-height+depth*1.35],[x,-depth,z],[x,0.23,z]];
  relief.push(f.put(hull([...section(x0),...section(x1)])));
}
function pier(f,x,w,z0,z1,d=0.32) {
  relief.push(f.put(box(x-w/2,-d,z0,x+w/2,0.25,z1)));
}
function roundel(f,x,z,r) {
  const ring = y => Array.from({length:24},(_,i) => {
    const a = i*Math.PI/12;
    return [x+(r-1.18*y)*Math.cos(a),y,z+(r-1.18*y)*Math.sin(a)];
  });
  cuts.push(f.put(hull([...ring(-0.42),...ring(0.39)])));
}
function bays(f,centres,span=1.63) {
  for (const x of centres) {
    light(f,x,span+0.07,4.14,7.56,0.65);
    light(f,x,span,8.85,12.41);
    light(f,x,span-0.09,13.66,16.58,0.21);
  }
}
function cornices(f,a,b) {
  course(f,a,b,4.02,0.18,1.02);
  course(f,a,b,8.73,0.24);
  course(f,a,b,13.57,0.19);
  course(f,a,b,17.92,0.39,1.16);
}
const front = frame([0,0.22],0);
const right = (u,v=0) => frame(east.at(u,v),direction(p[33],p[40]));
bays(front,[-8.06,-5.24,5.25,8.06,10.87]);
cornices(front,-9.41,-3.56);
cornices(front,3.67,13.56);
const flank = right(0);
const near = [1.52,4.62,7.72,10.82];
const far = [22.49,25.59,28.69,31.79,34.89];
bays(flank,[...near,...far],1.74);
cornices(flank,0,12.41);
cornices(flank,20.93,36.43);

// Twee verschillende risalieten. Een diepe poortnis, dagkanten, een
// uitkragende booglijst, gekoppelde vensters en een ronde zolderopening.
// De schuine dekstenen staan boven de dakvlakken.
function topGevel(f,half,portal) {
  const pitch = 6.72/half;
  const gable = (depth,back,peak) => cap(rect(-half,-depth,half,back),peak,
      [pitch,0,peak],[-pitch,0,peak]);
  relief.push(f.put(gable(0.04,1.07,25.34)
    .intersect(box(-5,-1,base,5,2,27))));
  for (const sign of [-1,1]) {
    const section = y => [-0.04,half].flatMap(t => {
      const z = 25.49-pitch*t;
      return [[sign*t,y,z],[sign*t,y,z-1.16-1.39*y]];
    });
    relief.push(f.put(hull([...section(-0.34),...section(0.25)])));
    pier(f,sign*(half-0.49),0.98,base,18.42,0.31);
    course(f,sign*(half-0.49)-0.48,sign*(half-0.49)+0.48,18.61,0.43,1.38);
  }
  const span = portal ? 1.65 : 1.86;
  for (const z of [8.74,13.59,17.95]) course(f,-half,half,z,0.28);
  if (portal) {
    // De diepe, gesloten doorgang krijgt een brede buitenboog.
    const arch = y => [[-2.27,y,base],[2.27,y,base],
      ...Array.from({length:13},(_,i) => [2.27*Math.cos(i*Math.PI/12),
        y,6.51+1.79*Math.sin(i*Math.PI/12)])];
    relief.push(f.put(hull([...arch(-0.41),...arch(0.13)])));
    light(f,0,3.36,3.07,7.66,1.37,0.26);
    for (const x of [-0.955,0.955]) light(f,x,0.97,3.31,6.38,0,0.51,false);
    course(f,-2.36,-1.34,6.56,0.51);
    course(f,1.34,2.36,6.56,0.51);
  } else {
    for (const x of [-2.45,0,2.45]) light(f,x,1.5,4.08,7.55,0.68);
    course(f,-half,half,3.96,0.21);
  }
  for (const x of [-1,1]) {
    light(f,x*span,1.78,8.94,12.4,0.76);
    light(f,x*span,1.67,13.74,16.63,0.48);
    light(f,x*0.99,1.06,18.16,20.69,0.49,0.37,false);
  }
  roundel(f,0,22.07,0.81);
}
topGevel(frame([0.055,0],0),3.61,true);
topGevel(right(0.55,16.67),4.27,false);

// Elke dakkapel heeft een eigen zadel en een terugliggend raam.
// De wangen steken in de hoofdkap, zonder horizontale onderkant.
function dormer(f,x,foot,width=1.66) {
  const peak = foot+3.01;
  const m = cap(rect(x-width/2,0,x+width/2,2.03),peak,
      [1.01,0,peak-1.01*x],[-1.01,0,peak+1.01*x])
    .intersect(box(x-1.4,-1,foot-1.48,x+1.4,3,peak+1));
  relief.push(f.put(m));
  light(f,x,0.99,foot+0.19,foot+2.06,0.22,0.32,false);
}
for (const x of [-8.06,-5.24,5.25,8.06,10.87]) dormer(frame([0,0.66],0),x,18.84);
for (const x of [...near,...far]) dormer(right(-0.42),x,18.77);
const inside = frame(east.at(-12.02,0),direction(p[40],p[33]));
for (const x of [-28.43,-33.16]) dormer(inside,x,18.72,2.09);

// De acht zijden van de toren volgen de geknikte BAG-hoek. De kroon
// sluit aan op de bovenste meetpunten, met een geknikte achtkante spits.
const oct = [26,27,28,30,31,32].map(i=>p[i]).concat([[15.12,3.08],[13.62,2.04]]);
const centre = [15.74,0.81];
const ring = (factor,z) => ring3(oct.map(pt=>pt.map((a,i)=>centre[i]+(a-centre[i])*factor)),z);
function drum(profile) {
  for (let i=1;i<profile.length;i++) {
    relief.push(hull([...ring(...profile[i-1]),...ring(...profile[i])]));
  }
}
roofs.push(prism(oct,base-1,25.86));
for (const z of [4.05,8.79,13.59,17.96,22.64]) {
  drum([[0.97,z-1.16],[1.098,z-0.62],[1.098,z]]);
}
drum([[0.98,24.77],[1.14,25.42],[1.14,25.98],[0.88,26.67],[0.31,29.67]]);
for (let i=0;i<8;i++) {
  const a = oct[i], b = oct[(i+1)%8];
  const face = frame(a,direction(a,b));
  const x = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  for (const [low,high] of [[4.39,7.5],[9.1,12.39],[13.85,16.67],[18.22,21.42],[22.87,24.72]]) {
    if (i<5 || low>22) light(face,x,0.96,low,high,0.45,0.34,false);
  }
}

// Kopgevel, hofgevels en de lagere gebouwen. De gemeenschappelijke
// muren langs de buurpanden blijven blind.
const end = edge(40,42);
bays(end,[1.52,4.52,7.53,10.53],1.61);
cornices(end,0.07,12.24);
const rear = frame(east.at(-12.4,36.37),direction(p[40],p[33]));
for (const x of [1.59,4.67,7.75,10.83]) {
  light(rear,x,1.58,9.37,12.52);
  light(rear,x,1.58,13.69,16.76);
}
const inner = edge(91,92);
for (const x of [1.97,5.22,8.47]) {
  light(inner,x,1.69,4.1,7.54,0.68);
  light(inner,x,1.63,8.92,12.43);
  light(inner,x,1.49,13.64,16.05,0.18);
}
const rearFront = edge(92,93);
for (const x of [1.61,4.69,7.77,10.85,13.02]) {
  light(rearFront,x,1.25,8.91,12.34);
  light(rearFront,x,1.25,13.67,16.51);
}
for (const x of [1.69,5.38,9.11]) {
  light(court,x,1.96,4.59,8.71,0.94);
  light(court,x,1.96,10.13,15.78,1.03);
}
course(court,0.19,10.83,17.13);
for (const x of [1.56,4.25,6.94]) light(edge(96,97),x,1.49,3.55,5.99,0.23);
for (const x of [1.84,4.81]) light(edge(95,96),x,1.63,3.61,6.07,0.4);
const back = edge(57,58);
for (const x of [1.88,5.12,8.36,11.6,14.84,18.08]) light(back,x,1.73,3.74,7.31,0.63);
const gallery = frame(court.at(11.44,6.53),direction(p[90],p[81]));
for (const x of [1.87,5.52,9.17]) light(gallery,x,2.01,9.35,15.92,1.05);
course(gallery,0.21,11.31,17.24);
const passage = edge(55,56);
for (const x of [3.74,6.99,10.24,13.22]) light(passage,x,1.79,3.8,7.76,0.78);
const returnWall = frame([-12.56,8.05],direction([-12.56,8.05],[-12.25,0.27]));
for (const x of [1.84,5.64]) light(returnWall,x,1.71,13.26,16.28);
for (const x of [1.48,4.35]) {
  light(edge(1,2),x,1.5,3.74,6.83,0.63);
  light(edge(1,2),x,1.31,7.88,10.14);
}
const link = edge(15,16);
for (const z of [4.1,8.89,13.53]) light(link,1.72,1.49,z,z+2.81);
// Kleine toegang in de terugliggende, plat afgedekte verbinding.
const gate = edge(8,9);
light(gate,1.96,2.13,2.96,7.56,0.98);
light(gate,1.96,1.57,8.63,10.96,0.26);
const small = edge(10,14);
for (const x of [1.49,4.17,6.85]) {
  light(small,x,1.43,x<2?3.11:3.72,6.39,0.48);
  light(small,x,1.41,7.38,9.39,0.19);
}
const lowWing = edge(5,6);
for (const x of [1.52,4.68,7.84,10.94,14.17,17.36]) {
  const f = x<12 ? lowWing : edge(6,7);
  const a = x<12 ? x : x-11.57;
  light(f,a,1.58,3.58,6.79,0.72);
  light(f,a,1.38,7.73,9.46,0.25);
}
course(lowWing,0.13,11.57,10.51);
course(edge(6,7),0,8.37,10.45);
for (const x of [1.66,4.94]) {
  light(edge(113,114),x,1.62,3.81,7.64,0.67);
  light(edge(115,116),x,1.62,3.81,7.64,0.67);
}

const body = union(roofs).intersect(footprint);
// Eerst alle bouwdelen versmelten. Herbouw op de float32-coördinaten
// van de beide exportformaten om samenvallende naadpunten op te ruimen.
const rough = union([body,...relief]).subtract(union(cuts)).asOriginal().simplify(0.004)
  .translate([0,0,-base]);
// Rond af op 0,1 mm in werkelijkheid om afrondingsverschil langs de toren te vermijden.
const solid = new Manifold(rough.warp(v => {
  for (let i=0;i<3;i++) v[i] = Math.round(v[i]*10000)/10000;
}).getMesh()).asOriginal().simplify(0.002);
if (solid.status() !== "NoError" || solid.genus() !== 0) throw Error("Ongeldige buitenschil");
const down = downFaces(solid,0);
if (down.length) throw Error("Overhang boven 45° " + JSON.stringify(down));
if (solid.decompose().length !== 1) throw Error("Los bouwdeel");

await writeLandmark({
  slug, base: 0,
  nodes: [["building:hoekpand-met-hoektoren",solid]],
  catalog: {
    name: "Onderwijsgebouw met hoektoren (Utrecht)",
    origin, xAxis,
    groundOffsetMetres: -0.2,
    groundSamplePoints: [[-42,2.4],[-38,2.4],[-8,-1.7],[10,-1.3],[20,13.37],[21.87,28.25]],
    replacesBuildings: ["NL.IMBAG.Pand.0344100000012229"],
    description: "De oorsprong ligt bij het midden van de zuidoostelijke topgevel. +X volgt de voorgevel naar de achtkantige hoektoren en +Y wijst naar de hof. Twee dwarskappen doorbreken het steile straatdak. Achter de hoge vleugels liggen een korte schildkap, een laag hofgebouw en een verspringende reeks pannendaken. De kozijnen, boogpoort en torenbekroning zijn benaderingen. Fijn maaswerk en losse ornamenten ontbreken.",
    realWorld: {
      bouwjaarBAG: 1650,
      grondvlakBAGM2: 1300.68,
      modelbasisNAP: base,
      straatpeilNAP: 3.03,
      gootStraatNAP: 18.05,
      nokVoorvleugelNAP: ridge,
      platDakNAP: 24.29,
      nokAchtervleugelNAP: sideTop,
      nokHofvleugelNAP: 22.78,
      nokWestvleugelNAP: 16.62,
      torenkroonNAP: 25.98,
      geschatteSpitsNAP: 29.67,
    },
    showcase: { place: "Utrecht", category: "stadspand", added: "2026-12-16" },
    sources,
  },
});

// Woon- en winkelblok Vredenburg, Utrecht. Afstanden in m, hoogten in m NAP.
// node scripts/generate-pand-0344100000136388.mjs [--out reproduce]
import { Manifold, prism, hull, union, downFaces, writeLandmark } from "./efteling-kit.mjs";

const slug = "pand-0344100000136388";
const origin = [136285, 456078];
const ground = 3.65, embed = 0.20;
const z = nap => nap - ground + embed;

// Open meetgegevens van BAG / Kadaster, AHN en PDOK Luchtfoto.
// Dakreferenties van 3DBAG (3D Geoinformation Research Group, TU Delft
// en 3DGI). De vijf bijbehorende bron-URL's staan in de catalogus.
// BAG / Kadaster, pand 0344100000136388. RD minus [136200,456000].
// Begin midden op de westzijde. Ook de neggen van de erkers blijven staan.
const outline = [[64.328,65.15], [65.193,65.644], [66.728,62.954], [65.849,62.452],
  [67.918,58.859], [68.783,59.352], [70.321,56.656], [69.438,56.152],
  [72.045,51.623], [72.911,52.117], [77.884,43.401], [84.3,47.059],
  [84.795,46.19], [91.762,50.168], [91.269,51.032], [103.855,58.207],
  [104.349,57.34], [111.315,61.328], [110.828,62.183], [117.187,65.808],
  [116.976,73.148], [117.954,73.176], [117.735,81.202], [116.746,81.174],
  [116.546,88.134], [117.54,88.163], [117.312,96.188], [116.315,96.159],
  [116.1,103.666], [116.016,106.58], [113.66,106.331], [106.212,105.545],
  [106.109,106.52], [98.116,105.676], [98.219,104.702], [91.273,103.969],
  [91.169,104.96], [83.207,104.114], [83.311,103.129], [76.376,102.398],
  [76.272,103.372], [68.285,102.531], [68.388,101.555], [61.444,100.823],
  [61.341,101.8], [53.359,100.944], [53.461,99.981], [46.048,99.199],
  [55.186,83.184], [54.312,82.685], [57.136,77.743], [58.007,78.24],
  [59.542,75.549], [58.662,75.047], [60.735,71.451], [61.599,71.944],
  [63.134,69.254], [62.255,68.753]];
const direction = ([x,y], [u,v]) => {
  const l = Math.hypot(u-x, v-y);
  return [(u-x)/l, (v-y)/l];
};
const xAxis = direction(outline[47], outline[29]); // noordelijke gevellijn
const [cx,cy] = xAxis;
function local([x,y]) {
  const dx = x + 136200 - origin[0], dy = y + 456000 - origin[1];
  return [dx*cx + dy*cy, dy*cx - dx*cy];
}
const bag = outline.map(local);

// Elk gevelstelsel loopt van links naar rechts gezien vanaf straat.
// t volgt de gevel, d loopt het gebouw in. Aan de hofzijde is dat andersom.
function frame(a,b) {
  const [u,v] = direction(a,b);
  const point = (t,d=0) => [a[0]+u*t-v*d, a[1]+v*t+u*d];
  const along = ([x,y]) => (x-a[0])*u+(y-a[1])*v;
  const depth = ([x,y]) => (y-a[1])*u-(x-a[0])*v;
  const path = pairs => pairs.map(([t,d]) => point(t,d));
  const rect = (l,r,d,e) => path([[l,d],[r,d],[r,e],[l,e]]);
  return {point, along, depth, path, rect, length: along(b), normal: [-v,u]};
}
const N = frame(bag[29],bag[47]), W = frame(bag[47],bag[10]);
const S = frame(bag[10],bag[19]), E = frame(bag[19],bag[29]);
function corner(A,d,B,e) {
  const b = B.depth(A.point(0,d));
  return A.point((e-b)/(B.depth(A.point(1,d))-b),d);
}

// AHN en 3D BAG LoD2.2. Onderaan een doorlopende winkelvoet met daktuin.
// Op het dak van die voet staan vier woonvleugels rond een scheve vierhoek.
const garden = 13.56, terrace = 22.48;
const courtyard = [
  corner(E,17,N,16.36), corner(N,16.36,W,12.25),
  corner(W,12.25,S,16.38), corner(S,16.38,E,17),
];
const streetBlock = prism(bag,0,z(terrace))
  .subtract(prism(courtyard,z(garden),z(24)));

// Buitenrand van de eerste dakverdieping. De brede erkers lopen door in
// de dakterrassen. De westgevel heeft vijf kortere erkers op een ander ritme.
const upper = [
  bag[29],bag[30],bag[31],
  bag[32],bag[33],bag[34],N.point(17.90,1.66),
  N.point(24.88,1.66),...bag.slice(35,39),N.point(32.89,1.66),
  N.point(39.86,1.66),...bag.slice(39,43),N.point(47.89,1.66),
  N.point(54.87,1.66),...bag.slice(43,47),N.point(62.90,1.66),
  corner(N,1.66,W,1.63), W.point(W.along(bag[48]),1.63),
  ...bag.slice(48), ...bag.slice(0,10), W.point(56.82), W.point(56.82,1.63),
  corner(W,1.63,S,1.65), S.point(7.39,1.65),...bag.slice(11,15),S.point(15.41,1.65),
  S.point(29.89,1.65),...bag.slice(15,19),S.point(37.92,1.65),
  corner(S,1.65,E,1.64),E.point(7.34,1.64),...bag.slice(20,24),E.point(15.37,1.64),
  E.point(22.34,1.64),bag[24],bag[27],bag[28],
];
// Hofzijde met twee uitspringende kamers aan de westzijde en verspringende
// galerijen aan de noordkant. Rondom blijft de lager gelegen terrasstrook.
const upperCourt = [
  corner(E,12.65,N,12.68),
  ...N.path([[18.56,12.68],[18.56,16.36],[24.6,16.36],[24.6,12.68],
    [34.85,12.68],[34.85,16.36]]),
  corner(N,16.36,W,8.35),
  ...W.path([[24.12,8.35],[24.12,11.10],[30.72,11.10],[30.72,8.35],
    [38.32,8.35],[38.32,11.10],[45.20,11.10],[45.20,8.35]]),
  corner(W,8.35,S,12.65), corner(S,12.65,E,12.65),
];
// z <= z0 + afschot * d. Het snijpunt van twee vlakken vormt de hoekkeper.
function roofPlane(solid,F,z0,pitch) {
  const [a,b] = F.normal.map(t=>t*pitch);
  const norm = Math.hypot(a,b,1);
  return solid.trimByPlane([a/norm,b/norm,-1/norm],-z(z0+pitch*F.depth([0,0]))/norm);
}
let attic = prism(upper,z(21.3),z(26.10))
  .subtract(prism(upperCourt,z(20),z(28)));
for (const [F,h,k] of [[W,25.52,0.058],[S,25.41,0.054],[E,25.45,0.051]]) {
  attic = roofPlane(attic,F,h,k);
}

// Platte terrasdaken en twee lagere kamers aan de westelijke hofgevel.
attic = attic.subtract(union([
  prism(N.rect(-2,75,-2,18.3),z(25.47),z(27)),
  prism(W.rect(23,46,8.19,11.8),z(25.52),z(27)),
]));

// Extra woonlaag aan de noordkant met vier sprongen, doorlopend tot
// de oostelijke erker. Vlak 467 loopt van 28,4 naar 28,7 m NAP.
const crown = [
  corner(E,1.74,N,3.55),
  N.point(9.86,3.55), ...bag.slice(31,35),
  ...N.path([[17.90,3.55],[24.88,3.55],[24.88,1.76],[32.89,1.76],[32.89,3.55],
    [39.86,3.55],[39.86,1.76],[47.89,1.76],[47.89,3.55],[54.87,3.55],
    [54.87,1.76],[64.80,1.76]]),
  corner(W,3.46,N,12.68),N.point(33.1,12.68),corner(N,11.82,E,1.74),
];
const northRoof = roofPlane(prism(crown,z(24.23),z(30)),N,28.405,0.024);

// Donkere dakvelden boven de erkers en de twee kamers aan het hof.
// Ondiepe uitsparing met een rondom gesteunde rand, zonder losse reling.
const roofInsets = [
  [N,10.87,16.9,0.02,6.37,28.09],
  [E,8.35,14.36,0.02,1.98,25.09],
  [S,30.9,36.91,0.02,1.66,25.09],
  [W,25.10,29.74,9.16,10.14,25.17],
  [W,39.30,44.22,9.16,10.14,25.17],
].map(([F,l,r,d,e,h])=>prism(F.rect(l,r,d,e),z(h),z(31)));

// Schachtkoppen (vlakken 439, 444). De opstanden krijgen een verdiept
// dakvlak met brede rand. Hun hoogte is onafhankelijk van de terrasvloeren.
function core(F,l,r,d,e,h) {
  return prism(F.rect(l,r,d,e),z(21.9),z(h))
    .subtract(prism(F.rect(l+0.97,r-0.97,d+0.97,e-0.97),z(h-0.32),z(h+1)));
}
const cores = [core(N,34.85,41.02,9.24,15.36,30.09),core(S,21.94,28.24,9.28,15.34,27.46)];

// De donkere velden op de luchtfoto zijn als groepen zonnepanelen in reliëf
// opgenomen. Elke groep rust over zijn hele oppervlak op het lage dak.
function panelGroup(F,l,r,d,e,h,k) {
  return roofPlane(prism(F.rect(l,r,d,e),z(24.85),z(27)), F,h+0.38,k);
}
const solar = [
  ...[[3.7,6.1,3.04,5.75],[8.65,14.22,2.38,6.23],
    [16.96,25.24,2.69,5.55],[28.12,37.68,2.88,5.55],
    [8.14,14.12,8.37,11.38],[15.18,20.66,8.37,11.38],
    [29.5,35.28,8.37,11.38]].map(p=>panelGroup(S,...p,25.41,0.054)),
  ...[[3.9,13.2,3.2,6.18],[8.2,19.5,8.04,11.57],
    [17.36,21.28,3.2,6.18]].map(p=>panelGroup(E,...p,25.45,0.051)),
];

// Verhoogde plantvakken afgeleid uit de 13,5 / 14,1 m NAP-patronen in het
// DSM. Vrije paden tussen de vakken. De twee hogere accenten zijn afgerond.
const beds = [
  [[72.6,83.5],[75.2,79.7],[80.4,79.7],[81.3,83.8],[79.8,84.6],[74.2,84.1]],
  [[83.4,84.9],[83,81.7],[86.6,80],[92,79.2],[94.4,83.4],[97.1,83.7],[97.1,86.2],[86,85.3]],
  [[94.2,79.8],[93.5,74.9],[96.7,76.4],[97.4,78.1],[97.2,80.8],[95,81.1]],
  [[77.6,74.8],[81.4,66.9],[89.2,71.4],[88,75.2],[83.4,73.4],[79,75.8]],
].map(p=>prism(p.map(local),z(13.16),z(14.10)));
for (const [x,y,h] of [[88.6,83.3,15.92],[85.8,72.05,15.72]]) {
  const [a,b]=local([x,y]);
  beds.push(Manifold.sphere(1.16,12).scale([1,1,1.02]).translate([a,b,z(h)-1.16]));
}

// Blind kozijn, met aflopend plafond in de diepte. Een dubbele negge laat
// stijlen en een kalf staan. De hofgevel heeft de omgekeerde snijrichting.
const cuts = [];
function recess(F,l,r,d,bottom,top,depth=0.4,sign=1) {
  if (r-l < 0.9 || top-bottom < 0.9) throw Error("Te smal kozijn");
  const section = x => [-0.24,depth].flatMap(y=>{
    const p = F.point(x,d+sign*y);
    return [[...p,z(bottom)],[...p,z(top-1.22*y)]];
  });
  cuts.push(hull([...section(l),...section(r)]));
}
function lights(l,r,n,pier,fn) {
  const step = (r-l+pier)/n;
  for (let i=0;i<n;i++) fn(l+i*step,l+(i+1)*step-pier);
}
// Winkelpuien in twee hoge verdiepingen. Een portiek ligt dieper dan de
// etalages, met twee deurbladen en een naar voren springende middenstijl.
function shop(F,l,r,d,entrance) {
  const width = r-l, a=l+0.51, b=r-0.51;
  if (entrance) {
    recess(F,a,b,d,3.96,8.59,0.86);
    lights(a+0.48,b-0.48,2,0.94,(p,q)=>recess(F,p,q,d,4.03,7.88,1.27));
  } else {
    const n = width>5.6 ? 2 : 1;
    lights(a,b,n,0.98,(p,q)=>recess(F,p,q,d,4.38,8.59,0.49));
  }
  const n = width>7.8 ? 3 : width>5.6 ? 2 : 1;
  lights(a,b,n,0.94,(p,q)=>recess(F,p,q,d,9.54,12.76,0.38));
}
// Erkers met een breed middenlicht en smallere zijruiten. Tussen de erkers
// staan gekoppelde kozijnen, met een hogere borstwering onder het korte raam.
function homes(F,l,r,d,bay) {
  const span = r-l, a=l+0.53, b=r-0.53, mid=(l+r)/2;
  if (bay) recess(F,a,b,d,13.71,21.99,0.165);
  for (const sill of [13.95,16.94,19.93]) {
    const head=sill+2.04;
    const pane = (p,q,raise=0) => recess(F,p,q,d,sill+raise,head,bay?0.51:0.39);
    if (bay && span>7.8) {
      pane(a+0.38,mid-1.87);
      pane(mid-0.94,mid+0.94);
      pane(mid+1.87,b-0.38);
    } else if (bay && span>5.4) {
      pane(a+0.31,mid-0.47); pane(mid+0.47,b-0.31);
    } else if (bay) {
      pane(a+0.35,b-0.35);
    } else if (span>5.45) {
      pane(a,mid-0.1); pane(mid+0.85,b,0.31);
    } else pane(a,b,0.22);
  }
}
// De maatvoering volgt de afzonderlijke BAG-segmenten, ook bij de iets
// verlopende westgevel. De vier portieken zijn een interpretatie van de plint.
function front(i,j,bay=false,count=1,entry=-1) {
  const F=frame(bag[i],bag[j]);
  const margin=0.43;
  const start=[29,47,10,19].includes(i)?margin:0;
  const end=F.length-([29,47,10,19].includes(j)?margin:0);
  for(let k=0;k<count;k++) {
    const l=start+(end-start)*k/count, r=start+(end-start)*(k+1)/count;
    shop(F,l,r,0,k===entry);
    homes(F,l,r,0,bay);
  }
}
front(29,31,false,1,0); front(32,33,true); front(34,35);
front(36,37,true); front(38,39,false,1,0); front(40,41,true);
front(42,43); front(44,45,true); front(46,47);
front(47,48,false,3);
for (const [i,j] of [[49,50],[53,54],[57,0],[3,4],[7,8]]) front(i,j,true);
for (const [i,j] of [[51,52],[55,56],[1,2],[5,6]]) front(i,j);
front(9,10,false,2);
front(10,11); front(12,13,true); front(14,15,false,2,0);
front(16,17,true); front(18,19);
front(19,20); front(21,22,true); front(23,24,false,1,0);
front(25,26,true); front(27,29,false,2);

// De hofgevels en de penthouses houden hun eigen vensterassen, los van
// de winkelpuien. Kozijnen blijven vrij van kruisingen met dwarsvleugels.
function row(F,l,r,d,n,bottom,sign=1) {
  lights(l,r,n,0.98,(p,q)=>recess(F,p,q,d,bottom, bottom+2.01,0.37,sign));
}
for (const [i,F,d,n] of [[0,N,16.36,10],[1,W,12.25,8],[2,S,16.38,7],[3,E,17,4]]) {
  for (const h of [13.95,16.94,19.93]) {
    row(F,F.along(courtyard[i])+0.82,F.along(courtyard[(i+1)%4])-0.82,d,n,h,-1);
  }
}
const penthouses = [
  [N,1.12,9.02,0,3],[N,10.72,17.04,-0.98,3],[N,18.72,24.07,1.66,2],
  [N,25.69,32.06,-0.99,3],[N,33.75,39.02,1.66,2],[N,40.7,47.05,-0.98,3],
  [N,48.73,54.05,1.66,2],[N,55.7,62.07,-0.98,3],[N,63.74,66.67,1.66,1],
  [W,3.78,16.78,1.63,5],[W,19.27,23.28,-1,2],[W,24.67,26.67,0,1],
  [W,28,30.60,-1,1],[W,31.9,33.94,0,1],[W,35.25,37.88,-1,1],
  [W,39.16,41.19,0,1],[W,42.48,45.1,-1,1],[W,46.42,48.42,0,1],
  [W,49.8,53.42,-1,2],[W,54.75,56.28,0,1],[W,57.66,61.64,1.63,2],
  [S,2.67,6.6,1.65,2],[S,8.21,14.6,-1,3],[S,16.26,29.03,1.65,4],
  [S,30.72,37.09,-0.99,3],[S,38.74,43.2,1.65,2],
  [E,1.98,6.5,1.64,2],[E,8.17,14.53,-0.98,3],[E,16.18,21.5,1.64,2],
  [E,23.31,29.53,0,2],[E,30.65,39.68,0,3],
];
for (const p of penthouses) row(...p,22.94);
for (const p of [
  [N,14.51,17.7,12.68,1],[N,19.44,23.76,16.36,2],[N,25.44,33.92,12.68,3],
  [N,41.91,53.02,16.36,4],[W,24.96,29.91,11.10,2],[W,31.6,37.48,8.35,2],
  [W,39.18,44.31,11.1,2],[W,46.1,50.66,8.35,2],
  [S,9.3,21.13,12.65,4],[S,29.05,36.73,12.65,3],[E,8.53,26.16,12.65,6],
]) row(...p,22.94,-1);
for (const p of [
  [N,3.04,8.97,3.55,2],[N,10.72,17.04,-0.98,3],[N,18.72,24.07,3.55,2],
  [N,25.69,32.06,1.76,3],[N,33.75,39.02,3.55,2],[N,40.7,47.05,1.76,3],
  [N,48.73,54.05,3.55,2],[N,55.7,63.9,1.76,3],[E,29.84,36.06,1.74,2],
]) row(...p,25.94);
const westEnd = frame(crown.at(-4),crown.at(-3));
row(westEnd,1.05,westEnd.length-1.05,0,3,25.94);
row(N,42.03,59.68,12.68,6,25.94,-1);
row(frame(crown.at(-2),crown.at(-1)),0.96,29.38,0,9,25.94);

const solid = union([streetBlock,attic,northRoof,...cores,...solar,...beds])
  .subtract(union([...cuts,...roofInsets])).simplify(0.001);
const overhang = downFaces(solid,0);
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0 || overhang.length) {
  throw Error(JSON.stringify({status:solid.status(),parts:solid.decompose().length,genus:solid.genus(),overhang}));
}

// Een geldig dubbelprecisiemodel kan bij omzetting naar Float32 alsnog
// een driehoek verliezen. Controleer ook de coördinaten van de export.
function checkTriangles({vertProperties: v, numProp: stride, triVerts: indices}) {
  for (let t=0;t<indices.length;t+=3) {
    const delta = k => [0,1,2].map(i=>v[stride*indices[t+k]+i]-v[stride*indices[t]+i]);
    const [a,b,c] = delta(1), [d,e,f] = delta(2);
    if (!(Math.hypot(b*f-c*e,c*d-a*f,a*e-b*d)>1e-8)) {
      throw Error(`Ongeldige exportdriehoek ${t/3}`);
    }
  }
}
checkTriangles(solid.getMesh());

const groundSamplePoints = [[N,4],[N,28],[N,60],[W,12],[W,44],[S,20],[S,36],[E,4],[E,20],[E,36]]
  .map(([F,t])=>F.point(t,-2).map(x=>+x.toFixed(3)));
await writeLandmark({
  slug, base:0, nodes:[["building:Vredenburg met daktuin",solid]],
  catalog:{
    name:"Woon- en winkelblok Vredenburg",
    origin, xAxis, groundOffsetMetres:-embed, groundSamplePoints,
    replacesBuildings:["NL.IMBAG.Pand.0344100000136388"],
    showcase:{place:"Utrecht",category:"stadspand",added:"2026-12-16"},
    description:"De oorsprong ligt op maaiveld onder de daktuin. De X-as loopt langs de noordgevel onder 6,02° ten noorden van oost. Vier woonvleugels met dakterrassen omsluiten de tuin boven de winkelvoet. De noordvleugel is een verdieping hoger. De BAG-erkers, de twee dakopbouwen en de paneelgroepen bepalen het silhouet. Winkelpuien, entrees en woonkozijnen zijn als geschatte blinde nissen uitgewerkt. Hekwerk en fijne roeden zijn weggelaten.",
    realWorld:{
      bouwjaar:2012, maaiveldNAP:ground, daktuinNAP:garden, dakterrasNAP:terrace,
      lageDakenNAP:[25.35,26.10], noorddakNAP:[28.38,28.71], dakopbouwenNAP:[30.09,27.46],
      gevellengtenM:{noord:+N.length.toFixed(2),west:+W.length.toFixed(2),
        zuid:+S.length.toFixed(2),oost:+E.length.toFixed(2)},
    },
    sources:[
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136189.78,456003.74,136389.78,456203.74,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136189.78,456003.74,136389.78,456203.74&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136189.78,456003.74,136389.78,456203.74&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136189.78,456003.74,136389.78,456203.74&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000136388"
    ],
  },
});

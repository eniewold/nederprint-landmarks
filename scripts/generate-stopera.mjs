// Stopera, Amsterdam. Maten in m, horizontaal t.o.v. RD (121875,486775).
// Alle peilen in dit script zijn NAP. De export trekt het straatpeil af.
// Dakvlakken naar AHN5, deels afgeleid van © 3DBAG by tudelft3d and 3DGI,
// CC BY 4.0. Vereenvoudigde contouren en nieuw getekende gevels en kappen.
import { circle, hull, prism, rect, union, writeLandmark } from "./efteling-kit.mjs";

const ground = .871, base = -.5, foot = ground + base;
const parts = [], cuts = [];
const volume = (points, top, bottom = foot) => parts.push(prism(points, bottom, top));

// Twee eigen assenstelsels voor de haaks op elkaar staande vleugels van
// elk complex. De achtergevel van het theater staat scheef op het stadhuis.
function axes([x, y], [u, v], sign) {
  const d = Math.hypot(u-x, v-y), c = (u-x)/d, s = (v-y)/d;
  const point = (a,b) => [x+c*a-sign*s*b, y+s*a+sign*c*b];
  const polygon = (pts, ...z) => volume(pts.map(([a,b]) => point(a,b)), ...z);
  const block = (x0,y0,x1,y1,...z) => polygon(rect(x0,y0,x1,y1),...z);
  const wall = (x0,y0,x1,y1) => facade(point(x0,y0),point(x1,y1));
  return {point, polygon, block, wall};
}

// Gezien vanaf de straat van links naar rechts. Positieve diepte naar binnen.
// De bovendorpel van elke nis loopt steiler dan 45° op, ook bij de puien.
function facade(a,b) {
  const L = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const {point} = axes(a,b,1);
  const pt = (s,d,z) => [...point(s,d),z];
  function recess(left,right,sill,head,depth=.48) {
    const z = head-depth*1.22;
    if (right-left<.9 || z-sill<.85) throw Error("Te kleine gevelopening " + [left,right,sill,head]);
    cuts.push(hull([left,right].flatMap(x => [
      pt(x,-.52,sill),pt(x,depth,sill),pt(x,depth,z),
      pt(x,-.52,head+.52*1.22)
    ])));
  }
  function row(n,sill,head,start=0,end=L,gap=1,depth=.48) {
    const step=(end-start)/n;
    for(let i=0;i<n;i++) recess(start+i*step+gap/2,start+(i+1)*step-gap/2,sill,head,depth);
  }
  // Dwarsprofiel, o.a. zadeldaken, afgeschuinde luifels en daklijsten.
  function profile(start,end,section) {
    parts.push(hull([start,end].flatMap(s => section.map(([d,z])=>pt(s,d,z)))));
  }
  function cornice(top,start=.1,end=L-.1,reach=.38) {
    profile(start,end,[[.5,top-1.6],[0,top-1.6],[-reach,top-.94],[-reach,top],[.5,top]]);
  }
  return {L,point,row,recess,profile,cornice};
}
const city = axes([-31.95,96.99],[95.92,9.7],-1);
const theatre = axes([49.3,-76.8],[89.8,-25.5],1);

// Stadhuis. Verspringende bakstenen fronten met vijf glazen trappenhuizen.
// Penanten en smalle vensters boven de dubbele glaspuien zijn gegroepeerd
// tot een printbaar ritme, met extra hoge portieken aan de uiteinden.
function council(w,n,entrances,cornerIndex=-1) {
  const pitch=(w.L-1.1)/n;
  for(let i=0;i<n;i++) {
    const a=.55+i*pitch, b=a+pitch;
    if (entrances.includes(i)) {
      const corner = i===cornerIndex;
      w.recess(a+.52,b-.52,.99,8.05,corner ? .39 : 1.96);
    } else {
      w.recess(a+.52,b-.52,1.36,4.55,.88);
      w.recess(a+.52,b-.52,5.75,8.05);
    }
    w.recess(a+.52,b-.52,9.04,15.46,.75);
  }
  for(const z of [16.54,19.91]) w.row(Math.floor((w.L-1.1)/2.02),z,z+2.25,.55,w.L-.55,.97,.56);
  w.cornice(23.82,.05,w.L-.05,.26);
}
city.block(3,3,155,20.45,23.82);
city.block(3,3,20.45,109.8,23.82);
city.block(0,0,20,20,23.82);
for(const [a,b,n,doors] of [[0,44.1,12,[9,10,11]],[49.5,96.5,13,[0,1]],[101.9,149,13,[0,1]]]) {
  city.block(a,0,b,4,23.82);
  council(city.wall(b,0,a,0),n,doors,a===0 ? n-1 : -1);
}
for(const [a,b,n,doors] of [[0,26.5,7,[0,1,2,3,4,5,6]],[32.2,80.8,13,[]],[86.3,109.8,6,[0,1,2,3,4,5]]]) {
  city.block(0,a,4,b,23.82);
  council(city.wall(0,a,0,b),n,doors,a===0 ? 0 : -1);
}
function stair(w) {
  for (const z of [1.32,5.46,8.95,12.44,15.93,19.42]) w.row(1,z,z+2.52,0,w.L,.98,.46);
}
for (const x of [44.1,96.5,149]) {
  stair(city.wall(x+5.4,3,x,3));
  city.block(x-2.27,3,x+5.4,16.65,27.78,22);
}
for (const y of [26.5,80.8]) {
  stair(city.wall(3,y,3,y+5.5));
  city.block(3,y-1.92,16.85,y+5.5,27.76,22);
}
// Gevouwen glazen luifel aan de Zwanenburgwal. Onderzijde schuin
// terug naar de muur. De hogere nok heeft een eigen vlak.
const awning = city.wall(0,19.9,0,26.4);
const coverIndex = parts.length;
awning.profile(0,6.5,[[2.3,3],[0,5.5],[-2.63,8.52],[-2.63,9.52],[2.3,9.52]]);
parts.push(hull([-.15,-2.63].flatMap(x=>[
  [...city.point(x,19.9),9.33],[...city.point(x,26.4),9.33],
  [...city.point(x,22.69),10.99],[...city.point(x,23.61),10.99]
])));
const cover = parts.splice(coverIndex);
// Kleine opbouw bij de noordhoek en de langgerekte installatiekast.
city.block(24.2,6.6,29.8,10.5,26.04,23);
city.block(127,10.5,142.8,15.9,25.39,23);
city.wall(142.8,10.5,127,10.5).row(5,23.88,25.32,0,15.8,1,.32);

// Ronde erker en de gesloten bakstenen kop aan het Waterlooplein.
// De deuropening staat in het lange zijvlak, de smalle kop is blind.
city.block(154,3,164,20.45,23.82);
city.block(163,11.25,177.33,19.78,23.82);
const turret = city.point(163.25,4.87);
volume(circle(turret,4.94,36),23.82);
for(let i=0;i<7;i++) {
  const at = k => city.point(163.25+4.96*Math.cos(k),4.87+4.96*Math.sin(k));
  const w = facade(at(.48-i*.39),at(.09-i*.39));
  for (const z of [2,6,9.5,13,16.5,20]) w.row(1,z,z+2.45,0,w.L,.96,.46);
}
city.wall(177.33,11.25,164,11.25).recess(2.1,9.8,1.04,5.35,1.45);
const metro = city.wall(164,19.78,177.33,19.78);
metro.row(2,1.16,5.05,1.1,12.6,1.3,.75);
offices(metro,4,[6.08,9.47,12.86,16.25,19.64]);
const end = city.wall(0,109.8,20.45,109.8);
end.recess(2,8.1,1,8.1,1.42);
end.recess(2.35,6.9,9.24,11.59);
end.recess(8.9,11.65,1.3,21.88,.8);
end.recess(12.7,18.3,10.48,12.72);

// Binnengevels hoog boven de lagere vleugels en de glazen galerij.
function offices(w,n,rows) {
  for(const z of rows) w.row(n,z,z+2.3,.58,w.L-.58,1.13,.53);
}
offices(city.wall(20.45,109.8,20.45,20.45),23,[13.86,17.1,20.38]);
offices(city.wall(20.45,20.45,164,20.45),37,[13.36,16.72,20.08]);
city.block(20,25.8,35,109.45,13.34);
city.block(20,20,24,27,13.34);
city.block(34.5,26,50,139.8,9.84);
city.block(49.8,26,55.7,138.6,6.16);
city.block(55,26,59,31,6.16);
city.block(55,85.8,78.4,109.8,6.16);
city.block(67,78.6,81.7,87,6.16);
city.block(79,83.5,82.5,87.6,10.27);
city.block(60.5,109,75.6,117.35,6.16);
city.block(75,109,78.76,111.38,6.16);
offices(city.wall(35,109.45,35,26.5),20,[10.29]);
offices(city.wall(50,136.45,50,26.6),26,[6.74]);
offices(city.wall(55.7,85.8,55.7,32),12,[2.08]);

// Twee lichtstraten met getande dwarsribben op de groene daken.
// Boven de lage galerij loopt een afzonderlijke, doorlopende glaskap.
function skylight(w,halfWidth,eave,ridge,n) {
  const cap = (a,b,z) => w.profile(a,b,[
    [-halfWidth,eave-.78],[halfWidth,eave-.78],[halfWidth,eave+z],
    [.48,ridge+z],[-.48,ridge+z],[-halfWidth,eave+z]
  ]);
  cap(0,w.L,0);
  for(let i=0;i<=n;i++) {
    const x=(w.L-1)*i/n;
    cap(x,x+1,.49);
  }
}
skylight(city.wall(23.7,29,23.7,106.5),2.6,13.46,14.18,30);
skylight(city.wall(38.1,29,38.1,106.5),2.52,10,10.74,30);
city.block(23.5,20,162,26.45,10);
skylight(city.wall(24,23.45,162,23.45),3,10,12,23);
offices(city.wall(59,26.45,78,26.45),5,[2,6]);
offices(city.wall(95,26.45,156,26.45),15,[2,6]);
city.block(155,26,162,32,9.76);
const passage=city.wall(162,32,162,20.45);
passage.recess(.8,10.65,1.1,8.72,2.4);
skylight(city.wall(155,26.2,162,26.2),5.45,9.95,11.63,2);

// Raadzaal aan de Amstel. De hogere gesloten volumes staan achter
// een lage omloop met brede winkelruiten en een diepe entree.
city.block(11.25,109,35.2,139.8,10.16);
city.block(12.86,116,34.9,138.2,16.66);
city.block(12.86,124,27.3,138.2,19.86);
for(const [w,n] of [[city.wall(11.25,109.8,11.25,139.8),5],[city.wall(11.25,139.8,50,139.8),6]]) {
  w.row(n,1.1,5.06,1.28,w.L-1.28,1.25,1.04);
  w.row(n,6.04,9.12,.5,w.L-.5,1.25,.68);
  w.cornice(10.16);
}
city.wall(55.7,138.6,55.7,110).row(4,1.4,5.15,2.9,28,1.3,.82);
city.block(49.8,136.7,59.18,139.8,9.84);
city.wall(50,139.8,59.18,139.8).recess(.93,8.12,1.04,8.56,2.1);
city.wall(60.5,117.35,75.6,117.35).row(3,1.35,5.22,.42,14.7,1.08,.7);

// Muziektheater. Zes vrijstaande gevelvlakken rond de foyer met glas
// achter de knikken. Het AHN meet op de witte schermen een hogere rand
// dan op het platte dak. De westelijke puien zijn verdiepingshoog.
const fronts = [
  [[-31.57,-42.04],[-29.9,-61.1]],
  [[-29.4,-62.6],[-20.3,-79.5]],
  [[-19.3,-80.7],[-4.3,-92.5]],
  [[-2.8,-93.3],[15.7,-98.2]],
  [[17.2,-98.3],[36.2,-95.6]],
  [[37.7,-95.1],[53.97,-85.13]],
];
const back = [[-28.6,-40.5],[-27.2,-60],[-26.62,-62.06],[-18.29,-77.43],
  [-16.95,-79.02],[-3.19,-89.88],[-1.38,-90.8],[15.57,-95.37],
  [17.64,-95.49],[34.95,-93.01],[36.95,-92.29],[49.3,-76.8],
  theatre.point(12,56),theatre.point(6,84),city.point(78.1,84.4),[-30.8,-39.7]];
volume(back,16.07);
for(const [i,[a,b]] of fronts.entries()) {
  const w = facade(a,b), L=w.L, mid=L/2;
  const [u,v]=back.slice(2*i,2*i+2);
  volume([a,b,v,u],16.07);
  volume([a,b,w.point(L,1.36),w.point(0,1.36)],17.83);
  for (const [s,t] of [[1.63,mid-.94],[mid+.94,L-1.63]]) {
    w.row(4,15.52,16.93,s-.48,t+.48,.96,.41);
    if(i===0) w.recess(s,t,1.06,14.57,1.72);
    else {
      w.row(2,1.05,3.8,s-.5,t+.5,1.03,1.18);
      if (i<3) w.recess(s,t,4.82,14.57,1.25);
      else {
        w.row(2,4.82,7.36,s-.5,t+.5,1.03,.86);
        if(i===3) w.recess(s,t,8.39,14.57,1.13);
        else for(const z of [8.39,12]) w.row(2,z,z+2.56,s-.5,t+.5,1.03,.86);
      }
    }
  }
}
const flank=facade(fronts[5][1],[49.3,-76.8]);
for (const h of [1.05,4.82,8.39,12]) flank.row(2,h,h+2.56,.86,flank.L-.86,1.16,.85);
// De zaalwand volgt de gebogen contour binnen de facetten van de foyer.
const T=theatre;
const arc = (x,y,r,a,b,n) => Array.from({length:n+1},(_,i) => {
  const angle=(a+(b-a)*i/n)*Math.PI/180;
  return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
});
const zaal = [[-6.2,75.3],[-19.2,72.1],[-25.9,66.4],[-31.2,59.4],[-35.4,49.3],
  [-36.02,42.1],[-35.3,35.3],[-33.1,27.1],[-29.8,19.4],[-24.4,12.4],
  [-17.2,6.9],[-8.7,3],[-7.5,3],[.6,20.5],[1,24]];
T.polygon(zaal,23.13);
for(let i=0;i<zaal.length-2;i++) {
  const w = T.wall(...zaal[i],...zaal[i+1]);
  w.cornice(23.48,.08,w.L-.08,.26);
}
// Paneelvelden van de zaal en de lange stadhuisdaken. Per strook één
// afgeschuind vlak, de individuele zonnecellen zijn te klein op deze schaal.
function panels(w,n,span,z) {
  for(let i=0;i<n;i++) {
    const d=i*span;
    w.profile(0,w.L,[[d,z-.24],[d+span-.95,z-.24],[d+span-.95,z+.56],[d,z+.18]]);
  }
}
panels(T.wall(-30.6,26.8,-7.3,26.8),10,3.43,23.13);
panels(city.wall(2,17.3,15.8,17.3),4,3.8,23.82);
panels(city.wall(2,76.8,16.9,76.8),11,3.65,23.82);
panels(city.wall(2,107,16.9,107),5,3.64,23.82);
panels(city.wall(52,18.3,92,18.3),4,3.7,23.82);
panels(city.wall(104,18.3,124.4,18.3),4,3.7,23.82);

// Het hoge toneelhuis, de halfronde achterbouw en de zes lagere
// schouders omsluiten de toneelvloer. De toren zelf heeft blinde wanden.
T.block(-.65,19.6,20.8,58.8,32.64);
T.block(7.46,36.98,13.71,47.02,33.42,32);
T.block(-1,57.8,40,75.95,20.46);
T.block(-2,3,58.15,20.8,20.46);
T.polygon([[-7.5,3],[.8,3],[1.3,75.95],[-6.2,75.3],[.3,20.5]],20.46);
T.block(38.85,19,58.15,75.95,20.46);
T.block(39.66,5.7,55.55,27.72,24.54,19);
T.block(39.66,51.19,55.55,73.38,24.55,19);
T.polygon([[20,27.58],...arc(21.3,39.16,11.67,-90,90,18),[20,50.83]],22.44);
T.block(20,20.4,39.1,58.24,13.74);
T.block(20,20.4,35,27.8,16.82);
T.block(20,50.6,35,58.2,16.81);
T.block(30.2,26.9,39.2,51.34,19.7);
T.block(32.4,22.9,39.1,37.6,16.82);
T.block(32.4,41,39.1,55.3,16.81);
for(const w of [T.wall(-.65,58.8,-.65,19.6),T.wall(-.65,19.6,20.8,19.6),
  T.wall(20.8,19.6,20.8,58.8),T.wall(20.8,58.8,-.65,58.8)]) w.cornice(32.64,0,w.L,.27);

// Amstelzijde en de laadpoorten aan het Waterlooplein. De laatste
// glasstrook ligt boven het platte dak van de lagere bakstenen gevel.
T.block(-.2,0,60.95,3.6,13.54);
T.block(58,0,60.95,83.5,13.54);
T.block(4.5,75.6,60.95,83.5,13.54);
T.block(60.5,0,65.4,90.88,9.76);
T.block(57.28,82,61.1,90.2,9.76);
T.polygon([[1,75.6],[7,75.6],[7,83.5],[5.5,83.5]],13.54);
const street=T.wall(0,0,60.95,0);
T.block(0,0,60.95,1.6,15.62,13);
street.row(10,12.34,14.68,.64,60.32,1.18,.62);
street.row(20,8.97,11.25,.64,54.32,1.02,.52);
street.row(14,5.68,7.96,16.87,54.32,1.02,.48);
for (const [x,y] of [[1.3,13.9],[16.4,21.5],[27.2,32.7],[36,41],[43,51.2],[52.6,63.8]]) {
  street.recess(x,y,1.16,4.67,1.13);
}
street.cornice(15.62,.25,60.95);
offices(T.wall(0,3,58.15,3),13,[16.68]);
offices(T.wall(58.15,3,58.15,75.95),17,[14.26,17.47]);
offices(T.wall(58.15,75.95,1.4,75.95),13,[14.26,17.47]);
offices(T.wall(60.95,.3,60.95,83.5),19,[10.4]);
offices(T.wall(60.95,83.5,7,83.5),13,[10.4]);
offices(T.wall(65.4,14.4,65.4,67),13,[2,6.1]);

// Noordfoyer met gebogen eindwand langs het open binnenhof.
const rond = [[5.5,83.22],[57.5,83.22],[57.5,105.55],[27.4,105.55],
  [21.15,104.63],[15.1,102.6],[10.3,97.3],[8.1,92],[7.7,87.4]];
T.polygon(rond,10.27);
for(let i=2;i<rond.length-1;i++) {
  const w=T.wall(...rond[i],...rond[i+1]);
  offices(w,Math.max(1,Math.round(w.L/4.3)),i>=5 ? [6.42] : [2.2,6.42]);
  w.cornice(10.27,0,w.L,.24);
}
T.block(28,85.9,52.4,88.6,11.14,9.85);
T.wall(52.4,88.6,28,88.6).cornice(11.25);

const model = union(parts).subtract(union(cuts)).add(union(cover)).asOriginal().simplify(.0006)
  .warp(v => { for(let j=0;j<3;j++) v[j]=Math.round(v[j]*10000)/10000; })
  .asOriginal().simplify(.0009).translate([0,0,-ground]);
// Alleen de twee hoven mogen open zijn. Ook ingesloten holtes afkeuren.
if(model.status()!=="NoError" || model.decompose().length!==1 || model.genus()!==2) {
  throw Error("Onverwachte onderdelen " + JSON.stringify(model.decompose().slice(0,8).map(p=>[p.volume(),p.boundingBox()])));
}

const panorama = id => "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_" +
  id + "/equirectangular/panorama_4000.jpg";
await writeLandmark({
  slug:"stopera", base, nodes:[["building:stopera",model]],
  catalog:{
    name:"Stopera", origin:[121875,486775], xAxis:[1,0],
    groundSamplePoints:[[-101,-12],[-82,-48],[108,-25]], groundOffsetMetres:0,
    replacesBuildings:["NL.IMBAG.Pand.0363100012186092"],
    description:"Stadhuis en muziektheater aan de Amstel. De twee stadhuisvleugels met terugliggende trappenhuizen omsluiten de raadzaal, lichtstraten en glazen galerij. Rond de operazaal staan zes verschillende foyergevels. De toneeltoren, de ronde achterbouw en de bouwdelen rond de binnenhoven volgen de afzonderlijke dakhoogtes.",
    realWorld:{groundNapM:ground,stadhuisDakNapM:23.82,foyerDakNapM:16.07,foyerRandNapM:17.83,zaalDakNapM:23.13,toneeltorenNapM:32.64},
    sources:[
      ...["bag/ogc/v2","bgt/ogc/v1"].map(api=>"https://api.pdok.nl/kadaster/"+api+"/collections/pand/items?bbox=121765,486675,121985,486875&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json"),
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012186092",
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "Gemeente Amsterdam, panoramabeelden 2024 en 2025, open data CC0",
      ...["03709","03730","04266","04276","04283","04287","04298","04299","04302",
        "04310","04312","04317","04323","04328","04334","04343","04348","04350","04353","04356","03705","03729","04284","04308","01085","04304","04267"].map(panorama),
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_00264/equirectangular/panorama_4000.jpg",
      ...["00041","00138"].map(n=>"https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_"+n+"/equirectangular/panorama_4000.jpg")
    ]
  }
});

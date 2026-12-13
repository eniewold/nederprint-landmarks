// Museumgebouw aan het Van der Werfpark, Leiden. Alle bouwpeilen in m +NAP.
// De bronwaarden staan hieronder zodat ook een losse kopie offline werkt.
import {
  box, dome, downFaces, hull, prism, rect, ring3, scale, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0546100000041111";
const origin = [93663.5, 463369.64];
const angle = Math.atan(0.0418); // noordgevel en nokken, dy/dx in RD
const c = Math.cos(angle), s = Math.sin(angle);
const ground = 0.65, offset = -0.3;
const base = ground + offset;
const outline = bagRD().map(([east, north]) => {
  const x = east - origin[0], y = north - origin[1];
  return [c * x + s * y, c * y - s * x];
});
const footprint = prism(outline, base, 32);
const masses = [], details = [], recesses = [];
const block = (x0, y0, x1, y1, top) => masses.push(box(x0, y0, 0, x1, y1, top));
const level = (x0, y0, x1, y1, z) => ring3(rect(x0, y0, x1, y1), z);

// Een doorlopend dwarsprofiel langs X. De knik in de achterkap blijft scherp.
function span(x0, x1, profile, bottom = 0) {
  return hull([x0, x1].flatMap(x => [
    [x, profile[0][0], bottom], [x, profile.at(-1)[0], bottom],
    ...profile.map(([y, z]) => [x, y, z]),
  ]));
}
function saddle(y0, y1, x0, ridge, x1, eave, peak) {
  return hull([y0, y1].flatMap(y => [
    [x0, y, 0], [x0, y, eave], [ridge, y, peak], [x1, y, eave], [x1, y, 0],
  ]));
}
function hip(x0, y0, x1, y1, eave, ridge) {
  masses.push(hull([...level(x0,y0,x1,y1,0), ...level(x0,y0,x1,y1,eave), ...ridge]));
}

// Straatvleugel. Het westelijke plat eindigt aan de hofzijde eerder dan de BAG-voet.
block(-59, -37, 41, 14, 1.32);
block(-59, -35, -34.42, -22.4, 18.06);
block(-50.25, -31.43, -37.65, -24.33, 19.86);
block(-52.3, -31.16, -50, -29.42, 19.52);
block(-37.9, -30.15, -35.9, -28.42, 19.73);

// Kleine ronde hoektoren met geknikte spits en ingesnoerde voet van het dak.
const corner = [-55.85, -33.07];
masses.push(dome(corner, [[1.48, 0], [1.48, 19.52]], 32));
details.push(dome(corner, [
  [1.29, 18.64], [1.29, 19.46], [1.59, 19.9], [1.59, 20.19],
  [1.24, 20.71], [0.47, 23.88], [0, 24.14],
], 32));

// Toren met korte noord-zuidnok. De beide flanken sluiten aan op de lagere daken.
hip(-35.04,-33.8,-29.77,-26.02,19.93,
  [[-32.405,-31.32,26.86],[-32.405,-28.64,26.86]]);
masses.push(span(-34.54, -2.13, [[-33.29,16.58],[-29.62,21.21],[-26.57,17.4]]));
masses.push(span(-34.54, -5.15, [[-26.75,17.51],[-22.84,14.96]]));
// Middendeel met schilden, grote straatgevel, lagere achtertop en korte oostnok.
hip(-6.19,-35.54,15.59,-22.79,16.09,
  [[0.08,-29.32,24.04],[9.46,-29.32,24.04]]);
masses.push(saddle(-36.27,-29.34,-0.27,4.76,9.79,17.23,24.17));
masses.push(saddle(-28.36,-23.08,1.34,4.79,8.24,18.16,22.72));
masses.push(span(12.33,16.18,[[-33.12,16.05],[-29.27,20.86],[-25.51,16.05]]));

// Lagere oostvleugel met vlakke strook langs de hofkant. Twee kruisende
// dwarskappen op de eindtravee, waarvan de korte op de oostgevel uitkomt.
block(15.43,-33.22,30.18,-22.68,12.07);
masses.push(span(15.48,32.7,[[-33.24,12.14],[-29.66,16.72],[-25.93,12.1]]));
hip(30,-33.85,40.18,-22.29,13.19,
  [[35.15,-28.79,20.46],[35.15,-27.42,20.46]]);
masses.push(span(36.2,40.24,[[-31.36,13.17],[-27.98,17.63],[-24.62,13.17]]));
block(29.98,-24,40.2,-20.8,5.08);

// Verbindingsbouw. Het open oosthof wordt door de BAG-uitsparing begrensd.
masses.push(hull([-23.2,-11.9].flatMap(y => [
  [-34.6,y,0],[-34.6,y,5.04],[-32.51,y,6.83],[-30.36,y,5.62],[-30.36,y,0],
])));
block(-31.19,-23.42,-2.62,-11.84,11.86);
masses.push(span(-10.52,-7.55,[[-22.97,12.61],[-12.02,13.96]],10));
block(-6.23,-23.69,-2.75,-16.71,15.98);
block(-2.93,-23.54,1.2,-11.81,16.27);
block(0.97,-23.56,8.22,-16.99,15.12);
block(8.09,-23.25,10.55,-19.35,15.83);

// Parkhal. De dubbele gebogen lichtkap heeft een smallere, verdiepte glasstraat.
masses.push(span(-39,-26.48,[[-12.03,12.54],[-5,12.81],[0,12.93],[5,12.81],[13.2,12.54]]));
block(-27.07,-12.29,25.67,13.2,17.86);
const vault = [
  [-9.36,18.05],[-8.88,19.33],[-8.11,19.98],[-7.04,20.33],[-5,20.52],
  [-2.5,20.61],[0.12,20.65],[3.1,20.61],[5.3,20.52],[7.2,20.35],
  [8.36,20.1],[9.12,19.61],[9.64,18.02],
];
for (const [left, right] of [[-14.64,-2.37],[1.44,13.54]]) {
  masses.push(span(left,right,vault,16));
}
masses.push(span(-2.6,1.7,[[-8.64,17.9],[-5.1,19.76],[0,19.98],[7.84,19.72],[9.1,17.9]],16));
for (const y of [-4.6,-1.62,1.36,4.34,7.32]) {
  const z = 20.12 - 0.005 * y * y;
  masses.push(span(-2.56,1.67,[[y-.46,z-.13],[y+.46,z-.13]],18.55));
}
for (const [x0,x1] of [[-25.82,-14.5],[13.45,24.8]]) {
  for (const y of [-2.81,3.33]) {
    masses.push(span(x0,x1,[[y-1.42,18.08],[y,19.16],[y+1.42,18.08]],17));
  }
}
block(-16.79,-1.7,-14.3,1.62,19.36);

// Dakuitbouwen. De onderkant steekt steeds in het draagvlak.
function chimney(x,y,w,d,top) {
  const slab = (extra,z) => level(x-w/2-extra,y-d/2-extra,x+w/2+extra,y+d/2+extra,z);
  details.push(hull([...slab(0,top-6),...slab(0,top-.82)]),
    hull([...slab(0,top-1.02),...slab(.18,top-.69),...slab(.18,top)]));
}
chimney(-17.51,-27.23,1.46,1.69,22.78);
chimney(-6.58,-27.27,1.36,1.76,22.63);
chimney(15.49,-26.95,1.14,1.31,21.77);

// Gevelstelsel: u loopt langs de gevel, d positief naar binnen. Voor elke
// dieper gelegen dagkant zakt de bovenzijde met 1,3 maal de diepte.
// Daardoor blijven ook ronde bogen en horizontale bovendorpels zelfdragend.
function facade(x,y,dx=1,dy=0) {
  const norm = Math.hypot(dx,dy);
  dx /= norm;
  dy /= norm;
  const point = (u,d,z) => [x+dx*u-dy*d, y+dy*u+dx*d, z];
  function niche(u,w,low,high,rise=0,depth=.38) {
    const half = w/2;
    const profile = [[-half,low],[half,low]];
    const count = rise ? 10 : 1;
    for (let i=0; i<=count; i++) {
      const t = Math.PI*i/count;
      profile.push([half*Math.cos(t),high-rise*(1-Math.sin(t))]);
    }
    recesses.push(hull([-.16, depth].flatMap(d =>
      profile.map(([a,z],i) => point(u+a,d,i<2 ? low : z-1.3*d)))));
  }
  // Schuine aanzet van alle doorlopende lijsten en pilasters.
  function band(left,right,low,high,projection=.32) {
    details.push(hull([left,right].flatMap(u => [
      point(u,.48,low-.59), point(u,-projection,low+projection*1.28),
      point(u,-projection,high), point(u,.48,high),
    ])));
  }
  function frame(u,w,low,high,arch=.52) {
    niche(u,w,low,high,arch,.16);
    niche(u,w-.46,low+.22,high-.16,arch*.82,.4);
  }
  function divided(u,w,low,high,rise) {
    niche(u,w,low,high,rise,.15);
    const pane = (w-1.28)/2;
    for (const sign of [-1,1]) {
      niche(u+sign*(pane+.92)/2,pane,low+.24,high-rise-.34,.16,.41);
    }
    niche(u,w-.66,high-rise+.17,high-.14,rise*.62,.39);
  }
  return {point,niche,band,frame,divided};
}
function edge(i,j) {
  const [x,y] = outline[i], [x1,y1] = outline[j];
  return facade(x,y,x1-x,y1-y);
}
function dormer(x,y,low,dir=1) {
  const f = facade(x,y,dir,0);
  details.push(hull([0,2.1].flatMap(d => [
    f.point(-.91,d,low), f.point(.91,d,low), f.point(.91,d,low+1.89),
    f.point(0,d,low+2.55), f.point(-.91,d,low+1.89),
  ])));
  f.niche(0,1.04,low+.74,low+2.05,.48,.32);
}
for (const x of [-24.94,-18.96,-12.98,-7]) dormer(x,-32.84,16.59);
for (const x of [-23.72,-20.3,-13.6,-10.22]) dormer(x,-26.74,17.04,-1);
for (const x of [19.42,25.39]) dormer(x,-32.76,12.12);
for (const x of [33.09,36.98]) dormer(x,-33.16,13.3);

// Het ritme van de zes vakken links ligt al vast in de verspringende BAG-gevel.
for (let i=52; i<=72; i+=4) {
  const f = edge(i,i+1);
  f.niche(1.3,1.51,1.58,3.54,.21);
  f.frame(1.3,2.12,4.59,9.52,.62);
  f.frame(1.3,2.12,10.76,16.47,1.02);
}
const west = facade(-54,-32.99);
for (const z of [3.58,9.6,16.6]) west.band(.02,18.99,z,z+1,.49);
const tower = edge(76,77);
tower.band(.02,4.9,18.64,19.92,.4);
tower.band(.15,4.78,5.63,6.65);
tower.frame(2.46,2.83,1.2,5.52,1.21);
tower.divided(2.46,3.64,7.14,13.43,1.63);
tower.frame(2.46,2.41,14.55,18.48,1.12);
for (const a of [-145,-90,-35]) {
  const t = a*Math.PI/180;
  const f = facade(corner[0]+1.46*Math.cos(t),corner[1]+1.46*Math.sin(t),-Math.sin(t),Math.cos(t));
  for (const z of [5.66,11.02,16.29]) f.niche(0,.92,z,z+2.52,.45,.32);
}

// Twee ongelijke vleugels, elk met eigen goot, souterrain en vensterhoogten.
function street(f,n,width,top) {
  const pitch = width/n;
  const middle = top>15 ? 9.54 : 6.05;
  for (let i=0; i<n; i++) {
    const u = (i+.5)*pitch;
    if (top>15) f.niche(u,1.39,1.6,3.37,.19);
    f.frame(u,2,top>15 ? 4.65 : 1.77,middle-.21,.47);
    f.frame(u,2,middle+1.17,top-1.24,.94);
  }
  for (const z of [middle,top-1.09,...(top>15 ? [3.53] : [])]) {
    f.band(.1,width-.1,z,z+.96);
  }
}
street(edge(78,79),8,23.89,16.63);
street(edge(86,87),5,14.59,12.16);
const end = edge(88,90);
for (const u of [1.71,4.99,8.27]) {
  end.frame(u,2.12,1.71,5.72,.47);
  end.frame(u,2.24,7.09,11.93,1.06);
}
for (const z of [5.91,12.13]) end.band(.05,9.93,z,z+1.02);

// Hoofdingang. De deuren, het bovenlicht en het tweelicht liggen in diepe
// blindbogen. De drie smalle vensters volgen het verloop van de topgevel.
const front = edge(82,83);
front.niche(4.8,5.52,1.37,8.04,2.59,.18);
front.divided(4.8,4.71,1.42,7.72,2.23);
front.divided(4.8,5.01,9.36,15.92,2.32);
for (const u of [1.05,8.55]) {
  front.band(u-.54,u+.54,1.15,17.49,.45);
  for (const z of [2.4,8.15,16.28]) front.band(u-.74,u+.74,z,z+1.11,.59);
}
for (const z of [8.14,16.19]) front.band(.01,9.55,z,z+1.06,.43);
for (const u of [2.72,4.8,6.88]) front.frame(u,1.53,17.63,u===4.8 ? 21.67 : 19.02,.74);
// Oplopende deklijsten op het middenfront, aan de onderzijde afgeschuind.
for (const sign of [-1,1]) {
  details.push(hull([[0,24.02],[4.66,17.58]].flatMap(([u,z]) => [
    front.point(4.81+u*sign,.44,z-1.94), front.point(4.81+u*sign,-.31,z-.94),
    front.point(4.81+u*sign,-.31,z), front.point(4.81+u*sign,.44,z),
  ])));
}
for (const [f,width] of [[edge(80,81),5.78],[edge(84,85),5.95]]) {
  for (const u of [width/2-1.35,width/2+1.35]) {
    f.frame(u,1.78,2.05,7.81,.8);
    f.frame(u,1.78,9.56,15.21,.86);
  }
  for (const z of [8.12,15.38]) f.band(.03,width-.03,z,z+1.02,.37);
}

// De twee kopgevels en de gevels aan de open hoven.
const east = edge(91,0);
for (const u of [1.91,5.37,8.83]) {
  east.frame(u,2.11,1.86,5.72,.42);
  east.frame(u,2.11,7.02,11.9,1);
}
east.frame(5.37,2.36,12.92,16.22,1.16);
east.band(0,10.8,5.9,6.92);
const shortWest = facade(-58.15,-22.4,0,-1);
for (const u of [1.85,5.02,8.19]) {
  shortWest.niche(u,1.46,1.7,3.45);
  shortWest.frame(u,2.1,4.79,9.48,.5);
  shortWest.frame(u,2.12,10.8,16.59,1.04);
}
for (const z of [3.58,9.59,16.71]) shortWest.band(.14,9.98,z,z+1);
const courtW = facade(-34.54,-22.4,-1,0);
for (let i=0;i<7;i++) {
  for (const z of [2.32,7.2,12.11]) courtW.niche(1.7+i*3.35,1.94,z,z+3.81,.63);
}
courtW.band(.07,23.47,16.64,17.76);
const courtE = edge(4,5);
for (let i=0;i<6;i++) {
  const u = 1.66+3.23*i;
  courtE.frame(u,2.09,1.8,5.63,.43);
  courtE.frame(u,2.09,6.93,10.97,.81);
}
courtE.band(.08,19.32,5.78,6.76);
const rearEnd = facade(39.95,-22.29,-1,0);
for (const u of [1.75,4.95,8.15]) rearEnd.frame(u,2.1,6.3,11.77,.73);
const link = edge(8,9);
link.frame(3.35,3.37,1.53,5.37,1.16);
for (const u of [1.77,4.93]) for (const z of [6.21,10.65]) link.niche(u,1.81,z,z+3.46,.22);
const sideLink = edge(11,12);
for (const z of [2.03,6.59,11.15]) sideLink.niche(2.34,2.06,z,z+3.57,.27);
const rearGable = facade(4.79,-23.08,-1,0);
rearGable.frame(0,2.6,16.39,20.87,1.24);

// Parkzijde: bredere traveeën, vlakke kozijnen en terugliggende borstweringen.
// Op de hoek van het lage deel verandert zowel de hoogte als de traveemaat.
function hall(f,length,count,high,door=-1) {
  const pitch = length/count;
  const top = high ? 17.71 : 12.43;
  for (let i=0;i<count;i++) {
    const u = (i+.5)*pitch;
    if (i===door) {
      f.frame(u,pitch-1.26,1.46,5.55,.21);
    } else {
      f.niche(u,pitch-1.67,2.31,5.37,0,.34);
    }
    for (const z of high ? [6.93,12.11] : [6.87]) {
      f.niche(u,pitch-1.12,z,z+3.86,0,.16);
      const w = (pitch-2.37)/2;
      for (const sign of [-1,1]) f.niche(u+sign*(w+.91)/2,w,z+.2,z+3.72,0,.39);
    }
    if (i>0 && i%2===0) f.band(i*pitch-.46,i*pitch+.46,1.23,top-.63,.27);
  }
  f.band(.06,length-.06,top-1.18,top,.33);
  f.band(.11,length-.11,5.72,6.67,.24);
}
hall(edge(16,17),52.2,10,true);
hall(edge(17,18),12.04,2,false);
hall(edge(18,19),24.9,5,false,3);
hall(edge(13,16),25.27,5,true,1);
hall(edge(12,13),24.43,5,true,2);
const upperCourt = facade(-26.65,-12.29);
for (let i=0;i<5;i++) upperCourt.niche(2.45+i*4.74,2.62,13.4,16.72);

// De uitsparing boven op het westelijke plat is ook te zien in het DSM.
// De laatste vereenvoudiging verwijdert snijresten kleiner dan 0,1 mm op ware grootte.
const body = union(masses).intersect(footprint);
const solid = union([body,...details]).subtract(union(recesses))
  .subtract(box(-43.32,-29.95,18.19,-41.05,-27.14,21))
  .translate([0,0,-base]).simplify(.0001);
if (scale !== 1000 || solid.status() !== "NoError" || solid.genus() !== 0 || solid.decompose().length !== 1) {
  throw new Error("Verwacht één gesloten solid op schaal 1:1000");
}
const overhang = downFaces(solid,0);
if (overhang.length) throw new Error(JSON.stringify(overhang));

await writeLandmark({
  slug, base: 0,
  nodes: [["building:museumgebouw-van-der-werfpark",solid]],
  catalog: {
    name: "Museumgebouw aan het Van der Werfpark (Leiden)",
    origin, xAxis: [c,s], groundOffsetMetres: offset,
    groundSamplePoints: [[-45,-35],[-20,-35],[21,-35],[38,-35],[-35,16],[-25,18],[0,17],[20,17]],
    replacesBuildings: ["NL.IMBAG.Pand.0546100000041111"],
    showcase: { place: "Leiden", category: "museum", added: "2026-12-13" },
    description: "De oorsprong ligt onder de lichtstraat van de parkhal. X loopt langs de noordgevel 2,39° noordelijk van oost en Y wijst het park in. De straatvleugel heeft een ronde hoektoren, een steile torenkap, een middenrisaliet met kruisende kappen en een lager oosteinde. De tussenbouw verbindt deze vleugel met de hal onder twee gebogen lichtkappen. Vensters en portalen zijn benaderd als blinde nissen. Fijne roeden en dakbeslag zijn weggelaten.",
    realWorld: {
      bouwjaarBAG: 1905, maaiveldNAP: ground,
      parkhalLengteM: 64.31, parkhalDiepteM: 25.31, parkhalDakNAP: 17.86,
      lichtkapNAP: 20.65, nokWestNAP: 21.21, nokOostNAP: 16.72,
      hoekspitsNAP: 24.14, torennokNAP: 26.86, geveltopNAP: 24.17,
    },
    sources: [
      "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=93563.5,463269.64,93763.5,463469.64,EPSG:28992",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93563.5,463269.64,93763.5,463469.64&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93563.5,463269.64,93763.5,463469.64&WIDTH=400&HEIGHT=400",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=93563.5,463269.64,93763.5,463469.64&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000041111",
    ],
  },
});

// BAG via PDOK (Kadaster, CC0). Open buitenring, RD New, ook de boogpunten.
function bagRD() {
  return [
    [93704.338,463350.364], [93701.15,463350.3], [93701.18,463348.97], [93694.4,463348.7],
    [93694.42,463348.13], [93674.94,463347.36], [93674.81,463350.64], [93672.42,463350.54],
    [93672.33,463352.89], [93665.64,463352.61], [93665.63,463353.03], [93665.28,463353.03],
    [93665.09,463357.7], [93689.53,463358.46], [93689.47,463359.92], [93689.09,463369.51],
    [93688.52,463383.75], [93636.338,463381.57], [93624.27,463380.95], [93625.28,463356.02],
    [93629.51,463356.19], [93629.794,463348.926], [93606.184,463347.997], [93606.78,463334.441],
    [93606.78,463334.29], [93607.18,463334.29], [93607.18,463333.99], [93607.64,463333.99],
    [93607.681,463333.809], [93607.744,463333.635], [93607.829,463333.471], [93607.935,463333.318],
    [93608.058,463333.18], [93608.198,463333.059], [93608.353,463332.956], [93608.519,463332.874],
    [93608.694,463332.814], [93608.875,463332.776], [93609.06,463332.761], [93609.245,463332.77],
    [93609.427,463332.803], [93609.604,463332.858], [93609.773,463332.935], [93609.93,463333.033],
    [93610.074,463333.15], [93610.202,463333.284], [93610.311,463333.433], [93610.401,463333.595],
    [93610.47,463333.767], [93610.517,463333.946], [93610.54,463334.13], [93610.99,463334.18],
    [93610.97,463334.39], [93613.52,463334.66], [93613.56,463334.28], [93614.09,463334.34],
    [93614.07,463334.53], [93616.72,463334.81], [93616.76,463334.42], [93617.34,463334.49],
    [93617.32,463334.68], [93619.97,463334.96], [93620.02,463334.48], [93620.65,463334.55],
    [93620.63,463334.78], [93623.23,463335.05], [93623.28,463334.62], [93623.8,463334.67],
    [93623.77,463334.97], [93626.42,463335.25], [93626.48,463334.73], [93626.95,463334.78],
    [93626.92,463335.09], [93629.52,463335.35], [93629.55,463335.02], [93629.99,463335.07],
    [93630.05,463334.51], [93634.967,463334.727], [93634.92,463335.22], [93658.796,463336.29],
    [93659.01,463334.09], [93664.8,463334.32], [93664.9,463333.61], [93674.5,463333.96],
    [93674.45,463334.62], [93680.43,463334.91], [93680.33,463337.1], [93694.93,463337.81],
    [93694.95,463337.32], [93704.666,463337.538], [93704.938,463337.544], [93704.917,463337.992],
  ];
}

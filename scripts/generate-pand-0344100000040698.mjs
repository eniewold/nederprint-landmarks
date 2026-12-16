// Oudegrachtzijde van het postkantoorcomplex Neude, Utrecht.
// Lokale horizontale maten in m, alle hoogtes tot de laatste translatie in m NAP.
import {
  box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000040698";
const origin = [136535.4015, 456128.483]; // midden van de gemeenschappelijke oostgevel
const length = Math.hypot(60.552, 4.981);
const xAxis = [60.552 / length, 4.981 / length];
function local([x, y]) {
  const [c, s] = xAxis;
  return [c * (x - origin[0]) + s * (y - origin[1]),
          c * (y - origin[1]) - s * (x - origin[0])];
}
const baseNAP = 1.95;
const outline = bagRD().map(local);
const masses = [prism(outline, baseNAP, 17.51)];
const relief = [];
const cuts = [];

// Afkappen onder het vlak z = ax + by + c.
function below(solid, a, b, c) {
  const n = Math.hypot(a, b, 1);
  return solid.trimByPlane([a / n, b / n, -1 / n], -c / n);
}

// 3D BAG LoD2.2, vlakken nagerekend in het AHN. Beide nokken lopen
// iets schuin. Het westelijke eindschild van de noordkap draait sterker.
function endWing(sign, intercept, skew, peak, endX, endY, rake, slope) {
  const plane = (side) => [side * slope * skew, -side * slope, peak + side * slope * intercept];
  const body = box(-43, sign > 0 ? 18.8 : -32, 16, 1, sign > 0 ? 32 : -18.82, 39);
  const saddle = below(below(body, ...plane(1)), ...plane(-1));
  masses.push(below(saddle, 1.74, 1.74 * rake, peak - 1.74 * (endX + rake * endY)));
  return plane(sign);
}
const north = endWing(1, 24.57, 0.0084, 31.19, -33.4, 24.29, 0.078, 1.735);
const south = endWing(-1, -24.59, 0.0058, 31.16, -31.02, -24.77, -0.02, 1.747);

// Verbindingskap met kilgoten waar de schuine vlakken elkaar snijden.
const westSlope = [1.737, 1.737 * 0.006, 31.17 + 1.737 * 9.95];
const eastSlope = [-1.737, -1.737 * 0.006, 31.17 - 1.737 * 9.95];
masses.push(below(below(box(-15.68, -24.57, 16.3, -5.51, 24.51, 39),
  ...westSlope), ...eastSlope));

// Lichtstraten aan de voet van de kap, met de hogere verbindingsstukken.
for (const side of [-1, 1]) {
  const y = side * 18.95;
  const inner = side * 16.97;
  masses.push(below(box(-31.5, Math.min(y, inner), 16, -15.25, Math.max(y, inner), 20),
    0, side * 0.21, 17.94 - side * 0.21 * inner));
}
masses.push(
  below(box(-17.54, -18.9, 16.3, -15.45, 18.92, 20), 0.28, 0.003, 22.65),
  box(-22.45, 10.74, 16.6, -20.24, 19.2, 20.56),
  prism([[-24.93,-19.2],[-20.47,-19.2],[-18.96,-11.2],[-23.23,-11.2]], 16.3, 20.55),
  box(-19.96,-9.54,16.3,-15.31,-7.21,20.56),
);

// De langgerekte, afgeronde trappenhuizen hebben een flauw geknikt dak.
// De BAG bepaalt de buitenbocht aan het water. Het vrije einde aan de
// binnenplaats volgt een halve cirkel, ook in het dakvlak.
function stair(west, east, cy, radius, crown) {
  const arc = Array.from({length: 13}, (_, i) => {
    const a = Math.PI * (i / 12 - 0.5);
    return [east + radius * Math.cos(a), cy + radius * Math.sin(a)];
  });
  const plan = [[west - 3.4, cy - radius], ...arc, [west - 3.4, cy + radius]];
  masses.push(hull([...ring3(plan, 16.5), ...ring3(plan, 22.51),
    [west - 1.12, cy, crown], [east + 0.45, cy, crown]]));
}
stair(-38.3, -32.34, 16.15, 2.85, 23.23);
stair(-36.99, -31.69, -16.64, 2.86, 23.11);

// Glazen hal loopt door in het buurpand. Alleen de westelijke strook,
// plus twee verschillende schachten en het platte dak langs de goot.
masses.push(
  box(-5.94, -21.2, 16, 1, 21.3, 23.55),
  below(box(-2.28, -15.1, 22.3, 1, 14.82, 26), 0.52, 0.002, 24.79),
  box(-5.35, -12.91, 23.1, -2.13, -6.68, 27.36),
  box(-4.81, -4.43, 23.1, -2.22, 4.22, 25.91),
  box(-4.71, -23.38, 22.9, 0.4, -18.64, 28.83),
  prism([[-4.32,18.42],[-2.63,18.42],[-2.63,19.29],[-0.84,19.29],
    [-0.84,20.68],[-4.32,20.68]], 23.2, 32.19),
  box(-5.61, -18.9, 22.9, -4.08, -15.4, 34.86),
);
// Bundel de fijne glasroeden tot brede ribben binnen de pandgrens.
for (let i=-6; i<=6; i++) {
  const y = 2.24*i;
  masses.push(below(box(-2.16,y-0.46,23.33,0.3,y+0.46,26),0.52,0.002,25.09));
}
// Afgeschuinde onderzijde van de schachtkop.
masses.push(hull([...ring3(rect(-5.55,-18.77,-4.14,-15.53),33.49),
                  ...ring3(rect(-5.85,-19.14,-3.84,-15.16),33.98),
                  ...ring3(rect(-5.85,-19.14,-3.84,-15.16),34.97)]));

// Op het hoge platte dak ligt een U-vormig kanaal met technische kasten.
masses.push(
  prism([[-37,-12.3],[-32.61,-12.3],[-32.61,-11.56],[-19.47,-11.56],
         [-19.47,11.07],[-33.27,11.07],[-33.27,11.68],[-37,11.68]], 16.34, 27.62),
  prism([[-34.18,-5.58],[-23.72,-5.58],[-23.72,-4.05],[-32.36,-4.05],
         [-32.36,9.78],[-34.18,9.78]], 27.12, 28.74),
  box(-30.77,5.75,27.28,-28.87,10.05,28.67),
  box(-27.94,5.8,27.18,-26.96,7.36,28.63),
  box(-32.68,-10.28,27.15,-30.74,-8.32,28.6),
  box(-24.31,-10.66,27.24,-19.72,10.19,28.12),
  box(-23.76,-5.91,27.21,-19.85,-3.55,29.76),
  box(-22.66,-2.64,27.42,-19.67,2.37,29.56),
  box(-22.66,7.94,27.32,-19.67,10.88,29.68),
);
for (const y of [-10.12, 3.32, 5.96]) masses.push(box(-24.12,y,27.52,-19.8,y+0.97,29.04));
for (const y of [-1.15, 0.91, 9.41]) cuts.push(prism(circle([-21.17,y],0.55,16),29.12,30.5));
for (const y of [-3.32,-1.16,1.0,3.16]) masses.push(prism(circle([-3.56,y],0.6,16),25.41,26.42));

// Dakvensters met een verzonken sponning evenwijdig aan het dakvlak.
// De negge wordt verticaal uitgesneden, zodat er geen vrijhangende rand is.
function skylight(plane, x, y, w, h) {
  const [a,b,c] = plane;
  const panel = (dw,dh,z0,z1) => {
    const corners = rect(x-dw/2,y-dh/2,x+dw/2,y+dh/2);
    return hull([z0,z1].flatMap(dz => corners.map(([u,v]) => [u,v,a*u+b*v+c+dz])));
  };
  cuts.push(panel(w,h,-0.34,1), panel(w-0.62,h-0.38,-0.89,0.5));
}
for (const [x,w] of [[-29.1,1.78],[-23.93,1.68],[-18.93,2.52],[-12.48,2.1],[-2.69,2.43]]) {
  skylight(north,x,27.06+0.0084*x,w,1.42);
}
for (const x of [-28.36,-23.48,-18.56,-12.27]) skylight(south,x,-27.41+0.0058*x,2.26,1.34);
for (const y of [-10.24,-5.14,-0.04,5.06,10.16,15.26]) skylight(westSlope,-13.21-0.006*y,y,1.29,2.03);

// Gevelstelsel. t loopt langs de gevel, d is positief naar buiten.
// Bij de kop van elke nis loopt de dagkant sneller omhoog dan naar voren.
// Ook een segmentboog is daarmee zonder brug of horizontaal plafond te printen.
function facade(x,y,dx,dy,nx,ny) {
  function pt(t,d,z) { return [x+t*dx+d*nx, y+t*dy+d*ny, z]; }
  function niche(t,w,foot,head,rise=0,depth=0.38,front=0.52) {
    const profile = (d) => {
      const top = head + 1.24*d;
      const shape = [[-1,foot],[1,foot],[1,top-rise],[-1,top-rise]];
      if (rise) shape.push(...[-0.82,-0.5,0,0.5,0.82].map(u => [u,top-rise*u*u]));
      return shape.map(([u,z]) => pt(t+u*w/2,d,z));
    };
    cuts.push(hull([...profile(-depth),...profile(front)]));
  }
  function ledge(t,w,z,h,out=0.32) {
    const ends = [-1,1].flatMap(k => {
      const u = t+k*w/2;
      return [pt(u,-0.29,z-0.42),pt(u,out,z+1.32*out),pt(u,out,z+h),pt(u,-0.29,z+h)];
    });
    relief.push(hull(ends));
  }
  return {niche,ledge};
}

// Langsgevels. Zes traveeën en een eindrisaliet per gevel. De openingen
// zijn een interpretatie op printschaal, niet ingemeten gevelaanzichten.
function street(sign,start,end,corner,width) {
  const northSide = sign > 0;
  const wall = facade(0,northSide ? 30.368 : -30.275,1,northSide ? 0.0087 : 0.0055,0,sign);
  const bay = (end-start)/6;
  const mid = (start+end)/2;
  wall.ledge(mid,end-start,19.93,1.04,0.37);
  wall.ledge(mid,end-start-0.54,9.33,0.96,0.23);
  for (let i=0;i<6;i++) {
    const t = start+(i+0.5)*bay;
    const door = northSide ? i===1 || i===4 : i===0;
    // Aan de smalle zuidzijde hogere borstweringen en kleinere vensters.
    if (!northSide && !door) {
      for (const k of [-1,1]) {
        wall.niche(t+k*1.04,1.15,6.63,9.02,0.17);
        wall.niche(t+k*1.04,1.25,11.38,14.61);
        wall.niche(t+k*1.04,1.25,15.92,18.86);
      }
      wall.ledge(t,3.88,10.4,0.94,0.2);
      wall.ledge(t,3.88,15.01,0.9,0.2);
      continue;
    }
    const sill = door ? 4.77 : northSide ? 5.67 : 5.14;
    const span = bay-1.23;
    // Brede onderpui met segmentboog en terugliggend tweelicht.
    wall.niche(t,span,sill,9.24,0.81,0.18);
    const pane = (span-1.15)/2;
    for (const k of [-1,1]) {
      const u = t+k*(pane+0.95)/2;
      wall.niche(u,pane,sill+0.04,8.64,0.39,0.41);
      wall.niche(u,pane,10.81,14.61,0.32);
      wall.niche(u,pane,15.58,18.86,0.21);
    }
    wall.ledge(t,span+0.1,14.62,0.93,0.19);
    if (i!==0) wall.ledge(t-bay/2,0.95,10.31,9.36,0.23);
    if (door) {
      wall.ledge(t,span+0.34,9.34,1.26,0.56);
      wall.ledge(t-span/2-0.38,0.91,4.14,5.61,0.31);
      wall.ledge(t+span/2+0.38,0.91,4.14,5.61,0.31);
    }
  }
  const cornerWall = facade(0,northSide ? 30.824 : -30.735,1,northSide ? 0.006 : 0.002,0,sign);
  cornerWall.ledge(corner,width,19.18,1.05);
  cornerWall.niche(corner,width-1.29,4.72,9.13,0.91,0.4);
  cornerWall.niche(corner,width-1.53,10.27,18.38,1.05,0.16);
  for (const k of [-1,1]) {
    cornerWall.niche(corner+k*1.04,1.08,10.6,17.74,0.34,0.4);
  }
}
street(1,-39.17,-5.47,-2.71,4.97);
street(-1,-36.57,-5.05,-2.49,4.53);

// Westelijke koppen met iets vooruitstekende middenvelden in de BAG.
for (const [x,y,skew] of [[-39.43,24.17,-0.0777],[-37.14,-24.72,0.0205]]) {
  const head = facade(x,y,skew,1,-1,0);
  head.ledge(0,5.84,19.08,1.14,0.34);
  head.niche(0,4.48,5.37,9.65,0.94);
  for (const k of [-1,0,1]) head.niche(k*1.98,1.07,10.81,18.13-0.86*Math.abs(k),0.52);
  head.ledge(0,5.17,9.66,0.97);
}

// Cilindrische uiteinden. De sleuven volgen elk hun eigen raakvlak.
// De zijstroken lopen door op de rechte flanken naast de diepe inspringingen.
for (const [x,y,dir] of [[-38.29,16.18,-1],[-36.98,-16.73,1]]) {
  for (const a of [-1.04,0,1.04]) {
    const nx = -Math.cos(a), ny = Math.sin(a);
    const tower = facade(x+2.6*nx,y+2.6*ny,-ny,nx,nx,ny);
    for (const z of [6.24,11.38,16.52]) tower.niche(0,1.33,z,z+4.18,0.36,0.39);
  }
  const flank = facade(x,y+dir*2.65,1,0,0,dir);
  for (const t of [1.32,3.54]) {
    for (const z of [6.24,11.38,16.52]) flank.niche(t,1.16,z,z+4.18,0.36,0.44);
  }
}

// Nieuwe gevel aan de gracht. Hoge penanten, verdiepte glasstroken,
// dubbele toegangsdeuren en een door een schuine kraag gedragen luifel.
const canal = facade(-36.519,-0.312,0.0008,1,-1,0);
canal.ledge(0,23.47,26.26,1.29,0.28);
canal.ledge(0,23.34,10.08,0.98,0.28);
for (let i=-5;i<=5;i++) {
  const t = 2.091*i;
  for (const z of [11.42,16.43,21.44]) canal.niche(t,1.14,z,z+4.07,0,0.4);
  if (Math.abs(i)>1) canal.niche(t,1.14,5.86,9.87);
  if (i<5) canal.ledge(t+1.0455,0.93,11.14,15.16,0.29);
}
canal.niche(0,6.14,5.21,9.97,0,0.16);
for (const t of [-1.47,1.47]) canal.niche(t,1.98,5.24,9.28,0,0.4);
canal.ledge(0,7.36,10.03,1.38,0.87);
for (const t of [-3.23,3.23]) canal.ledge(t,0.96,4.82,5.81,0.35);

// Ook de twee zijkanten en de binnenzijde van de hoge dakopbouw zijn vrij.
for (const side of [-1,1]) {
  const wall = facade(0,side>0 ? 11.07 : -11.56,1,0,0,side);
  for (const t of [-31.2,-28.76,-26.32,-23.88,-21.44]) {
    wall.niche(t,1.32,21.53,25.88);
  }
}
const court = facade(-19.47,0,0,1,1,0);
for (let i=-4;i<=4;i++) court.niche(i*2.38,1.31,21.49,25.98);

// Snij op de volledige pandring vóór toevoeging van het gevelreliëf.
const core = union(masses).intersect(prism(outline,baseNAP-1,40));
const solid = union([core,...relief]).subtract(union(cuts)).translate([0,0,-baseNAP]).simplify(0.0001);
// Controleer ook de precisie die de beide bestandsformaten gebruiken.
// Twee in double verschillende punten mogen in float32 niet samenvallen.
const mesh = solid.getMesh();
const seen = new Set();
for (let i=0; i<mesh.vertProperties.length; i+=mesh.numProp) {
  const key = mesh.vertProperties.slice(i,i+3).join(",");
  if (seen.has(key)) throw new Error("Samenvallende exportpunten op " + key);
  seen.add(key);
}
const overhang = downFaces(solid,0);
if (solid.decompose().length !== 1 || solid.genus() !== 0 || overhang.length) {
  throw new Error(JSON.stringify({status:solid.status(),parts:solid.decompose().length,genus:solid.genus(),overhang}));
}
await writeLandmark({
  slug, base: 0, nodes: [["building:postkantoor-oudegracht", solid]],
  catalog: {
    name: "Voormalig hoofdpostkantoor Neude – Oudegrachtzijde",
    origin, xAxis, groundOffsetMetres: -0.2,
    groundSamplePoints: [[-8,-32],[-9,-32],[-14,-32],[-32,-32],[-38,0],[-38,8],[-34,32],[-20,32],[-5,32]],
    replacesBuildings: ["NL.IMBAG.Pand.0344100000040698"],
    showcase: { place: "Utrecht", category: "architectuur", added: "2026-12-16" },
    description: "Westelijk deel van het postkantoorcomplex aan de Neude. De oorsprong ligt halverwege de lange oostelijke scheidingsmuur op maaiveldniveau. +X wijst haaks daarop naar het oostnoordoosten en +Y langs de muur naar het noordnoordwesten. Twee schildkappen sluiten met kilgoten aan op de verbindingskap. Aan de Oudegracht flankeren twee ronde trappenhuizen het hogere bouwdeel met plat dak. Kozijnen, portalen en installaties zijn vereenvoudigd. Het aansluitende pand met de rest van de glazen kap en de gevel aan de Neude valt buiten het model.",
    realWorld: {
      bouwjaarBAG: 1913, lengteScheidingsmuurM: +length.toFixed(3),
      onderkantNAP: baseNAP, nokkenNAP: [31.19,31.16,31.17],
      dakhellingGraden: 60, platDakNAP: 27.62, trappenhuizenNAP: [23.23,23.11],
      lageBinnenhovenNAP: 17.51, hoogsteSchachtNAP: 34.97,
    },
    sources: [
    "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136398.64,456029.9,136598.64,456229.9,EPSG:28992",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136398.64,456029.9,136598.64,456229.9&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136398.64,456029.9,136598.64,456229.9&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136398.64,456029.9,136598.64,456229.9&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000040698",
    ],
  },
});

// BAG via PDOK, buitenring in RD zonder herhaling van het eerste punt.
function bagRD() {
  return [
    [136493.637, 456152.36], [136494.608, 456146.33], [136494.789, 456146.359],
    [136495.173, 456146.42], [136495.222, 456146.192], [136495.14, 456146.171],
    [136495.541, 456144.071], [136495.092, 456143.967], [136494.668, 456143.786],
    [136494.281, 456143.535], [136493.943, 456143.222], [136493.665, 456142.854],
    [136493.454, 456142.444], [136493.317, 456142.004], [136493.258, 456141.547],
    [136493.279, 456141.086], [136493.314, 456140.882], [136493.496, 456140.437],
    [136493.749, 456140.029], [136494.066, 456139.668], [136494.438, 456139.365],
    [136494.856, 456139.128], [136495.307, 456138.963], [136495.779, 456138.875],
    [136496.26, 456138.866], [136496.604, 456138.91], [136497.24, 456138.943],
    [136497.251, 456138.701], [136500, 456138.963], [136500.493, 456139.01],
    [136501.276, 456139.085], [136501.414, 456137.353], [136498.061, 456137.079],
    [136498.099, 456136.615], [136498.4, 456132.924], [136499.65, 456117.579],
    [136499.953, 456113.854], [136500.001, 456113.265], [136500.137, 456113.277],
    [136500.51, 456113.309], [136503.949, 456113.606], [136504.095, 456112.013],
    [136500.824, 456111.765], [136500.837, 456111.597], [136500.61, 456111.58],
    [136500.236, 456111.552], [136500.019, 456111.535], [136500, 456111.701],
    [136499.525, 456111.658], [136499.518, 456111.391], [136499.33, 456111.356],
    [136498.892, 456111.217], [136498.484, 456111.005], [136498.12, 456110.725],
    [136497.809, 456110.386], [136497.562, 456109.998], [136497.385, 456109.574],
    [136497.284, 456109.126], [136497.263, 456108.666], [136497.322, 456108.21],
    [136497.458, 456107.771], [136497.668, 456107.363], [136497.946, 456106.997],
    [136498.283, 456106.684], [136498.67, 456106.435], [136499.093, 456106.256],
    [136499.541, 456106.153], [136500, 456106.129], [136500.262, 456106.136],
    [136500.522, 456106.169], [136500.664, 456104.136], [136500.764, 456104.151],
    [136500.794, 456103.881], [136500.412, 456103.864], [136500.221, 456103.856],
    [136500.598, 456097.753], [136500.799, 456097.759], [136501.118, 456097.768],
    [136501.133, 456097.51], [136501.2, 456095.09], [136524.306, 456097.135],
    [136533.014, 456097.881], [136533.079, 456097.447], [136537.937, 456097.853],
    [136537.892, 456098.207], [136532.911, 456158.759], [136532.854, 456159.203],
    [136527.575, 456158.736], [136527.597, 456158.262], [136502.106, 456155.945],
    [136500.906, 456155.836], [136500, 456155.754], [136498.684, 456155.634],
    [136497.915, 456155.564], [136496.649, 456155.449], [136496.23, 456155.411],
    [136494.93, 456155.293], [136493.591, 456155.171], [136493.853, 456153.74],
    [136494.05, 456152.662], [136494.138, 456152.683], [136494.15, 456152.448],
  ];
}

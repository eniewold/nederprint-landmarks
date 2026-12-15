// Gebouw voor Kunsten en Wetenschappen, Mariaplaats, Utrecht.
// node scripts/generate-pand-0344100000051161.mjs [--out reproduce]
import {
  box, circle, dome, downFaces, hull, prism, rect, ring3, scale, union, writeLandmark,
} from "./efteling-kit.mjs";

const slug = "pand-0344100000051161";
const id = "NL.IMBAG.Pand.0344100000051161";
const origin = [136496.3435, 455748.8175]; // Midden tussen de ZW- en NO-hoek.
const angle = 0.3569; // Richting lange nokken en zuidgevel in RD, radialen.
const xAxis = [Math.cos(angle), Math.sin(angle)];
const [c, s] = xAxis;
const local = ([x, y]) => [
  (x - origin[0]) * c + (y - origin[1]) * s,
  (y - origin[1]) * c - (x - origin[0]) * s,
];
const ground = 3.61;
const z = nap => nap - ground;
const base = -0.24;
const built = [prism(bagRing().map(local), base, z(20.02))];
const cuts = [];

// Kappen. De noklijnen volgen het AHN en de dakvlakken van 3DBAG
// (© 3DBAG by tudelft3d and 3DGI, CC BY 4.0). De noord- en zuidkap
// delen hun oostelijke eindschild met het dwarsdak aan de Mariaplaats.
const ridge = z(23.78);
const middle = z(23.75);
const gutter = z(19.82);
const west = -19.02, east = 19.02, back = -12.78, front = 13.28;
const south = -12.33, north = 12.28;
function hip(outline, a, b, top = ridge) {
  return hull([...ring3(outline, 15.83), ...ring3(outline, gutter),
    [...a, top], [...b, top]]);
}

built.push(
  hip(rect(west, -18.01, east, -6.65), [back, south], [front, south]),
  hip(rect(west, 6.55, east, 18.01), [back, north], [front, north]),
  hip(rect(7.54, -18.01, east, 18.01), [front, south], [front, north])
    .intersect(box(9.58, -19, 15.7, 20, 19, 21)),
  hip(rect(west, -6.37, 7.31, 6.46), [back, 0.04], [1.01, 0.04], middle),
);

// Twee flauw hellende stroken langs de binnenzijden van de buitenkappen.
// De stroken lopen in het westen uit in hetzelfde schild als de grote kap.
for (const dir of [-1, 1]) {
  const edge = 6.54 * dir, inner = 10.02 * dir;
  const apron = hull([[west, edge], [11.4, edge], [11.4, inner], [west, inner]]
    .flatMap(([x, y]) => [[x, y, 15.86], [x, y, z(y === edge ? 21.31 : 21.66)]]));
  const slope = (ridge - gutter) / (back - west);
  const distance = (slope * west - gutter) / Math.hypot(slope, 1);
  built.push(apron.trimByPlane([slope, 0, -1], distance));
}

// Handhaaf de gemeten hoogte, geef ook de laatste printlaag een volle
// nokvorst. De drie buitenste nokken sluiten met verstekvrije hoeken aan.
const half = 0.47;
for (const y of [south, north]) {
  built.push(box(back-half, y-half, 19.31, front+half, y+half, ridge));
}
built.push(box(front-half, south, 19.31, front+half, north, ridge),
  box(back-half, 0.04-half, 19.31, 1.01+half, 0.04+half, middle));

// Daklichten als ondiepe sponning met een evenwijdige bodem. Alle zijden
// van een uitsparing lopen verticaal. De dagmaat blijft ten minste 0,9 m.
function skylight(x, y, w, h, plane, depth = 0.29) {
  const corners = rect(x - w/2, y - h/2, x + w/2, y + h/2);
  cuts.push(hull(corners.flatMap(([u, v]) =>
    [[u, v, 21.5], [u, v, plane(u, v) - depth]])));
}
for (let i = -3; i <= 3; i++) {
  skylight(16.76, i * 3.76, 1.22, 1.42, x =>
    ridge - (x - front) * (ridge - gutter) / (east - front));
}
for (const x of [-10.87, -7.15, -3.4, 11.32]) {
  skylight(x, -16.04, 1.43, 1.18, (_, y) =>
    ridge + (y - south) * (ridge - gutter) / (18.01 + south));
}
skylight(5.48, 0, 1.14, 1.18, x => middle - (x - 1.01) * (middle - gutter) / 6.30);
for (let i = 0; i < 5; i++) {
  skylight(-11.34 + 2.68*i, 1.32, 1.75, 1.36,
    (_, y) => middle - (y - 0.04) * (middle - gutter) / 6.42, 0.22);
}

// Vier luchtkasten met ronde kappen, twee kleinere opstanden in de kil
// en twee afvoeren aan de zuidkant. Hoogtes van de kasten in m NAP.
for (const [x, y, w, top, cap, dx] of [
  [0.19, -10.18, 2.36, 23.22, 23.76, 0.43],
  [3.77, -10.18, 2.34, 23.26, 23.89, 0.14],
  [3.64, 10.54, 2.30, 23.32, 23.82, 0.13],
  [7.28, 10.54, 3.05, 23.31, 23.99, 0.63],
]) {
  built.push(box(x-w/2, y-1.22, 16.23, x+w/2, y+1.22, z(top)),
    prism(circle([x+dx, y+Math.sign(y)*0.27], 0.64, 16), z(top)-0.25, z(cap)));
}
for (const y of [-4.02, 4.02]) built.push(box(7.86, y-0.7, 16, 8.86, y+0.7, z(21.54)));
built.push(box(-15.68, -8.67, 16, -14.67, -7.61, z(22.36)),
  box(-9.24, -11.72, 16, -8.24, -10.68, z(24.10)));

// Omlopende lijsten met afgeschuinde onderkant. Drie overlappende
// rechthoeken volgen het hoofdvolume en de vier ondiepe risalieten.
function course(top, lip, face) {
  for (const [x0, y0, x1, y1] of [
    [-19.04, -18.04, 19.04, 18.03], [-9.6, -18.27, 9.6, 18.26],
    [-19.30, -6.01, 19.38, 6.02],
  ]) {
    const ring = (d, h) => ring3(rect(x0-d, y0-d, x1+d, y1+d), h);
    const belt = hull([...ring(-0.15, top-face-1.55*(lip+0.15)),
      ...ring(lip, top-face), ...ring(lip, top)]);
    // Geen plaat over de kilgoten. De binnenrand verdwijnt in het dak.
    built.push(belt.subtract(box(-17.72, -16.78, -2, 17.72, 16.78, 22)));
  }
}
course(0.94, 0.21, 0.37);
course(5.23, 0.35, 0.36);
course(15.54, 0.27, 0.28);
course(z(20.42), 0.62, 0.47);

// Gevelstelsel van buiten gezien. d is positief naar binnen. Alle
// bovendorpels, ook in een rondboog, stijgen naar buiten met 1,27 : 1.
// De geleding en kozijnen zijn een interpretatie op basis van de
// risalieten en het ritme van de daklichten, geen ingemeten opstand.
function facade(nx, ny, wall, offset, side, entrance) {
  const point = (u, d, h) => [(wall-d)*nx - u*ny, (wall-d)*ny + u*nx, h];
  function band(u, w, start, top, lip, depth) {
    const profile = [[0.18, start-0.25], [-lip, start+1.32*lip],
      [-lip, top], [0.18, top]];
    built.push(hull(profile.flatMap(([d, h]) =>
      [point(u-w/2, d-depth, h), point(u+w/2, d-depth, h)])));
  }
  function niche(u, width, foot, head, rise, recess, depth) {
    const n = rise ? 12 : 1;
    const curve = Array.from({length: n+1}, (_, i) => {
      const t = Math.PI*i/n;
      return [u + width/2*Math.cos(t), head - rise*(1-Math.sin(t))];
    });
    cuts.push(hull([-1.52, recess].flatMap(d => [
      point(u-width/2, d-depth, foot), point(u+width/2, d-depth, foot),
      ...curve.map(([p, h]) => point(p, d-depth, h-1.27*d)),
    ])));
  }

  // De beide lange zijden hebben een breder middenvak dan de kopgevels.
  const centres = side ? [-7.48, -3.74, 0, 3.74, 7.48] : [-3.75, 0, 3.75];
  const wings = side ? [11.24, 14.28, 17.32] : [7.9, 11.69, 15.48];
  function bay(u, centre) {
    const d = centre ? offset : 0;
    const door = centre && entrance;
    const narrow = side && !centre;
    const w = narrow ? 2.06 : 2.55;
    const tall = centre && !side;

    // Benedenvenster met aparte negge, dieper portaal aan het plein.
    const bottom = door ? 0.32 : 1.18;
    const span = door ? 2.64 : w-0.21;
    niche(u, span, bottom, 4.48, door ? 1.25 : 0.45, 0.18, d);
    niche(u, span-0.48, bottom+0.07, 4.21, door ? 1.01 : 0.33, door ? 0.89 : 0.46, d);

    // Hoge zaalvensters met omlijsting, onderdorpel, kalf en booglicht.
    const head = tall ? 13.04 : 11.42;
    const rise = tall ? 1.29 : 1.02;
    band(u, w+0.04, 5.37, 5.99, 0.23, d);
    niche(u, w, 6.02, head, rise, 0.17, d);
    niche(u, w-0.5, 6.25, head-rise-1.52, 0, 0.52, d);
    niche(u, w-0.5, head-rise-0.79, head-0.23, rise-0.19, 0.52, d);
    if (!tall) {
      niche(u, w-0.17, 12.47, 14.69, 0, 0.17, d);
      niche(u, w-0.66, 12.65, 14.48, 0, 0.45, d);
    }
  }
  for (const u of centres) bay(u, true);
  for (const u of wings) {
    bay(-u, false);
    bay(u, false);
  }
  // Hoekblokken en pilasters begrenzen de drie velden. Aan het plein
  // staan vier aangehechte halfzuilen op verzwaarde pijlers.
  for (const sign of [-1, 1]) {
    const corner = sign * (side ? 18.54 : 17.54);
    band(corner, 0.94, 0.97, 15.33, 0.19, 0);
    if (side) {
      band(9.45*sign, 1.03, 0.91, 15.33, 0.3, offset);
    } else {
      for (const u of [1.875*sign, 5.625*sign]) {
        band(u, 1.12, 0.72, 5.28, entrance ? 0.62 : 0.29, offset);
        if (entrance) {
          const [x, y] = point(u, -offset-0.06, 0);
          built.push(dome([x, y], [
            [0.49, 5.11], [0.68, 5.43], [0.68, 5.82], [0.56, 6.05],
            [0.49, 13.68], [0.72, 14.09], [0.72, 14.44],
          ], 20));
        } else {
          band(u, 0.97, 5.05, 14.44, 0.32, offset);
        }
      }
      band(6.15*sign, 0.92, 0.83, 15.33, 0.28, 0);
    }
  }
  if (!side) {
    band(0, 12.87, 13.39, 14.82, entrance ? 0.85 : 0.44, offset);
    band(0, 12.94, 4.34, 5.34, entrance ? 0.72 : 0.44, offset);
  }
}
facade(1, 0, 19.04, 0.34, false, true);
facade(-1, 0, 19.04, 0.26, false, false);
facade(0, 1, 18.03, 0.23, true, false);
facade(0, -1, 18.04, 0.23, true, false);

const solid = union(built).subtract(union(cuts)).simplify(0.00015);
if (scale !== 1000) throw Error("Dit ontwerp is bedoeld voor 1:1000.");
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0)
  throw Error("Controleer de aansluiting van gevels en kappen: " + solid.status() + " " + solid.genus());
const overhang = downFaces(solid, base);
if (overhang.length) throw Error("Overhang boven 45 graden: " + JSON.stringify(overhang));
console.log("building:K&W", solid.status(), "overhang > 45°:", overhang.length);

await writeLandmark({
  slug, base, title: "K&W Utrecht", nodes: [["building:K&W", solid]],
  catalog: {
    name: "Gebouw voor Kunsten en Wetenschappen (Utrecht)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-21,-12], [-21,10], [-12,-20], [12,-20], [21,-12], [21,12], [-8,22], [8,22]],
    replacesBuildings: [id],
    showcase: {place: "Utrecht", category: "podium", added: "2026-12-14"},
    description: "Vrijstaand zaalgebouw aan de Mariaplaats. De oorsprong ligt halverwege de zuidwestelijke en noordoostelijke BAG-hoek op maaiveld. X volgt de lange nokken naar het oostnoordoosten, richting plein. Drie schildkappen, een dwarskap, lage aansluitingen, daklichten en luchtkasten liggen boven vier risalieten. De boogkozijnen en het portaal met halfzuilen zijn geschat. Fijn lijstwerk, glasroeden en interieur zijn weggelaten.",
    realWorld: {
      groundNapM: ground, footprintSizeM: [38.68, 36.53],
      eavesNapM: 20.42, ridgeNapM: 23.78, centralRidgeNapM: 23.75,
      ridgeHeightM: ridge, highestPointNapM: 24.10, foundationDepthM: -base,
    },
    attribution: "BAG via PDOK, AHN DSM en DTM, PDOK Luchtfoto Actueel als beeldreferentie. Dakmaten mede afgeleid van © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).",
    sources: sourceUrls(),
  },
});

// BAG via PDOK, buitenring in RD (EPSG:28992), zonder dubbel sluitpunt.
function bagRing() {
  return [
    [136484.138, 455727.058], [136484.805, 455725.27], [136488.503, 455726.649],
    [136493.642, 455728.565], [136493.723, 455728.349], [136495.326, 455728.947],
    [136497.701, 455729.832], [136499.07, 455730.342], [136499.257, 455730.412],
    [136500, 455730.689], [136511.716, 455735.052], [136511.636, 455735.269],
    [136520.357, 455738.518], [136520.492, 455738.568], [136516.289, 455749.83],
    [136516.604, 455749.947], [136512.395, 455761.228], [136512.081, 455761.111],
    [136507.882, 455772.365], [136500, 455769.423], [136499.047, 455769.068],
    [136498.968, 455769.281], [136480.987, 455762.573], [136481.067, 455762.358],
    [136472.224, 455759.052], [136474.019, 455754.221], [136476.407, 455747.792],
    [136476.163, 455747.702], [136476.555, 455746.652], [136480.357, 455736.456],
    [136480.601, 455736.546], [136480.913, 455735.709], [136482.417, 455731.674],
    [136482.908, 455730.359], [136483.612, 455728.469],
  ];
}

function sourceUrls() {
  return [
    "https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136393.17,455642.27,136593.17,455842.27,EPSG:28992",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136393.17,455642.27,136593.17,455842.27&WIDTH=400&HEIGHT=400",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136393.17,455642.27,136593.17,455842.27&WIDTH=1250&HEIGHT=1250&FORMAT=image/png",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136393.17,455642.27,136593.17,455842.27&WIDTH=400&HEIGHT=400",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000051161",
  ];
}

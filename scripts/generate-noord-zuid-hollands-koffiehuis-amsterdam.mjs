// Noord-Zuid Hollands Koffiehuis · Stationsplein · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
import { prism, rect, circle, box, hull, ring3, place, hipRoof, spire } from "./efteling-kit.mjs";
import { stationseiland } from "./stationseiland.mjs";

const { basis, massa, gevel, schrijf } = stationseiland(0.03);

// De contour van het complex, met verspringingen bij de beide steigers.
const steiger = [
  [-9.51, 3.68], [-10.11, 2.26], [-15.91, 2.25], [-28.48, 7.65],
  [-31.64, 0.32], [-33.6, -0.41], [-35.7, 0.54], [-34.62, -6.85],
  [-30.68, -6.26], [-30.32, -8.77], [-26.28, -8.19], [-25.73, -9.03],
  [-24.65, -8.83], [-24.3, -7.18], [-17.8, -6.53], [-17.33, -11.57],
  [1.64, -11.56], [1.62, -7.75], [20.3, -10.48], [24.05, -1.67],
  [22.4, -0.95], [23.01, 0.43], [22.28, 0.76], [23.71, 3.98],
  [26.1, 2.91], [29.1, 9.89], [19.95, 13.82], [21.33, 17.03],
  [16.72, 19.02], [15.46, 16.09], [11.55, 17.77], [8, 8.97],
  [6.24, 9.74], [1.59, -1.09],
];
massa.push(prism(steiger, basis, 3.28));

// Hoofdgebouw op het water. De uitstekende zijgevel van het paviljoen
// is aan de havenkant opgebouwd uit een middentop en twee galerijen.
massa.push(box(-17.29, -11.49, basis, 1.57, 2.14, 7.63));
massa.push(place(hipRoof(18.78, 13.55, 7.55, 11.31, 5.19), { at: [-7.86, -4.675, 0] }));
massa.push(box(-11.82, -8.74, 6.72, -4.05, -0.86, 9.35));
massa.push(hull([
  ...ring3(rect(-11.82, -8.74, -4.05, -0.86), 9.28),
  ...ring3(rect(-8.51, -5.38, -7.39, -4.26), 13.93),
]));
massa.push(prism(circle([-7.95, -4.82], 0.49, 8), 13.47, 14.66));
massa.push(spire([-7.95, -4.82], 0.45, 14.63, 15.34, 8, 0));
for (const kant of [-1, 1]) {
  const y = kant === 1 ? 2.1 : -11.45;
  const front = gevel([-7.91 + kant * 9.38, y], [-7.91 - kant * 9.38, y]);
  front.lijst(7.62, 0.26);
  for (const x of [1.29, 3.41, 5.53, 13.23, 15.35, 17.47]) {
    front.venster(x, 1.51, 4.12, 7.07, 0.53);
  }
  massa.push(box(-10.59, Math.min(y, y - kant * 4.9), 3.16, -5.25, Math.max(y, y - kant * 4.9), 9.31));
  massa.push(hull([y - kant * 0.02, y - kant * 4.02].flatMap(v => [
    [-10.55, v, 9.25], [-5.29, v, 9.25], [-7.93, v, 11.83],
  ])));
  for (const x of [7.71, 9.38, 11.05]) front.venster(x, 1.21, 4.31, 8.64, 0.46);
  front.lijst(9.38, 0.21, 0.22, 6.94, 11.82);
  front.venster(9.38, 1.31, 9.59, 10.77, 0.26);
}

// Platte westvleugel, met de oudere dwarskap en piramide op de hoek.
massa.push(prism([[-30.33,-8.74],[-16.94,-6.47],[-16.91,2.13],[-30.33,1.08]], basis, 7.58));
massa.push(place(hipRoof(6.27, 4.77, 7.52, 11.07, 2.12), { at: [-27.04,-4.74,0] }));
massa.push(box(-25.78,-7.12,6.52,-23.38,-4.81,10.43));
massa.push(spire([-24.56,-5.95],1.13,10.39,13.04,8));
gevel([-30.33,-8.74],[-16.94,-6.47]).rij(6,4.03,7.05,0.61,0.26);
gevel([-16.91,2.18],[-30.33,1.08]).rij(6,3.54,7.02);
gevel([-30.33,1.08],[-30.33,-8.74]).rij(4,4.04,6.93,0.61,0.26);

// Oostelijke vleugel met een eigen knik aan het water.
const zaal = [[0.08,-7.46],[20.26,-10.39],[23.97,-1.7],[8.46,4.16],[0.12,-0.83]];
massa.push(prism(zaal,basis,7.82));
massa.push(hull([
  ...ring3(zaal.map(([u, v]) => [u * 0.992 + 0.078, v * 0.992 - 0.026]),7.77), [3.58,-4.48,10.54], [18.72,-5.75,10.45],
]));
gevel(zaal[0],zaal[1]).rij(9,4.13,7.24,0.72);
gevel(zaal[1],zaal[2]).rij(4,4.21,7.26,0.63,0.27);
gevel(zaal[2],zaal[3]).rij(7,4.03,7.29,0.68,0.28);
gevel(zaal[3],zaal[4]).rij(4,4.17,7.14);
massa.push(box(6.39,-5.28,6.91,11.31,1.27,9.37));
massa.push(hull([...ring3(rect(6.42,-5.25,11.28,1.24),9.22),[8.84,-2.16,12.67]]));
massa.push(box(13.71,-2.95,6.37,16.98,-0.08,9.43));
massa.push(place(hipRoof(3.18,2.83,9.41,10.85,1.58),{at:[15.345,-1.515,0]}));
gevel([16.98,-0.08],[13.71,-0.08]).rij(2,7.97,9.16,0.68,0.26);

// Het kleine gevelhuis naast het hoge oostelijke uiteinde.
const huis = [[23.87,3.92],[26.04,3.01],[29.02,9.84],[24.35,11.85],[21.4,5.08]];
massa.push(prism(huis,basis,7.51));
massa.push(hull([...ring3(huis.map(([u,v]) => [u * 0.98 + 0.50, v * 0.98 + 0.15]),7.44),[23.78,4.13,10.75],[26.68,10.81,10.77]]));
massa.push(box(25.84,9.01,6.12,26.88,10.51,11.29));
gevel(huis[2],huis[3]).rij(2,3.87,7.04);
gevel(huis[1],huis[2]).rij(3,3.91,7.06);

await schrijf("noord-zuid-hollands-koffiehuis-amsterdam", {
  name: "Noord-Zuid Hollands Koffiehuis · Stationsplein",
  origin: [121856.16, 487856.6],
  xAxis: [0.97573805, -0.21894122],
  groundHeight: 43.03,
  groundSamplePoints: [[-16.36, -12.91], [-14.67, -12.89], [-33.71, -8.08], [-36.84, -0.98], [-29.4, -10]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012182895"],
  description: "Het koffiehuis aan de havenkom met zijn verhoogde middenpaviljoen, geknikte vleugels, schilddaken, galerij en een afzonderlijk topgeveltje aan de stationszijde. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de voorgevel aan de haven naar het oosten.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02696/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02757/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02703/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02694/equirectangular/panorama_2000.jpg",
    "https://data.amsterdam.nl/monumenten/3234dca4-bc30-4870-8bf2-56d66ed01c80",
    "https://www.commissiemer.nl/projectdocumenten/00006788.pdf",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012182895",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Koffiehuis en steiger");

// ARTIS · Galerij langs het noordpad (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181162",
  origin: [122894.03,486682.22],
  groundHeight: 43.925,
  groundSamplePoints: [[-3.116,-2.041],[-9.817,1.791],[3.585,-5.874],[-3.637,-2.953]],
  groundNapM: 0.935,
  parts: [
  {
    vertices: [
      [-15.849,6.794,-0.55],
      [-13.987,10.052,-0.55],
      [18.317,-8.425,-0.55],
      [18.377,-8.322,-0.55],
      [18.588,-8.443,-0.55],
      [17.646,-10.051,-0.55],
      [11.95,-6.794,-0.55],
      [10.953,-8.536,-0.55],
      [-13.987,10.052,3.436],
      [-15.849,6.794,5.748],
      [10.953,-8.536,5.751],
      [11.95,-6.794,4.514],
      [18.588,-8.443,3.366],
      [18.377,-8.322,3.366],
      [17.646,-10.051,4.515],
      [18.317,-8.425,3.44],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [6,7,0],
      [2,4,5],
      [1,6,0],
      [2,5,6],
      [8,1,0],
      [0,9,8],
      [9,0,7],
      [7,10,9],
      [6,11,7],
      [10,7,11],
      [13,12,3],
      [4,3,12],
      [11,6,5],
      [5,14,11],
      [4,12,5],
      [14,5,12],
      [1,8,2],
      [15,2,8],
      [13,3,2],
      [2,15,13],
      [14,12,15],
      [9,10,11],
      [15,8,11],
      [13,15,12],
      [9,11,8],
      [11,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[18.586,-8.436],[-13.981,10.054]],
    storeys: [[0.62,3.31,0.66]],
    bays: 10,
    arch: 0.64,
    entrance: 5,
    margin: 0.44,
    depth: 0.4,
    bands: [3.58],
    pilasters: 5,
  },
  {
    line: [[-15.846,6.789],[10.949,-8.539]],
    storeys: [[0.62,4.88,0.66]],
    bays: 8,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [5.15],
    pilasters: 4,
  },
  {
    line: [[11.951,-6.796],[17.645,-10.053]],
    storeys: [[0.62,3.64,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.91],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-12181162-amsterdam",
  "ARTIS · Galerij langs het noordpad (Amsterdam)",
  "ARTIS · Galerij langs het noordpad in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);

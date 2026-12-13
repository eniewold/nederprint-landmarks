// ARTIS · Oostelijke galerij aan het zuidpad (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181749",
  origin: [122984.97,486467.73],
  groundHeight: 43.546,
  groundSamplePoints: [[-6.516,4.316],[-10.592,-2.36],[-2.441,10.992],[-7.412,4.863]],
  groundNapM: 0.556,
  parts: [
  {
    vertices: [
      [-13.518,-9.74,-0.55],
      [2.784,16.962,-0.55],
      [12.447,10.987,-0.55],
      [10.322,7.551,-0.55],
      [11.81,6.63,-0.55],
      [-2.337,-16.662,-0.55],
      [10.942,8.552,-0.55],
      [-5.41,-14.76,-0.55],
      [11.81,6.63,2.658],
      [10.322,7.551,2.87],
      [12.447,10.987,2.83],
      [2.784,16.962,2.843],
      [-2.337,-16.662,2.677],
      [10.942,8.552,2.831],
      [10.942,8.552,2.868],
      [4.807,10.42,2.838],
      [4.807,10.42,3.323],
      [4.807,10.42,3.625],
      [-7.127,-8.963,3.659],
      [-7.127,-8.963,3.303],
      [-7.127,-8.963,2.844],
      [-3.482,-11.822,2.839],
      [-3.482,-11.822,3.1],
      [-5.41,-14.76,2.84],
      [-5.41,-14.76,3.117],
      [-13.518,-9.74,2.851],
      [3.629,10.778,3.243],
      [3.629,10.778,2.84],
      [-7.811,-8.427,2.845],
      [-7.811,-8.427,3.245],
    ],
    faces: [
      [6,1,2],
      [1,6,3],
      [3,4,5],
      [3,7,0],
      [1,3,0],
      [7,3,5],
      [3,9,8],
      [8,4,3],
      [1,11,10],
      [10,2,1],
      [4,8,5],
      [12,5,8],
      [13,14,9],
      [3,6,13],
      [13,9,3],
      [16,17,14],
      [13,15,14],
      [16,14,15],
      [2,10,6],
      [13,6,10],
      [22,20,21],
      [19,22,18],
      [20,22,19],
      [22,21,23],
      [23,24,22],
      [12,7,5],
      [23,12,24],
      [7,12,23],
      [23,0,7],
      [0,23,25],
      [26,27,28],
      [28,29,26],
      [17,16,19],
      [19,18,17],
      [29,28,20],
      [20,19,29],
      [27,26,15],
      [16,15,26],
      [11,1,0],
      [0,25,11],
      [9,14,17],
      [12,8,22],
      [22,24,12],
      [17,18,22],
      [9,22,8],
      [17,22,9],
      [29,19,26],
      [16,26,19],
      [13,10,15],
      [21,20,23],
      [25,23,20],
      [11,15,10],
      [28,25,20],
      [27,15,11],
      [25,28,27],
      [27,11,25],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.786,16.956],[-13.513,-9.741]],
    storeys: [[0.63,2.3,0.75]],
    bays: 7,
    arch: 0.4834629388594492,
    entrance: 3,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 3,
  },
  {
    line: [[-2.339,-16.656],[11.809,6.633]],
    storeys: [[0.63,2.2,0.75]],
    bays: 6,
    arch: 0.4660382643146695,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 3,
  },
  {
    line: [[-13.513,-9.741],[-2.339,-16.656]],
    storeys: [[0.63,2.3,0.75]],
    bays: 3,
    arch: 0.48320510087806423,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[12.451,10.986],[2.786,16.956]],
    storeys: [[0.63,2.29,0.75]],
    bays: 3,
    arch: 0.48160399306623664,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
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
  "pand-12181749-amsterdam",
  "ARTIS · Oostelijke galerij aan het zuidpad (Amsterdam)",
  "ARTIS · Oostelijke galerij aan het zuidpad in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);

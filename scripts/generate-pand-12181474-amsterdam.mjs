// ARTIS · Paviljoen bij het Groote Museum (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181474",
  origin: [122789.19,486571.85],
  groundHeight: 43.645,
  groundSamplePoints: [[-0.024,-4.342],[1.604,-4.353],[-1.652,-4.332],[-0.031,-5.392]],
  groundNapM: 0.655,
  parts: [
  {
    vertices: [
      [-3.235,3.022,-0.55],
      [3.267,2.98,-0.55],
      [3.237,-3.015,-0.55],
      [-3.274,-2.973,-0.55],
      [3.237,-3.015,2.56],
      [3.267,2.98,2.52],
      [-3.274,-2.973,2.536],
      [-3.235,3.022,2.496],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.278,-2.975],[3.241,-3.017]],
    storeys: [[0.62,2.07,0.66]],
    bays: 2,
    arch: 0.22,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[3.27,2.982],[-3.24,3.024]],
    storeys: [[0.62,2.04,0.66]],
    bays: 2,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[3.241,-3.017],[3.27,2.982]],
    storeys: [[0.62,2.06,0.66]],
    bays: 2,
    arch: 0.22,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-3.24,3.024],[-3.278,-2.975]],
    storeys: [[0.62,2.04,0.66]],
    bays: 2,
    arch: 0.22,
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
  "pand-12181474-amsterdam",
  "ARTIS · Paviljoen bij het Groote Museum (Amsterdam)",
  "ARTIS · Paviljoen bij het Groote Museum in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);

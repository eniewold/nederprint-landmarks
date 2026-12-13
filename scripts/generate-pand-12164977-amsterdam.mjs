// ARTIS · Smal verblijf bij de vijver (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012164977",
  origin: [122902.12,486549.04],
  groundHeight: 43.659,
  groundSamplePoints: [[2.503,-1.43],[3.678,0.621],[1.328,-3.482],[3.414,-1.952]],
  groundNapM: 0.669,
  parts: [
  {
    vertices: [
      [1.02,4.864,-0.55],
      [3.679,3.341,-0.55],
      [-0.847,-4.561,-0.55],
      [-1.616,-4.017,-0.55],
      [-1.806,-4.414,-0.55],
      [-3.678,-3.342,-0.55],
      [2.288,4.137,-0.55],
      [1.02,4.864,2.534],
      [-3.678,-3.342,2.344],
      [-1.806,-4.414,3.092],
      [-1.616,-4.017,3.09],
      [-0.847,-4.561,2.683],
      [3.679,3.341,2.339],
      [2.288,4.137,3.041],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [3,0,6],
      [1,3,6],
      [0,3,5],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [1,12,2],
      [11,2,12],
      [6,13,12],
      [12,1,6],
      [0,7,6],
      [13,6,7],
      [11,12,10],
      [13,10,12],
      [8,9,10],
      [13,7,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.023,4.865],[-3.677,-3.345]],
    storeys: [[0.62,2.14,0.66]],
    bays: 3,
    arch: 0.22,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-0.848,-4.562],[3.679,3.344]],
    storeys: [[0.62,2.23,0.66]],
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
  "pand-12164977-amsterdam",
  "ARTIS · Smal verblijf bij de vijver (Amsterdam)",
  "ARTIS · Smal verblijf bij de vijver in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);

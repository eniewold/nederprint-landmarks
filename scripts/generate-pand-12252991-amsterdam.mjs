// ARTIS · Klein verblijf bij het noordpad (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012252991",
  origin: [122810.35,486683.04],
  groundHeight: 42.688,
  groundSamplePoints: [[-0.893,-3.633],[0.696,-4.024],[-2.483,-3.241],[-1.145,-4.652]],
  groundNapM: -0.302,
  parts: [
  {
    vertices: [
      [-3.752,-1.541,-0.55],
      [-2.609,3.096,-0.55],
      [3.747,1.53,-0.55],
      [2.605,-3.106,-0.55],
      [-3.186,0.757,-0.55],
      [3.154,-0.881,-0.55],
      [-2.609,3.096,6.891],
      [-3.186,0.757,8.612],
      [3.747,1.53,6.79],
      [-3.752,-1.541,6.905],
      [2.605,-3.106,6.91],
      [3.154,-0.881,8.563],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,1,4],
      [4,7,6],
      [1,6,8],
      [8,2,1],
      [9,4,0],
      [4,9,7],
      [9,0,3],
      [3,10,9],
      [2,8,5],
      [11,5,8],
      [5,11,10],
      [10,3,5],
      [6,7,8],
      [11,8,7],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.749,-1.544],[2.602,-3.107]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [7.17],
    pilasters: 0,
  },
  {
    line: [[3.744,1.534],[-2.606,3.097]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [7.08],
    pilasters: 0,
  },
  {
    line: [[2.602,-3.107],[3.744,1.534]],
    storeys: [[0.62,5.14,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [7.08],
    pilasters: 0,
  },
  {
    line: [[-2.606,3.097],[-3.749,-1.544]],
    storeys: [[0.62,5.14,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [7.08],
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
  "pand-12252991-amsterdam",
  "ARTIS · Klein verblijf bij het noordpad (Amsterdam)",
  "ARTIS · Klein verblijf bij het noordpad in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);

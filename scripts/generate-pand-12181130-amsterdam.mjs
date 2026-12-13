// ARTIS · Verbindingsgang bij de entree (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181130",
  origin: [122718.66,486710.79],
  groundHeight: 43.691,
  groundSamplePoints: [[4.35,-0.077],[6.45,3.573],[2.251,-3.726],[-0.455,-8.45]],
  groundNapM: 0.701,
  parts: [
  {
    vertices: [
      [3.371,10.217,-0.55],
      [7.377,7.894,-0.55],
      [-1.022,-6.703,-0.55],
      [-1.922,-6.184,-0.55],
      [-4.386,-10.465,-0.55],
      [-7.672,-8.574,-0.55],
      [7.377,7.894,3.253],
      [3.371,10.217,3.282],
      [-7.672,-8.574,3.306],
      [-4.386,-10.465,3.282],
      [-1.922,-6.184,3.277],
      [-1.022,-6.703,3.271],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.371,10.212],[-7.669,-8.574]],
    storeys: [[0.62,2.81,0.66]],
    bays: 6,
    arch: 0.64,
    entrance: 3,
    margin: 0.44,
    depth: 0.4,
    bands: [3.08],
    pilasters: 3,
  },
  {
    line: [[-1.025,-6.703],[7.378,7.892]],
    storeys: [[0.62,2.79,0.66]],
    bays: 4,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.06],
    pilasters: 0,
  },
  {
    line: [[-4.386,-10.469],[-1.927,-6.184]],
    storeys: [[0.62,2.81,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.08],
    pilasters: 0,
  },
  {
    line: [[7.378,7.892],[3.371,10.212]],
    storeys: [[0.62,2.79,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.06],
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
  "pand-12181130-amsterdam",
  "ARTIS · Verbindingsgang bij de entree (Amsterdam)",
  "ARTIS · Verbindingsgang bij de entree in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);

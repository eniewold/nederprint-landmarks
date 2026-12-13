// Noorderdwarsstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168255",
  origin: [121385.47,486051.21],
  groundHeight: 43.939,
  groundSamplePoints: [[5.691,-1.286],[5.499,-2.107],[5.883,-0.466],[6.713,-1.525]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [-4.014,2.627,-0.55],
      [4.759,0.676,-0.55],
      [3.993,-2.607,-0.55],
      [-4.747,-0.663,-0.55],
      [4.759,0.676,9.596],
      [-4.014,2.627,9.482],
      [3.993,-2.607,9.581],
      [-4.747,-0.663,9.467],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.993,-2.62],[4.76,0.662]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.24,0.58],[7.14,8.9,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.54,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderdwarsstraat-18-amsterdam",
  name: "Noorderdwarsstraat 18 (Amsterdam)",
  description: "Noorderdwarsstraat 18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01051/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003888?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

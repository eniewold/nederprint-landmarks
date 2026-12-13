// Haarlemmerstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179555",
  origin: [121388.72,488095.7],
  groundHeight: 45.438,
  groundSamplePoints: [[-3.452,-3.576],[-4.238,-2.776],[-2.667,-4.375],[-4.201,-4.311]],
  groundNapM: 2.448,
  parts: [
  {
    vertices: [
      [-0.917,-4.234,-0.55],
      [-4.059,-1.035,-0.55],
      [0.852,4.176,-0.55],
      [4.113,1.105,-0.55],
      [-4.059,-1.035,9.184],
      [-0.917,-4.234,9.214],
      [4.113,1.105,9.059],
      [0.852,4.176,9.033],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.06,-1.03],[-0.918,-4.229]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.48,3.18,0.72],[4.18,5.82,0.58],[7.14,8.79,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.15,
    sill: true,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerstraat-22-amsterdam",
  name: "Haarlemmerstraat 22 (Amsterdam)",
  description: "Haarlemmerstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02202/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003783?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

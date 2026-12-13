// Amstelstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177688",
  origin: [121730.21,486600.92],
  groundHeight: 43.94,
  groundSamplePoints: [[-0.286,-3.833],[1.998,-3.991],[-2.57,-3.675],[-0.359,-4.88]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [-4.314,2.801,-0.55],
      [4.723,2.176,-0.55],
      [4.377,-2.813,-0.55],
      [-4.759,-2.182,-0.55],
      [-4.666,-1.134,-0.55],
      [4.478,-1.352,-0.55],
      [-4.314,2.801,18.734],
      [-4.666,-1.134,16.826],
      [-4.666,-1.134,18.771],
      [4.478,-1.352,16.817],
      [4.478,-1.352,18.792],
      [-4.759,-2.182,16.817],
      [4.723,2.176,18.759],
      [4.377,-2.813,16.805],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [13,3,2],
      [3,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.761,-2.17],[4.375,-2.802]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.69,0.546],[4.75,6.91,0.546],[7.75,9.91,0.546],[11.14,13.3,0.546],[14.24,16.41,0.546]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.77,
    sill: true,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstelstraat-21-amsterdam",
  name: "Amstelstraat 21 (Amsterdam)",
  description: "Amstelstraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02392/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002704?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

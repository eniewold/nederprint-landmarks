// Sint Antoniesbreestraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182775",
  origin: [121842.67,487219.89],
  groundHeight: 44.965,
  groundSamplePoints: [[3.249,-0.87],[3.234,-0.097],[3.264,-1.642],[4.299,-0.849]],
  groundNapM: 1.975,
  parts: [
  {
    vertices: [
      [1.928,-2.442,-0.55],
      [-2.409,-0.224,-0.55],
      [-1.357,2.298,-0.55],
      [1.869,0.649,-0.55],
      [1.9,-0.918,-0.55],
      [-2.026,0.696,-0.55],
      [1.9,-0.918,10.835],
      [1.869,0.649,8.489],
      [-1.357,2.298,7.966],
      [-2.026,0.696,10.791],
      [-2.409,-0.224,9.2],
      [1.928,-2.442,8.609],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,3],
      [7,3,8],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.929,-2.441],[1.869,0.649]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.97,0.72],[4.16,6.02,0.65],[7.03,8.9,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.54,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-antoniesbreestraat-6-amsterdam",
  name: "Sint Antoniesbreestraat 6 (Amsterdam)",
  description: "Sint Antoniesbreestraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03629/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005009?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

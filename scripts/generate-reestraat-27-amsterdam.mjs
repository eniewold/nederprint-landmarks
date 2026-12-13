// Reestraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173683",
  origin: [120692.6,487281.49],
  groundHeight: 44.352,
  groundSamplePoints: [[0.244,4.273],[-0.884,4.331],[1.371,4.216],[0.297,5.322]],
  groundNapM: 1.362,
  parts: [
  {
    vertices: [
      [-2.079,3.055,-0.55],
      [2.432,2.825,-0.55],
      [2.07,-3.041,-0.55],
      [-2.438,-2.764,-0.55],
      [1.54,2.87,-0.55],
      [2.266,0.151,-0.55],
      [1.54,2.87,16.764],
      [1.54,2.87,16.097],
      [-2.079,3.055,17.057],
      [2.432,2.825,14.23],
      [-2.438,-2.764,17.077],
      [2.07,-3.041,16.712],
      [2.266,0.151,14.746],
      [2.266,0.151,16.701],
    ],
    faces: [
      [5,3,0],
      [4,1,5],
      [3,5,2],
      [0,4,5],
      [0,8,7],
      [7,4,0],
      [6,7,8],
      [4,7,9],
      [9,1,4],
      [11,3,2],
      [3,11,10],
      [12,13,11],
      [2,5,12],
      [12,11,2],
      [7,6,13],
      [13,12,7],
      [1,9,5],
      [12,5,9],
      [8,0,3],
      [3,10,8],
      [9,7,12],
      [13,6,8],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.43,2.81],[-2.08,3.04]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.67,0.72],[4.75,6.91,0.58],[7.81,9.96,0.58],[10.86,13.02,0.58],[13.92,16.08,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.72,
    sill: true,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "reestraat-27-amsterdam",
  name: "Reestraat 27 (Amsterdam)",
  description: "Reestraat 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01069/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004624?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

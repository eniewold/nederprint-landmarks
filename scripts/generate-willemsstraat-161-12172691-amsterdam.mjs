// Willemsstraat 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172691",
  origin: [120585.61,488199.87],
  groundHeight: 43.432,
  groundSamplePoints: [[3.946,0.939],[4.252,-0.343],[3.639,2.22],[4.967,1.183]],
  groundNapM: 0.442,
  parts: [
  {
    vertices: [
      [-3.244,1.931,-0.55],
      [2.019,3.188,-0.55],
      [3.245,-1.938,-0.55],
      [-2.018,-3.196,-0.55],
      [-0.738,2.53,-0.55],
      [0.495,-2.595,-0.55],
      [-0.738,2.53,11.632],
      [-3.244,1.931,7.915],
      [2.019,3.188,7.724],
      [-2.018,-3.196,7.896],
      [0.495,-2.595,11.623],
      [3.245,-1.938,7.726],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [7,9,10],
      [10,6,7],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.245,-1.938],[2.02,3.188]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.5,0.572],[5.58,7.77,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.41,
    sill: true,
    ledge: 5.02,
  },
  {
    line: [[-3.243,1.93],[-2.018,-3.196]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.61,0.572],[5.69,7.98,0.572]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-161-12172691-amsterdam",
  name: "Willemsstraat 161 (Amsterdam)",
  description: "Willemsstraat 161 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Lindenstraat 95 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169685",
  origin: [120682.54,488045.02],
  groundHeight: 43.666,
  groundSamplePoints: [[1.738,-6.953],[0.299,-7.374],[3.178,-6.531],[2.033,-7.96]],
  groundNapM: 0.676,
  parts: [
  {
    vertices: [
      [4.238,-4.802,-0.55],
      [-1.52,-6.487,-0.55],
      [-3.439,0.068,-0.55],
      [-1.986,0.492,-0.55],
      [-3.581,5.932,-0.55],
      [0.729,7.183,-0.55],
      [-1.52,-6.487,11.187],
      [4.238,-4.802,11.226],
      [-3.581,5.932,11.196],
      [-1.986,0.492,11.196],
      [0.729,7.183,11.225],
      [-3.439,0.068,11.187],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.728,7.172],[-3.581,5.919]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.61,0.72],[3.8,5.37,0.65],[6.38,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-1.52,-6.5],[4.238,-4.814]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.633],[3.8,5.36,0.633],[6.37,7.94,0.633],[8.95,10.51,0.633]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-95-amsterdam",
  name: "Lindenstraat 95 (Amsterdam)",
  description: "Lindenstraat 95 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00071/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

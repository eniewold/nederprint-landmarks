// Elandsstraat 158 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174337",
  origin: [120376.24,487024.38],
  groundHeight: 43.535,
  groundSamplePoints: [[-3.084,-1.324],[-4.028,0.927],[-2.141,-3.574],[-4.052,-1.73]],
  groundNapM: 0.545,
  parts: [
  {
    vertices: [
      [-3.726,3.687,-0.55],
      [-0.015,5.289,-0.55],
      [3.718,-3.724,-0.55],
      [0.048,-5.316,-0.55],
      [1.896,-4.514,-0.55],
      [-1.926,4.463,-0.55],
      [-1.926,4.463,12.645],
      [-3.726,3.687,9.325],
      [-0.015,5.289,9.014],
      [3.718,-3.724,9.124],
      [0.048,-5.316,9.18],
      [1.896,-4.514,12.59],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [10,0,3],
      [0,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.048,-5.303],[3.718,-3.712]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.61,0.72],[4.69,6.59,0.58],[7.49,9.39,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.03,
    sill: true,
    ledge: 4.13,
  },
  {
    line: [[-0.016,5.301],[-3.726,3.699]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.67,0.72],[4.75,6.69,0.58],[7.59,9.53,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-158-amsterdam",
  name: "Elandsstraat 158 (Amsterdam)",
  description: "Elandsstraat 158 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00036/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

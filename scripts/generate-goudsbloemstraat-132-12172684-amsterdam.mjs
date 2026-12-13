// Goudsbloemstraat 132 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172684",
  origin: [120619.91,488190.0],
  groundHeight: 43.397,
  groundSamplePoints: [[-1.642,6.793],[-0.318,7.113],[-2.966,6.473],[-1.889,7.814]],
  groundNapM: 0.407,
  parts: [
  {
    vertices: [
      [-3.972,4.851,-0.55],
      [1.324,6.133,-0.55],
      [3.97,-4.838,-0.55],
      [-1.329,-6.113,-0.55],
      [3.652,-3.523,-0.55],
      [-1.666,-4.713,-0.55],
      [-1.543,5.439,-0.55],
      [-1.666,-4.713,11.016],
      [-1.666,-4.713,8.593],
      [0.798,-4.161,8.575],
      [0.798,-4.161,11.826],
      [1.324,6.133,9.539],
      [-1.543,5.439,11.868],
      [-1.329,-6.113,8.738],
      [3.97,-4.838,8.69],
      [-3.972,4.851,11.066],
      [3.652,-3.523,8.553],
      [3.652,-3.523,9.516],
    ],
    faces: [
      [4,2,3],
      [5,0,6],
      [6,1,4],
      [4,3,5],
      [5,6,4],
      [7,8,9],
      [9,10,7],
      [6,12,11],
      [11,1,6],
      [8,5,3],
      [3,13,8],
      [14,3,2],
      [3,14,13],
      [0,15,6],
      [12,6,15],
      [8,0,5],
      [8,7,15],
      [0,8,15],
      [17,9,16],
      [9,17,10],
      [1,11,16],
      [16,4,1],
      [17,16,11],
      [4,16,2],
      [14,2,16],
      [10,12,7],
      [15,7,12],
      [12,10,11],
      [17,11,10],
      [8,13,9],
      [14,16,9],
      [14,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.329,-6.124],[3.969,-4.848]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.61,0.589],[5.69,8.0,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.64,
    sill: true,
    ledge: 5.13,
  },
  {
    line: [[1.323,6.121],[-3.973,4.841]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.74,0.588],[4.82,6.81,0.58],[7.71,9.7,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-132-12172684-amsterdam",
  name: "Goudsbloemstraat 132 (Amsterdam)",
  description: "Goudsbloemstraat 132 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01689/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

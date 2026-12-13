// Palmgracht 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176876",
  origin: [120729.6,488403.08],
  groundHeight: 43.547,
  groundSamplePoints: [[-3.336,0.031],[-3.068,-1.444],[-3.605,1.505],[-4.369,-0.158]],
  groundNapM: 0.557,
  parts: [
  {
    vertices: [
      [-2.667,2.762,-0.55],
      [-2.544,3.225,-0.55],
      [-2.013,3.083,-0.55],
      [-2.139,2.617,-0.55],
      [2.185,1.436,-0.55],
      [2.879,-1.715,-0.55],
      [-1.471,-2.672,-0.55],
      [-0.187,2.084,-0.55],
      [0.581,-2.221,-0.55],
      [-2.139,2.617,7.102],
      [-2.013,3.083,7.508],
      [-2.544,3.225,6.581],
      [-2.667,2.762,6.184],
      [-1.471,-2.672,6.38],
      [2.879,-1.715,6.214],
      [2.185,1.436,6.363],
      [0.581,-2.221,10.323],
      [-0.187,2.084,10.217],
      [-0.187,2.084,10.5],
      [-0.158,1.53,10.349],
    ],
    faces: [
      [0,1,2],
      [8,7,4],
      [4,5,8],
      [3,6,0],
      [0,2,3],
      [6,7,8],
      [7,6,3],
      [2,10,9],
      [9,3,2],
      [12,1,0],
      [1,12,11],
      [1,11,2],
      [10,2,11],
      [12,0,6],
      [6,13,12],
      [4,15,14],
      [14,5,4],
      [14,8,5],
      [8,14,16],
      [7,17,15],
      [15,4,7],
      [18,19,17],
      [3,9,7],
      [17,7,9],
      [18,17,9],
      [13,6,8],
      [8,16,13],
      [15,17,19],
      [16,14,19],
      [15,19,14],
      [13,16,19],
      [19,18,9],
      [9,10,11],
      [9,12,13],
      [13,19,9],
      [12,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.668,2.758],[-1.471,-2.676]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.84,0.599],[4.92,6.53,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.17,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-26-amsterdam",
  name: "Palmgracht 26 (Amsterdam)",
  description: "Palmgracht 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

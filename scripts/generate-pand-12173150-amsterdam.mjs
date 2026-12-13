// Pand 12173150 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173150",
  origin: [120611.22,487864.29],
  groundHeight: 43.598,
  groundSamplePoints: [[1.289,-3.652],[1.979,-3.399],[0.6,-3.904],[1.65,-4.638]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [-2.215,1.921,-0.55],
      [0.559,2.882,-0.55],
      [2.206,-1.871,-0.55],
      [-0.368,-2.845,-0.55],
      [-0.553,-2.882,-0.55],
      [1.432,0.363,-0.55],
      [-1.329,-0.64,-0.55],
      [-1.461,-0.257,-0.55],
      [0.729,2.393,-0.55],
      [0.729,2.393,5.629],
      [0.559,2.882,5.622],
      [1.432,0.363,6.652],
      [1.432,0.363,4.557],
      [0.729,2.393,5.867],
      [-1.461,-0.257,6.575],
      [-1.461,-0.257,5.605],
      [-1.329,-0.64,4.091],
      [-1.329,-0.64,6.723],
      [-2.215,1.921,5.575],
      [-0.553,-2.882,3.903],
      [-0.368,-2.845,3.93],
      [2.206,-1.871,4.37],
    ],
    faces: [
      [5,2,3],
      [3,4,6],
      [8,0,1],
      [7,5,6],
      [5,3,6],
      [0,8,7],
      [5,7,8],
      [1,10,8],
      [9,8,10],
      [9,13,11],
      [5,8,12],
      [9,11,12],
      [9,12,8],
      [16,7,6],
      [15,17,14],
      [7,16,15],
      [17,15,16],
      [17,16,12],
      [12,11,17],
      [0,18,1],
      [10,1,18],
      [19,4,3],
      [3,20,19],
      [20,3,2],
      [2,21,20],
      [18,0,7],
      [7,15,18],
      [13,9,15],
      [15,14,13],
      [19,6,4],
      [6,19,16],
      [5,12,21],
      [21,2,5],
      [10,18,9],
      [15,9,18],
      [17,11,14],
      [13,14,11],
      [19,20,16],
      [12,16,20],
      [21,12,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.554,-2.889],[2.204,-1.879]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.38,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173150-amsterdam",
  name: "Pand 12173150 (Amsterdam)",
  description: "Pand 12173150 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

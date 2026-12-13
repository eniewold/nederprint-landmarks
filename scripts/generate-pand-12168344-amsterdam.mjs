// Pand 12168344 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168344",
  origin: [121248.82,486577.63],
  groundHeight: 44.114,
  groundSamplePoints: [[-2.141,-3.206],[-3.734,-2.801],[-0.548,-3.611],[-2.4,-4.224]],
  groundNapM: 1.124,
  parts: [
  {
    vertices: [
      [5.415,0.753,-0.55],
      [4.578,-2.546,-0.55],
      [2.412,-1.997,-0.55],
      [1.378,-2.702,-0.55],
      [-4.994,-1.083,-0.55],
      [-4.014,3.149,-0.55],
      [-4.014,3.149,3.231],
      [-4.994,-1.083,3.189],
      [1.378,-2.702,3.208],
      [2.412,-1.997,3.22],
      [5.415,0.753,3.26],
      [4.578,-2.546,3.226],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [2,5,0],
      [3,5,2],
      [7,5,4],
      [5,7,6],
      [8,3,2],
      [2,9,8],
      [5,6,0],
      [10,0,6],
      [7,4,3],
      [3,8,7],
      [9,2,1],
      [1,11,9],
      [0,10,11],
      [11,1,0],
      [7,8,6],
      [10,6,9],
      [9,11,10],
      [9,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.995,-1.088],[1.377,-2.707]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.52,0.67]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.015,3.143],[-4.995,-1.088]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.52,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.576,-2.552],[5.414,0.747]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168344-amsterdam",
  name: "Pand 12168344 (Amsterdam)",
  description: "Pand 12168344 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

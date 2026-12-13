// Pand 12182717 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182717",
  origin: [121915.12,487739.3],
  groundHeight: 43.36,
  groundSamplePoints: [[-2.427,-1.408],[-2.929,-0.538],[-1.924,-2.278],[-3.336,-1.933]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [0.297,2.45,-0.55],
      [2.237,-0.981,-0.55],
      [1.254,-1.568,-0.55],
      [-1.14,1.641,-0.55],
      [1.657,0.045,-0.55],
      [0.826,-0.995,-0.55],
      [1.657,0.045,14.989],
      [1.657,0.045,3.097],
      [0.297,2.45,16.648],
      [2.237,-0.981,2.646],
      [-1.14,1.641,16.698],
      [0.826,-0.995,2.841],
      [0.826,-0.995,14.727],
      [1.254,-1.568,2.574],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,5,3],
      [1,5,4],
      [0,8,7],
      [7,4,0],
      [6,7,8],
      [4,7,9],
      [9,1,4],
      [11,3,5],
      [11,12,10],
      [3,11,10],
      [7,6,12],
      [12,11,7],
      [13,2,1],
      [1,9,13],
      [3,10,8],
      [8,0,3],
      [13,5,2],
      [5,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.14,1.641],[1.254,-1.568]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.78,0.72],[3.97,5.73,0.65],[6.74,8.51,0.65],[9.52,11.28,0.65],[12.29,14.06,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.237,-0.983],[0.297,2.447]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.29,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182717-amsterdam",
  name: "Pand 12182717 (Amsterdam)",
  description: "Pand 12182717 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});

// Wethouder De Vriesplantsoen 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062152",
  origin: [128102.14,478546.11],
  groundHeight: 42.101,
  groundSamplePoints: [[-1.37,8.351],[-0.86,8.351],[-1.88,8.351],[-1.371,9.401]],
  groundNapM: -0.889,
  parts: [
  {
    vertices: [
      [-2.373,-5.494,-0.55],
      [-2.387,6.988,-0.55],
      [-0.348,6.991,-0.55],
      [-0.347,4.801,-0.55],
      [0.364,4.092,-0.55],
      [2.718,4.093,-0.55],
      [2.722,-5.496,-0.55],
      [-2.385,4.596,-0.55],
      [-0.099,4.555,-0.55],
      [-2.377,-2.02,-0.55],
      [2.721,-2.031,-0.55],
      [2.721,-2.031,8.953],
      [2.718,4.093,2.885],
      [0.364,4.092,2.894],
      [-0.099,4.555,2.437],
      [-2.377,-2.02,8.96],
      [-2.373,-5.494,5.514],
      [-0.347,4.801,2.436],
      [-0.348,6.991,2.461],
      [-2.387,6.988,2.431],
      [2.722,-5.496,5.517],
      [-2.385,4.596,2.404],
    ],
    faces: [
      [3,7,1],
      [1,2,3],
      [9,4,10],
      [4,5,10],
      [10,6,0],
      [8,7,3],
      [7,4,9],
      [9,10,0],
      [4,7,8],
      [5,12,10],
      [11,10,12],
      [4,13,12],
      [12,5,4],
      [8,14,4],
      [13,4,14],
      [16,9,0],
      [9,16,15],
      [2,18,17],
      [17,3,2],
      [3,17,8],
      [14,8,17],
      [1,19,2],
      [18,2,19],
      [16,0,6],
      [6,20,16],
      [10,11,20],
      [20,6,10],
      [21,1,7],
      [1,21,19],
      [21,7,9],
      [9,15,21],
      [15,16,11],
      [20,11,16],
      [18,19,17],
      [21,14,17],
      [21,17,19],
      [11,12,13],
      [21,15,13],
      [13,14,21],
      [11,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.349,7.002],[-2.388,7.0]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-46-amsterdam",
  name: "Wethouder De Vriesplantsoen 46",
  description: "De gevel aan de waterzijde is circa 2,04 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/06/03/TMX7316010203-001210/pano_0001_003624/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

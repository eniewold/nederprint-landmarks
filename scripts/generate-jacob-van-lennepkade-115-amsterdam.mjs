// Jacob van Lennepkade 115 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155523",
  origin: [119510.04,486290.01],
  groundHeight: 43.523,
  groundSamplePoints: [[-2.741,7.06],[-3.902,6.61],[-1.58,7.51],[-3.12,8.039]],
  groundNapM: 0.533,
  parts: [
  {
    vertices: [
      [-4.575,4.889,-0.55],
      [0.069,6.689,-0.55],
      [4.566,-4.921,-0.55],
      [-0.077,-6.719,-0.55],
      [-1.095,-4.092,-0.55],
      [3.252,-1.528,-0.55],
      [4.26,-4.128,-0.55],
      [-0.315,-6.107,-0.55],
      [-4.575,4.889,14.591],
      [-1.095,-4.092,14.439],
      [-1.095,-4.092,14.953],
      [0.068,-3.669,14.444],
      [0.068,-3.669,14.952],
      [0.069,6.689,14.583],
      [-0.077,-6.719,12.044],
      [4.566,-4.921,11.987],
      [3.252,-1.528,14.503],
      [3.252,-1.528,14.914],
      [-0.315,-6.107,12.412],
      [-0.315,-6.107,14.335],
      [4.26,-4.128,12.463],
      [4.26,-4.128,14.368],
    ],
    faces: [
      [5,0,1],
      [7,6,2],
      [2,3,7],
      [0,5,4],
      [6,4,5],
      [6,7,4],
      [9,0,4],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [0,8,13],
      [13,1,0],
      [15,3,2],
      [3,15,14],
      [12,11,16],
      [16,17,12],
      [18,4,7],
      [18,19,9],
      [4,18,9],
      [1,13,16],
      [16,5,1],
      [17,16,13],
      [14,7,3],
      [7,14,18],
      [19,18,20],
      [20,21,19],
      [5,16,20],
      [20,6,5],
      [21,20,16],
      [6,20,15],
      [15,2,6],
      [10,12,8],
      [13,8,17],
      [12,17,8],
      [9,19,11],
      [21,16,11],
      [21,11,19],
      [18,14,15],
      [15,20,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.069,6.701],[-4.575,4.901]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.02,0.72],[5.1,7.44,0.58],[8.34,10.68,0.58],[11.58,13.92,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.56,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-115-amsterdam",
  name: "Jacob van Lennepkade 115",
  description: "De gevel aan de waterzijde is circa 4,98 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00440/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

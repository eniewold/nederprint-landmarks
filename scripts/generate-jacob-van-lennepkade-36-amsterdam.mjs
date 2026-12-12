// Jacob van Lennepkade 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156198",
  origin: [120115.4,486617.8],
  groundHeight: 43.763,
  groundSamplePoints: [[2.826,-5.755],[4.167,-5.118],[1.484,-6.393],[3.276,-6.704]],
  groundNapM: 0.773,
  parts: [
  {
    vertices: [
      [4.93,-3.266,-0.55],
      [-0.434,-5.813,-0.55],
      [-4.98,3.286,-0.55],
      [0.54,5.755,-0.55],
      [4.838,-3.076,-0.55],
      [2.769,-4.291,-0.55],
      [0.54,5.755,16.415],
      [-4.98,3.286,16.116],
      [-0.434,-5.813,16.006],
      [2.769,-4.291,14.549],
      [2.769,-4.291,16.183],
      [2.564,-3.774,14.76],
      [2.564,-3.774,16.191],
      [4.838,-3.076,14.574],
      [4.838,-3.076,16.304],
      [4.93,-3.266,14.494],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,2],
      [3,5,2],
      [2,7,3],
      [6,3,7],
      [9,1,5],
      [9,10,8],
      [1,9,8],
      [11,12,10],
      [10,9,11],
      [14,11,13],
      [11,14,12],
      [3,6,13],
      [13,4,3],
      [14,13,6],
      [8,2,1],
      [2,8,7],
      [15,5,0],
      [5,15,9],
      [4,13,15],
      [15,0,4],
      [14,6,12],
      [8,10,12],
      [7,12,6],
      [7,8,12],
      [11,9,13],
      [15,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.436,-5.81],[4.929,-3.262]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.5,0.72],[4.58,6.6,0.58],[7.5,9.53,0.58],[10.43,12.46,0.58],[13.36,15.39,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.03,
    sill: true,
    ledge: 4.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-36-amsterdam",
  name: "Jacob van Lennepkade 36",
  description: "De gevel aan de waterzijde is circa 5,94 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

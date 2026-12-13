// Pand 12571529 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571529",
  origin: [121740.08,487342.58],
  groundHeight: 43.515,
  groundSamplePoints: [[2.536,4.484],[0.668,5.421],[4.404,3.547],[3.007,5.423]],
  groundNapM: 0.525,
  parts: [
  {
    vertices: [
      [5.668,1.402,-0.55],
      [1.812,-5.21,-0.55],
      [-5.714,-1.312,-0.55],
      [-1.805,5.152,-0.55],
      [-1.27,4.883,-0.55],
      [5.455,1.039,-0.55],
      [0.589,-4.576,-0.55],
      [-4.245,-2.072,-0.55],
      [-4.245,-2.072,15.378],
      [0.589,-4.576,15.384],
      [-5.714,-1.312,12.405],
      [1.812,-5.21,12.453],
      [-1.805,5.152,11.939],
      [5.455,1.039,12.514],
      [5.455,1.039,13.27],
      [5.022,1.166,13.449],
      [5.668,1.402,12.374],
      [-1.27,4.883,13.015],
      [-1.27,4.883,12.497],
      [-1.31,4.425,13.405],
      [3.784,0.806,15.334],
      [-0.853,3.179,15.328],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [7,2,3],
      [6,4,5],
      [4,6,7],
      [4,7,3],
      [8,7,6],
      [6,9,8],
      [10,2,7],
      [7,8,10],
      [11,6,1],
      [6,11,9],
      [12,3,2],
      [2,10,12],
      [13,14,15],
      [0,16,5],
      [13,5,16],
      [14,13,16],
      [5,13,11],
      [11,1,5],
      [3,12,4],
      [18,4,12],
      [17,18,12],
      [4,18,16],
      [16,0,4],
      [17,19,18],
      [8,9,21],
      [20,21,9],
      [11,13,9],
      [20,9,15],
      [15,9,13],
      [14,16,15],
      [21,20,19],
      [18,19,20],
      [18,15,16],
      [15,18,20],
      [19,17,12],
      [21,10,8],
      [10,21,19],
      [10,19,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.667,1.403],[-1.806,5.152]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.68,0.623],[4.76,6.85,0.58],[7.75,9.84,0.58],[10.74,12.84,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.48,
    sill: true,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571529-amsterdam",
  name: "Pand 12571529 (Amsterdam)",
  description: "Pand 12571529 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00018/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12180850 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180850",
  origin: [123870.22,487014.78],
  groundHeight: 43.919,
  groundSamplePoints: [[3.959,-3.894],[3.158,-4.691],[4.761,-3.098],[4.7,-4.639]],
  groundNapM: 0.929,
  parts: [
  {
    vertices: [
      [1.405,-4.528,-0.55],
      [-4.818,1.692,-0.55],
      [-3.273,3.228,-0.55],
      [-2.707,2.664,-0.55],
      [-1.049,4.311,-0.55],
      [4.611,-1.343,-0.55],
      [-2.625,2.745,-0.55],
      [3.017,-2.927,-0.55],
      [-4.237,1.111,-0.55],
      [1.405,-4.528,12.582],
      [3.017,-2.927,15.821],
      [-3.273,3.228,11.538],
      [-4.818,1.692,11.545],
      [-1.049,4.311,12.586],
      [-2.625,2.745,15.741],
      [-4.237,1.111,11.661],
      [-4.237,1.111,12.468],
      [-2.707,2.664,15.576],
      [-2.707,2.664,11.651],
      [4.611,-1.343,12.63],
    ],
    faces: [
      [1,2,3],
      [7,4,5],
      [3,0,8],
      [3,8,1],
      [4,7,6],
      [0,3,7],
      [6,7,3],
      [9,0,7],
      [7,10,9],
      [1,12,11],
      [11,2,1],
      [6,14,13],
      [13,4,6],
      [12,1,8],
      [8,15,12],
      [15,8,0],
      [15,9,16],
      [9,15,0],
      [16,18,15],
      [18,16,17],
      [4,13,5],
      [19,5,13],
      [19,7,5],
      [7,19,10],
      [2,11,3],
      [18,3,11],
      [18,17,14],
      [6,3,18],
      [18,14,6],
      [13,14,10],
      [10,19,13],
      [12,15,18],
      [18,11,12],
      [10,17,16],
      [16,9,10],
      [17,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.405,-4.53],[4.61,-1.344]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.63,0.72],[4.71,6.77,0.58],[7.67,9.73,0.58],[10.63,12.69,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180850-amsterdam",
  name: "Pand 12180850 (Amsterdam)",
  description: "Pand 12180850 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00045/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

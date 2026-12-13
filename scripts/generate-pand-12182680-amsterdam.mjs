// Pand 12182680 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182680",
  origin: [121772.43,486599.63],
  groundHeight: 43.884,
  groundSamplePoints: [[-1.672,-5.439],[-0.924,-5.509],[-2.419,-5.37],[-1.769,-6.485]],
  groundNapM: 0.894,
  parts: [
  {
    vertices: [
      [-0.423,3.376,-0.55],
      [-0.048,3.304,-0.55],
      [1.525,4.397,-0.55],
      [3.096,4.098,-0.55],
      [-0.05,-4.245,-0.55],
      [-3.04,-3.967,-0.55],
      [0.942,3.991,-0.55],
      [2.59,2.755,-0.55],
      [-2.394,-4.028,-0.55],
      [1.525,4.397,6.764],
      [0.942,3.991,7.138],
      [3.096,4.098,6.4],
      [-0.048,3.304,10.697],
      [-0.423,3.376,11.323],
      [0.942,3.991,9.611],
      [-2.394,-4.028,9.657],
      [-0.05,-4.245,9.606],
      [-3.04,-3.967,10.691],
      [2.59,2.755,7.184],
      [2.59,2.755,9.572],
      [0.507,2.946,9.617],
      [0.507,2.946,7.762],
    ],
    faces: [
      [7,2,3],
      [1,4,8],
      [0,8,5],
      [8,0,1],
      [2,7,6],
      [4,1,7],
      [6,7,1],
      [6,10,9],
      [9,2,6],
      [2,9,11],
      [11,3,2],
      [0,13,12],
      [12,1,0],
      [1,12,10],
      [10,6,1],
      [14,10,12],
      [16,8,4],
      [8,16,15],
      [15,5,8],
      [5,15,17],
      [17,0,5],
      [0,17,13],
      [3,11,7],
      [18,7,11],
      [18,19,16],
      [4,7,18],
      [18,16,4],
      [10,14,21],
      [20,21,14],
      [21,20,19],
      [19,18,21],
      [17,15,20],
      [12,13,17],
      [20,14,12],
      [12,17,20],
      [9,10,18],
      [18,11,9],
      [21,18,10],
      [15,16,20],
      [19,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.042,-3.956],[-0.052,-4.234]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.81,3.26,0.72],[4.45,6.33,0.65],[7.34,9.22,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182680-amsterdam",
  name: "Pand 12182680 (Amsterdam)",
  description: "Pand 12182680 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02401/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

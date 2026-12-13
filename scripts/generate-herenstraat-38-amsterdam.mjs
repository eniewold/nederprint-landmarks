// Herenstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167701",
  origin: [121033.76,487847.88],
  groundHeight: 44.566,
  groundSamplePoints: [[-3.508,-6.239],[-2.674,-6.718],[-4.342,-5.76],[-4.031,-7.149]],
  groundNapM: 1.576,
  parts: [
  {
    vertices: [
      [-1.936,-5.578,-0.55],
      [-2.938,-4.982,-0.55],
      [-4.252,-4.247,-0.55],
      [-4.486,-4.073,-0.55],
      [1.098,6.003,-0.55],
      [4.535,4.057,-0.55],
      [-1.167,-6.019,-0.55],
      [0.373,4.697,-0.55],
      [4.127,3.335,-0.55],
      [-4.486,-4.073,7.675],
      [-4.252,-4.247,8.144],
      [0.373,4.697,12.999],
      [0.373,4.697,7.439],
      [2.29,4.002,10.687],
      [2.29,4.002,12.994],
      [1.098,6.003,12.896],
      [-1.167,-6.019,6.749],
      [4.127,3.335,7.102],
      [4.127,3.335,12.988],
      [4.535,4.057,12.931],
      [-2.938,-4.982,10.579],
      [-1.936,-5.578,8.402],
    ],
    faces: [
      [0,8,6],
      [7,0,1],
      [7,2,3],
      [8,7,4],
      [8,4,5],
      [2,7,1],
      [8,0,7],
      [9,3,2],
      [2,10,9],
      [11,12,13],
      [13,14,11],
      [12,7,3],
      [3,9,12],
      [12,4,7],
      [12,11,15],
      [4,12,15],
      [8,17,16],
      [16,6,8],
      [18,13,17],
      [13,18,14],
      [4,15,5],
      [19,5,15],
      [5,19,17],
      [17,8,5],
      [18,17,19],
      [10,2,1],
      [1,20,10],
      [21,1,0],
      [1,21,20],
      [16,0,6],
      [0,16,21],
      [15,11,14],
      [18,19,14],
      [15,14,19],
      [10,20,13],
      [13,12,9],
      [9,10,13],
      [13,20,17],
      [16,17,21],
      [21,17,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.503,-4.11],[-1.168,-6.026]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.17,0.72],[4.08,5.48,0.58],[6.56,7.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.33,
    sill: true,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenstraat-38-amsterdam",
  name: "Herenstraat 38 (Amsterdam)",
  description: "Herenstraat 38 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01719/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

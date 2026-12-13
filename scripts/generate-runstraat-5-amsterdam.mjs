// Runstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174859",
  origin: [120723.86,486889.37],
  groundHeight: 44.313,
  groundSamplePoints: [[0.248,4.261],[1.303,4.214],[-0.808,4.308],[0.294,5.31]],
  groundNapM: 1.323,
  parts: [
  {
    vertices: [
      [-1.922,2.991,-0.55],
      [2.3,2.803,-0.55],
      [1.944,-3.046,-0.55],
      [-2.345,-2.793,-0.55],
      [0.812,-2.979,-0.55],
      [-1.044,-2.87,-0.55],
      [-1.116,2.955,-0.55],
      [-1.116,2.955,11.73],
      [-1.116,2.955,10.016],
      [-1.057,-1.883,9.83],
      [-1.057,-1.883,11.891],
      [-1.057,-1.883,9.601],
      [0.763,-1.864,9.649],
      [0.763,-1.864,12.091],
      [-2.345,-2.793,10.277],
      [-1.044,-2.87,9.568],
      [-1.044,-2.87,9.792],
      [1.944,-3.046,12.259],
      [2.3,2.803,12.112],
      [-1.922,2.991,10.317],
      [0.812,-2.979,9.613],
      [0.812,-2.979,12.133],
    ],
    faces: [
      [6,5,3],
      [3,0,6],
      [4,1,2],
      [5,6,4],
      [1,4,6],
      [10,8,9],
      [8,10,7],
      [9,11,12],
      [12,13,10],
      [10,9,12],
      [15,3,5],
      [15,16,14],
      [3,15,14],
      [11,9,16],
      [16,15,11],
      [1,18,2],
      [17,2,18],
      [14,0,3],
      [0,14,19],
      [8,7,18],
      [1,6,8],
      [8,18,1],
      [0,19,8],
      [8,6,0],
      [13,12,20],
      [20,21,13],
      [20,4,2],
      [20,17,21],
      [17,20,2],
      [15,5,4],
      [4,20,15],
      [14,16,9],
      [8,19,9],
      [14,9,19],
      [7,10,13],
      [17,18,13],
      [13,21,17],
      [7,13,18],
      [12,11,15],
      [15,20,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.299,2.819],[-1.923,3.006]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.54,0.72],[5.06,7.47,0.58],[8.37,10.78,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.7,
    sill: true,
    ledge: 4.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "runstraat-5-amsterdam",
  name: "Runstraat 5 (Amsterdam)",
  description: "Runstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03431/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004431?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

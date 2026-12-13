// Kerkstraat 291 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179246",
  origin: [121441.23,486205.31],
  groundHeight: 44.486,
  groundSamplePoints: [[-1.6,-7.592],[-0.686,-7.8],[-2.513,-7.383],[-1.833,-8.615]],
  groundNapM: 1.496,
  parts: [
  {
    vertices: [
      [-3.127,-5.847,-0.55],
      [-0.054,7.718,-0.55],
      [2.119,7.225,-0.55],
      [1.416,4.123,-0.55],
      [2.895,3.787,-0.55],
      [0.527,-6.679,-0.55],
      [-1.136,2.942,-0.55],
      [1.459,4.31,-0.55],
      [1.459,4.31,10.62],
      [2.119,7.225,10.569],
      [1.416,4.123,13.482],
      [1.459,4.31,13.483],
      [0.257,4.509,10.725],
      [0.257,4.509,13.472],
      [2.895,3.787,13.494],
      [0.527,-6.679,13.418],
      [-0.054,7.718,10.758],
      [-3.127,-5.847,13.387],
      [-1.136,2.942,13.451],
      [-1.136,2.942,10.842],
    ],
    faces: [
      [7,1,2],
      [6,7,3],
      [6,4,5],
      [5,0,6],
      [7,6,1],
      [4,6,3],
      [2,9,7],
      [8,7,9],
      [8,11,10],
      [3,7,8],
      [8,10,3],
      [12,13,11],
      [11,8,12],
      [3,10,4],
      [14,4,10],
      [4,14,15],
      [15,5,4],
      [1,16,9],
      [9,2,1],
      [17,0,5],
      [5,15,17],
      [19,6,0],
      [19,17,18],
      [17,19,0],
      [13,12,19],
      [19,18,13],
      [16,1,6],
      [6,19,16],
      [10,11,13],
      [15,14,18],
      [18,17,15],
      [10,13,18],
      [10,18,14],
      [8,9,12],
      [16,19,12],
      [16,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.126,-5.859],[0.527,-6.692]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.64,0.72],[4.72,6.79,0.58],[7.69,9.75,0.58],[10.65,12.72,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.36,
    sill: true,
    ledge: 4.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-291-amsterdam",
  name: "Kerkstraat 291 (Amsterdam)",
  description: "Kerkstraat 291 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01225/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

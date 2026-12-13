// Nieuwendijk 99 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253756",
  origin: [121590.49,487746.91],
  groundHeight: 44.986,
  groundSamplePoints: [[-9.094,4.358],[-9.521,3.501],[-8.666,5.216],[-10.033,4.827]],
  groundNapM: 1.996,
  parts: [
  {
    vertices: [
      [6.584,-5.592,-0.55],
      [-8.74,2.026,-0.55],
      [-8.579,2.335,-0.55],
      [-8.501,2.295,-0.55],
      [-8.084,3.075,-0.55],
      [-7.029,5.456,-0.55],
      [8.341,-1.518,-0.55],
      [3.617,-4.117,-0.55],
      [6.423,-0.648,-0.55],
      [-7.029,5.456,11.941],
      [-8.084,3.075,11.943],
      [6.423,-0.648,11.881],
      [6.423,-0.648,4.848],
      [8.341,-1.518,4.697],
      [-8.501,2.295,11.944],
      [-8.579,2.335,11.944],
      [-8.74,2.026,11.945],
      [3.617,-4.117,4.97],
      [6.584,-5.592,4.734],
      [3.617,-4.117,11.889],
      [5.796,-2.145,4.86],
      [5.796,-2.145,11.882],
    ],
    faces: [
      [8,0,7],
      [3,1,2],
      [7,5,8],
      [0,8,6],
      [1,3,7],
      [5,7,4],
      [4,7,3],
      [9,5,4],
      [4,10,9],
      [5,9,12],
      [12,8,5],
      [11,12,9],
      [8,12,13],
      [13,6,8],
      [2,15,14],
      [14,3,2],
      [10,4,3],
      [3,14,10],
      [15,2,1],
      [1,16,15],
      [18,7,0],
      [7,18,17],
      [21,17,20],
      [17,21,19],
      [17,1,7],
      [17,19,16],
      [1,17,16],
      [6,13,0],
      [18,0,13],
      [12,11,20],
      [21,20,11],
      [16,19,14],
      [14,15,16],
      [11,9,19],
      [21,11,19],
      [10,19,9],
      [14,19,10],
      [18,13,20],
      [20,17,18],
      [12,20,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.03,5.47],[-8.741,2.041]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.74,0.65],[6.75,8.5,0.65],[9.51,11.26,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.9,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-99-amsterdam",
  name: "Nieuwendijk 99 (Amsterdam)",
  description: "Nieuwendijk 99 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

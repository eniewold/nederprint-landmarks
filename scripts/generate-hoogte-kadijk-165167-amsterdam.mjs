// Hoogte Kadijk 165–167 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170871",
  origin: [123218.21,486744.08],
  groundHeight: 45.809,
  groundSamplePoints: [[-3.754,-6.569],[-1.432,-7.892],[-6.077,-5.247],[-4.274,-7.482]],
  groundNapM: 2.819,
  parts: [
  {
    vertices: [
      [1.556,-8.042,-0.55],
      [-7.734,-2.753,-0.55],
      [-1.457,8.081,-0.55],
      [7.678,2.71,-0.55],
      [7.09,1.677,-0.55],
      [-2.249,6.714,-0.55],
      [7.678,2.71,3.247],
      [-1.457,8.081,3.071],
      [7.09,1.677,3.162],
      [-2.249,6.714,2.957],
      [7.09,1.677,12.61],
      [-2.249,6.714,12.6],
      [-7.734,-2.753,12.69],
      [1.556,-8.042,12.702],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,2,5],
      [2,9,7],
      [9,11,8],
      [10,8,11],
      [9,5,1],
      [9,12,11],
      [12,9,1],
      [12,1,0],
      [0,13,12],
      [8,10,13],
      [0,4,8],
      [8,13,0],
      [6,7,8],
      [9,8,7],
      [11,12,13],
      [13,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.731,-2.751],[1.559,-8.041]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.98,0.617],[4.17,6.11,0.617],[7.12,9.06,0.617],[10.07,12.01,0.617]],
    depth: 0.41,
    arch: 0,
    crown: 12.65,
    sill: false,
    ledge: 3.5,
  },
  {
    line: [[7.682,2.711],[-1.454,8.082]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.41,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-165167-amsterdam",
  name: "Hoogte Kadijk 165–167 (Amsterdam)",
  description: "Hoogte Kadijk 165–167 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

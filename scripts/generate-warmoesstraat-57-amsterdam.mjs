// Warmoesstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178543",
  origin: [121699.56,487599.34],
  groundHeight: 45.072,
  groundSamplePoints: [[-5.077,3.361],[-5.678,2.693],[-4.476,4.029],[-5.857,4.063]],
  groundNapM: 2.082,
  parts: [
  {
    vertices: [
      [2.471,0.358,-0.55],
      [3.132,1.143,-0.55],
      [5.073,-0.108,-0.55],
      [2.579,-3.932,-0.55],
      [-5.275,1.126,-0.55],
      [-4.116,2.566,-0.55],
      [-3.96,2.441,-0.55],
      [-2.988,3.649,-0.55],
      [-3.145,3.774,-0.55],
      [-3.02,3.93,-0.55],
      [-2.871,3.798,-0.55],
      [-3.145,3.774,12.01],
      [-2.988,3.649,12.01],
      [-3.02,3.93,12.003],
      [3.132,1.143,11.935],
      [2.471,0.358,11.973],
      [-2.871,3.798,12.003],
      [-3.96,2.441,12.067],
      [-4.116,2.566,12.067],
      [-5.275,1.126,12.135],
      [2.579,-3.932,12.091],
      [5.073,-0.108,11.925],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [10,8,9],
      [3,0,2],
      [8,10,7],
      [0,4,6],
      [7,10,0],
      [0,6,7],
      [11,8,7],
      [7,12,11],
      [13,9,8],
      [8,11,13],
      [14,1,0],
      [0,15,14],
      [10,16,15],
      [15,0,10],
      [12,7,6],
      [6,17,12],
      [5,18,17],
      [17,6,5],
      [18,5,4],
      [4,19,18],
      [20,4,3],
      [4,20,19],
      [2,21,3],
      [20,3,21],
      [13,16,9],
      [10,9,16],
      [1,14,21],
      [21,2,1],
      [19,20,15],
      [17,18,19],
      [13,11,16],
      [21,14,15],
      [12,16,11],
      [21,15,20],
      [15,16,12],
      [17,19,15],
      [15,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.871,3.795],[-5.275,1.122]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,2.93,0.72],[4.18,5.94,0.58],[7.06,8.82,0.58],[9.88,11.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.99,
    sill: true,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-57-amsterdam",
  name: "Warmoesstraat 57 (Amsterdam)",
  description: "Warmoesstraat 57 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01810/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

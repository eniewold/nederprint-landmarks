// Zeedijk 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182374",
  origin: [121874.61,487520.72],
  groundHeight: 45.003,
  groundSamplePoints: [[-3.303,1.963],[-4.333,0.15],[-2.274,3.776],[-4.217,2.482]],
  groundNapM: 2.013,
  parts: [
  {
    vertices: [
      [0.055,-4.936,-0.55],
      [-4.189,-2.326,-0.55],
      [-0.072,4.926,-0.55],
      [4.204,2.33,-0.55],
      [1.757,3.816,-0.55],
      [-2.42,-3.413,-0.55],
      [4.204,2.33,7.676],
      [1.757,3.816,13.098],
      [-4.189,-2.326,9.195],
      [-2.42,-3.413,13.049],
      [0.055,-4.936,7.544],
      [-0.072,4.926,9.125],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.071,4.922],[-4.188,-2.329]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.15,0.622],[4.34,6.39,0.622],[7.4,9.45,0.622]],
    depth: 0.41,
    arch: 0,
    crown: 10.09,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-77-amsterdam",
  name: "Zeedijk 77 (Amsterdam)",
  description: "Zeedijk 77 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00083/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

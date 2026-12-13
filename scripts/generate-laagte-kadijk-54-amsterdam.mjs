// Laagte Kadijk 54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239316",
  origin: [122853.86,486900.59],
  groundHeight: 44.088,
  groundSamplePoints: [[2.636,4.488],[1.609,5.091],[3.664,3.884],[3.168,5.393]],
  groundNapM: 1.098,
  parts: [
  {
    vertices: [
      [0.107,-4.511,-0.55],
      [-4.0,-2.098,-0.55],
      [-0.101,4.541,-0.55],
      [4.008,2.128,-0.55],
      [2.535,-0.381,-0.55],
      [-1.566,2.047,-0.55],
      [2.535,-0.381,7.12],
      [4.008,2.128,3.703],
      [-0.101,4.541,3.706],
      [-1.566,2.047,7.104],
      [-4.0,-2.098,7.041],
      [0.107,-4.511,7.058],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.002,-2.108],[0.106,-4.522]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.516],[4.42,6.37,0.516]],
    depth: 0.41,
    arch: 0,
    crown: 7.01,
    sill: false,
    ledge: 3.75,
  },
  {
    line: [[4.007,2.117],[-0.102,4.531]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.66,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-54-amsterdam",
  name: "Laagte Kadijk 54 (Amsterdam)",
  description: "Laagte Kadijk 54 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track10_Sphere_00013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

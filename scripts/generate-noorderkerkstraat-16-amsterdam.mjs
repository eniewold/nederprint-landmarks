// Noorderkerkstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176959",
  origin: [120864.67,488120.65],
  groundHeight: 43.777,
  groundSamplePoints: [[6.429,1.816],[6.687,0.745],[6.17,2.886],[7.449,2.062]],
  groundNapM: 0.787,
  parts: [
  {
    vertices: [
      [5.634,-0.63,-0.55],
      [-5.469,-3.704,-0.55],
      [-5.948,-1.979,-0.55],
      [-4.344,-1.535,-0.55],
      [-5.04,0.981,-0.55],
      [4.598,3.651,-0.55],
      [5.14,1.41,-0.55],
      [-3.358,-3.121,-0.55],
      [-4.435,-1.204,-0.55],
      [5.634,-0.63,11.009],
      [5.14,1.41,14.085],
      [-5.04,0.981,10.983],
      [-4.435,-1.204,9.615],
      [-4.435,-1.204,14.204],
      [4.598,3.651,10.81],
      [-4.344,-1.535,9.651],
      [-5.948,-1.979,9.611],
      [-5.469,-3.704,9.799],
      [-4.035,-1.095,14.199],
      [-4.035,-1.095,9.625],
      [-3.358,-3.121,9.851],
      [-3.358,-3.121,11.071],
    ],
    faces: [
      [6,0,7],
      [3,1,2],
      [6,4,5],
      [8,7,3],
      [1,3,7],
      [4,6,8],
      [7,8,6],
      [6,10,9],
      [9,0,6],
      [12,4,8],
      [12,13,11],
      [4,12,11],
      [4,11,14],
      [14,5,4],
      [2,16,3],
      [15,3,16],
      [16,2,1],
      [1,17,16],
      [21,19,20],
      [19,21,18],
      [13,12,19],
      [19,18,13],
      [12,8,3],
      [3,15,12],
      [5,14,6],
      [10,6,14],
      [17,1,7],
      [7,20,17],
      [20,7,0],
      [20,9,21],
      [9,20,0],
      [11,13,18],
      [10,14,18],
      [11,18,14],
      [15,16,17],
      [19,12,15],
      [17,20,15],
      [19,15,20],
      [21,9,10],
      [10,18,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.634,-0.642],[4.599,3.639]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.27,0.72],[5.35,7.78,0.58],[8.68,11.1,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.74,
    sill: true,
    ledge: 4.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderkerkstraat-16-amsterdam",
  name: "Noorderkerkstraat 16 (Amsterdam)",
  description: "Noorderkerkstraat 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track41_Sphere_00004/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003889?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

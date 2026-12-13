// Egelantiersstraat 24–26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169307",
  origin: [120750.87,487814.16],
  groundHeight: 43.414,
  groundSamplePoints: [[1.418,-4.225],[3.031,-3.678],[-0.194,-4.772],[1.756,-5.219]],
  groundNapM: 0.424,
  parts: [
  {
    vertices: [
      [3.944,-1.935,-0.55],
      [1.453,-2.32,-0.55],
      [1.611,-2.727,-0.55],
      [-2.24,-4.034,-0.55],
      [-4.028,0.416,-0.55],
      [-2.65,0.958,-0.55],
      [-3.199,2.358,-0.55],
      [1.785,4.319,-0.55],
      [4.211,-1.844,-0.55],
      [-0.737,3.326,-0.55],
      [1.453,-2.32,10.316],
      [3.944,-1.935,6.781],
      [-3.199,2.358,6.639],
      [-2.65,0.958,6.656],
      [-0.737,3.326,10.287],
      [-4.028,0.416,4.615],
      [-2.24,-4.034,4.718],
      [1.611,-2.727,10.319],
      [1.785,4.319,6.39],
      [4.211,-1.844,6.376],
    ],
    faces: [
      [1,2,3],
      [3,4,5],
      [5,6,9],
      [0,7,8],
      [9,1,5],
      [1,3,5],
      [1,7,0],
      [7,1,9],
      [11,1,0],
      [1,11,10],
      [12,6,5],
      [5,13,12],
      [6,12,9],
      [14,9,12],
      [4,15,5],
      [13,5,15],
      [15,4,3],
      [3,16,15],
      [1,10,2],
      [17,2,10],
      [16,3,2],
      [2,17,16],
      [9,14,18],
      [18,7,9],
      [19,0,8],
      [0,19,11],
      [7,18,19],
      [19,8,7],
      [13,14,12],
      [13,15,16],
      [16,17,10],
      [14,13,10],
      [13,16,10],
      [10,11,14],
      [18,14,11],
      [19,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.241,-4.041],[4.21,-1.852]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.683],[4.06,5.65,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 6.29,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-2426-amsterdam",
  name: "Egelantiersstraat 24–26 (Amsterdam)",
  description: "Egelantiersstraat 24–26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track07_Sphere_00197/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Nieuwe Spiegelstraat 72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170891",
  origin: [121012.86,486249.72],
  groundHeight: 44.172,
  groundSamplePoints: [[4.919,-2.554],[4.414,-3.461],[5.423,-1.647],[5.836,-3.064]],
  groundNapM: 1.182,
  parts: [
  {
    vertices: [
      [2.73,-3.718,-0.55],
      [-5.387,0.861,-0.55],
      [-4.17,3.048,-0.55],
      [-1.558,1.572,-0.55],
      [-0.756,3.013,-0.55],
      [4.748,-0.089,-0.55],
      [-2.828,2.289,-0.55],
      [-2.962,-0.507,-0.55],
      [-3.084,2.075,9.253],
      [-3.084,2.075,6.564],
      [-2.691,-0.141,6.504],
      [-2.691,-0.141,9.279],
      [-0.756,3.013,9.15],
      [-1.558,1.572,9.206],
      [4.748,-0.089,9.005],
      [2.73,-3.718,9.145],
      [-2.828,2.289,9.24],
      [-2.828,2.289,6.561],
      [-4.17,3.048,6.617],
      [-5.387,0.861,6.606],
      [-2.962,-0.507,6.504],
      [-2.962,-0.507,9.296],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [0,3,5],
      [1,6,7],
      [6,3,7],
      [11,9,10],
      [9,11,8],
      [12,4,3],
      [3,13,12],
      [4,12,14],
      [14,5,4],
      [5,14,0],
      [15,0,14],
      [9,8,16],
      [16,17,9],
      [2,18,17],
      [17,6,2],
      [20,1,7],
      [1,20,19],
      [11,10,20],
      [20,21,11],
      [19,2,1],
      [2,19,18],
      [20,7,0],
      [20,15,21],
      [15,20,0],
      [17,16,13],
      [3,6,17],
      [17,13,3],
      [9,17,18],
      [20,10,19],
      [18,19,9],
      [9,19,10],
      [14,12,13],
      [21,15,11],
      [16,8,13],
      [11,15,13],
      [11,13,8],
      [14,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.73,-3.711],[4.748,-0.084]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.26,5.86,0.58],[6.76,8.37,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.01,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-72-amsterdam",
  name: "Nieuwe Spiegelstraat 72 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 72 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00246/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Maarten Jansz. Kosterstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241751",
  origin: [121914.51,485976.75],
  groundHeight: 42.099,
  groundSamplePoints: [[7.089,1.949],[6.844,2.994],[7.335,0.904],[8.111,2.189]],
  groundNapM: -0.891,
  parts: [
  {
    vertices: [
      [-6.261,0.462,-0.55],
      [5.284,3.731,-0.55],
      [6.265,-0.449,-0.55],
      [-5.282,-3.749,-0.55],
      [-5.081,-3.691,-0.55],
      [-5.467,0.686,-0.55],
      [-5.467,0.686,11.865],
      [-6.261,0.462,11.553],
      [5.284,3.731,13.741],
      [-5.467,0.686,13.598],
      [-5.081,-3.691,11.584],
      [-5.081,-3.691,13.646],
      [6.265,-0.449,13.797],
      [-5.282,-3.749,11.505],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [11,6,10],
      [6,11,9],
      [1,8,2],
      [12,2,8],
      [13,0,3],
      [0,13,7],
      [13,3,4],
      [4,10,13],
      [10,4,2],
      [10,12,11],
      [12,10,2],
      [6,7,10],
      [13,10,7],
      [8,9,12],
      [11,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.26,0.46],[-5.281,-3.75]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.64,0.65],[6.65,8.35,0.65],[9.36,11.07,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.71,
    sill: false,
    ledge: 3.26,
    top: {"center":2.16,"width":3.24,"peak":14.1,"eave":11.56,"form":"tuit","depth":0.17},
  },
  {
    line: [[6.266,-0.45],[5.284,3.73]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.24,0.72],[4.43,6.64,0.65],[7.65,9.85,0.65],[10.86,13.07,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "maarten-jansz-kosterstraat-3-amsterdam",
  name: "Maarten Jansz. Kosterstraat 3 (Amsterdam)",
  description: "Maarten Jansz. Kosterstraat 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00128/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004233?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

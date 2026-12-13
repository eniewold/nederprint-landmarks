// Vinkenstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167771",
  origin: [121046.37,488271.15],
  groundHeight: 43.833,
  groundSamplePoints: [[3.456,3.953],[4.204,3.292],[2.707,4.614],[4.151,4.74]],
  groundNapM: 0.843,
  parts: [
  {
    vertices: [
      [1.064,4.275,-0.55],
      [4.058,1.631,-0.55],
      [-0.726,-3.958,-0.55],
      [-4.295,-1.984,-0.55],
      [2.671,2.856,-0.55],
      [-1.975,-3.267,-0.55],
      [4.058,1.631,11.134],
      [2.671,2.856,15.435],
      [1.064,4.275,11.054],
      [-0.726,-3.958,11.087],
      [-4.295,-1.984,11.205],
      [-1.975,-3.267,14.334],
      [-1.975,-3.267,16.502],
      [-0.872,-1.235,15.472],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [0,8,4],
      [7,4,8],
      [1,6,9],
      [9,2,1],
      [8,0,3],
      [3,10,8],
      [10,3,5],
      [11,12,10],
      [10,5,11],
      [11,13,12],
      [9,5,2],
      [5,9,11],
      [10,7,8],
      [13,10,12],
      [7,10,13],
      [7,13,6],
      [9,6,11],
      [13,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.059,1.619],[1.065,4.264]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.61,0.72],[4.8,7.58,0.65],[8.59,11.38,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.3,
    sill: false,
    ledge: 4.41,
    top: {"center":2.0,"width":2.92,"peak":15.14,"eave":12.15,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-1-amsterdam",
  name: "Vinkenstraat 1 (Amsterdam)",
  description: "Vinkenstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00097/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

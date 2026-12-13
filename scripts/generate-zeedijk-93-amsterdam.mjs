// Zeedijk 93 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182293",
  origin: [121855.19,487473.78],
  groundHeight: 45.006,
  groundSamplePoints: [[-5.062,2.974],[-5.635,1.518],[-4.49,4.429],[-6.039,3.358]],
  groundNapM: 2.016,
  parts: [
  {
    vertices: [
      [2.671,-5.411,-0.55],
      [-4.95,-0.427,-0.55],
      [-2.66,5.393,-0.55],
      [4.916,0.501,-0.55],
      [-1.602,-2.617,-0.55],
      [-3.777,2.556,-0.55],
      [3.885,-2.215,-0.55],
      [3.066,-4.372,-0.55],
      [-1.602,-2.617,9.375],
      [-1.602,-2.617,10.932],
      [-0.73,-2.106,10.879],
      [-4.95,-0.427,9.465],
      [-3.777,2.556,14.731],
      [-2.66,5.393,9.732],
      [4.916,0.501,10.112],
      [2.671,-5.411,11.187],
      [3.066,-4.372,11.084],
      [3.885,-2.215,14.864],
    ],
    faces: [
      [5,4,1],
      [3,5,2],
      [4,3,6],
      [4,7,0],
      [3,4,5],
      [4,6,7],
      [9,10,8],
      [8,1,4],
      [1,8,11],
      [11,5,1],
      [5,11,12],
      [13,2,5],
      [5,12,13],
      [2,13,3],
      [14,3,13],
      [7,16,0],
      [15,0,16],
      [6,17,16],
      [16,7,6],
      [3,14,6],
      [17,6,14],
      [8,4,0],
      [8,15,9],
      [15,8,0],
      [10,12,11],
      [11,8,10],
      [10,16,17],
      [12,10,17],
      [16,10,15],
      [9,15,10],
      [14,13,17],
      [12,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.661,5.39],[-4.951,-0.431]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.08,0.65],[5.16,7.19,0.58],[8.09,10.12,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.48,
    sill: true,
    ledge: 4.32,
    top: {"center":3.13,"width":5.18,"peak":14.51,"eave":10.33,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-93-amsterdam",
  name: "Zeedijk 93 (Amsterdam)",
  description: "Zeedijk 93 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02853/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

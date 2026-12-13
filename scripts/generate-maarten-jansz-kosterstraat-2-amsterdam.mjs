// Maarten Jansz. Kosterstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182398",
  origin: [121912.82,485980.6],
  groundHeight: 43.562,
  groundSamplePoints: [[-6.424,-1.646],[-6.675,-0.609],[-7.444,-1.893],[-7.695,-0.857]],
  groundNapM: 0.572,
  parts: [
  {
    vertices: [
      [-5.615,0.747,-0.55],
      [3.07,3.228,-0.55],
      [3.584,1.429,-0.55],
      [5.819,2.068,-0.55],
      [6.484,-0.259,-0.55],
      [-4.61,-3.399,-0.55],
      [3.538,1.593,-0.55],
      [3.62,-1.069,-0.55],
      [3.62,-1.069,3.951],
      [-5.147,-1.181,-0.55],
      [3.07,3.228,8.815],
      [-5.615,0.747,8.738],
      [3.62,-1.069,9.01],
      [2.916,1.394,3.967],
      [2.916,1.394,9.616],
      [-5.147,-1.181,9.666],
      [-4.61,-3.399,9.128],
      [6.484,-0.259,3.922],
      [5.819,2.068,3.937],
      [3.538,1.593,3.961],
      [3.538,1.593,9.612],
      [3.584,1.429,3.96],
    ],
    faces: [
      [9,2,7],
      [2,3,4],
      [7,5,9],
      [6,0,1],
      [2,4,7],
      [0,6,9],
      [2,9,6],
      [0,11,1],
      [10,1,11],
      [13,14,12],
      [12,8,13],
      [16,9,5],
      [9,16,15],
      [3,18,17],
      [17,4,3],
      [8,5,7],
      [8,12,16],
      [5,8,16],
      [17,7,4],
      [7,17,8],
      [11,0,9],
      [9,15,11],
      [20,13,19],
      [13,20,14],
      [6,19,21],
      [21,2,6],
      [2,21,18],
      [18,3,2],
      [1,10,19],
      [19,6,1],
      [20,19,10],
      [16,12,15],
      [14,15,12],
      [8,17,21],
      [19,13,21],
      [18,21,17],
      [8,21,13],
      [15,14,11],
      [10,11,14],
      [20,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.614,0.745],[-4.609,-3.401]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.31,5.96,0.58],[6.86,8.5,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.14,
    sill: true,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "maarten-jansz-kosterstraat-2-amsterdam",
  name: "Maarten Jansz. Kosterstraat 2 (Amsterdam)",
  description: "Maarten Jansz. Kosterstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00130/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004233?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

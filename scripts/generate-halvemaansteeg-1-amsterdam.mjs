// Halvemaansteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180338",
  origin: [121537.18,486661.69],
  groundHeight: 43.517,
  groundSamplePoints: [[-4.499,-0.442],[-4.428,-1.459],[-4.569,0.576],[-5.546,-0.514]],
  groundNapM: 0.527,
  parts: [
  {
    vertices: [
      [-3.292,1.692,-0.55],
      [2.946,2.382,-0.55],
      [3.359,-1.664,-0.55],
      [-3.011,-2.379,-0.55],
      [-3.148,-0.393,-0.55],
      [3.173,0.161,-0.55],
      [-3.292,1.692,11.737],
      [-3.148,-0.393,12.855],
      [-3.011,-2.379,11.593],
      [2.946,2.382,11.643],
      [3.173,0.161,12.836],
      [3.359,-1.664,11.674],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.293,1.687],[-3.011,-2.384]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.81,0.72],[4.0,5.78,0.65],[6.79,8.56,0.65],[9.57,11.34,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.98,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "halvemaansteeg-1-amsterdam",
  name: "Halvemaansteeg 1 (Amsterdam)",
  description: "Halvemaansteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03444/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003330?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Korte Leidsedwarsstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173757",
  origin: [120572.56,486514.5],
  groundHeight: 43.926,
  groundSamplePoints: [[-3.197,-4.208],[-4.647,-4.136],[-3.992,-4.894],[-5.302,-3.378]],
  groundNapM: 0.936,
  parts: [
  {
    vertices: [
      [-4.14,-1.054,-0.55],
      [2.575,4.738,-0.55],
      [3.412,3.183,-0.55],
      [1.951,1.972,-0.55],
      [3.585,0.08,-0.55],
      [-1.52,-4.087,-0.55],
      [0.247,2.731,-0.55],
      [2.241,1.635,-0.55],
      [-2.72,-2.698,-0.55],
      [-1.52,-4.087,10.838],
      [3.585,0.08,10.484],
      [2.575,4.738,9.449],
      [0.247,2.731,9.474],
      [3.412,3.183,9.414],
      [1.951,1.972,9.43],
      [0.247,2.731,10.282],
      [-4.14,-1.054,10.251],
      [2.241,1.635,9.42],
      [2.241,1.635,13.523],
      [1.859,1.302,9.424],
      [1.859,1.302,13.525],
      [-2.72,-2.698,13.55],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [6,8,0],
      [1,3,6],
      [8,7,5],
      [7,6,3],
      [6,7,8],
      [10,5,4],
      [5,10,9],
      [6,12,11],
      [11,1,6],
      [1,11,13],
      [13,2,1],
      [13,3,2],
      [3,13,14],
      [0,16,12],
      [12,6,0],
      [15,12,16],
      [17,18,10],
      [4,7,17],
      [17,10,4],
      [19,20,18],
      [18,17,19],
      [3,14,17],
      [17,7,3],
      [16,0,8],
      [8,21,16],
      [9,8,5],
      [8,9,21],
      [12,15,19],
      [20,19,15],
      [13,11,14],
      [19,17,14],
      [12,14,11],
      [12,19,14],
      [15,16,21],
      [21,20,15],
      [20,21,9],
      [20,10,18],
      [10,20,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.14,-1.051],[-1.521,-4.083]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.65,0.58],[8.55,10.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.56,
    sill: true,
    ledge: 4.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-3-amsterdam",
  name: "Korte Leidsedwarsstraat 3 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01627/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

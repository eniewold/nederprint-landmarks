// Plantage Doklaan 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181485",
  origin: [122573.26,486862.78],
  groundHeight: 44.106,
  groundSamplePoints: [[2.796,3.516],[5.415,1.996],[0.177,5.037],[3.323,4.425]],
  groundNapM: 1.116,
  parts: [
  {
    vertices: [
      [3.976,-6.181,-0.55],
      [-7.625,1.372,-0.55],
      [-5.08,5.002,-0.55],
      [-3.119,5.403,-0.55],
      [7.356,-0.679,-0.55],
      [-5.183,4.856,-0.55],
      [6.322,-2.362,-0.55],
      [-5.08,5.002,16.562],
      [-5.183,4.856,16.759],
      [-3.119,5.403,15.084],
      [-7.625,1.372,16.145],
      [3.976,-6.181,16.592],
      [7.356,-0.679,15.044],
      [6.322,-2.362,17.231],
    ],
    faces: [
      [5,2,3],
      [3,4,6],
      [3,0,1],
      [1,5,3],
      [0,3,6],
      [7,2,5],
      [5,8,7],
      [2,7,9],
      [9,3,2],
      [10,5,1],
      [5,10,8],
      [10,1,0],
      [0,11,10],
      [3,9,12],
      [12,4,3],
      [4,12,6],
      [13,6,12],
      [6,13,11],
      [11,0,6],
      [9,7,8],
      [13,12,9],
      [9,8,13],
      [10,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.356,-0.692],[-3.12,5.39]],
    margin: 0.44,
    bays: 5,
    entrance: 0,
    storeys: [[0.51,4.27,0.582],[5.59,8.19,0.58],[9.14,11.74,0.58],[12.09,14.69,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.61,
    sill: false,
    ledge: 4.81,
  },
  {
    line: [[-5.081,4.989],[-7.626,1.359]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.55,0.72],[4.63,6.7,0.58],[7.6,9.67,0.58],[10.57,12.64,0.58],[13.54,15.61,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-doklaan-4-amsterdam",
  name: "Plantage Doklaan 4 (Amsterdam)",
  description: "Plantage Doklaan 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01182/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004536?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

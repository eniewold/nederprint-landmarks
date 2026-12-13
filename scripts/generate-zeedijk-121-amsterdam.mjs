// Zeedijk 121 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177938",
  origin: [121844.5,487402.39],
  groundHeight: 44.94,
  groundSamplePoints: [[-5.141,1.849],[-5.136,0.677],[-5.146,3.021],[-6.191,1.844]],
  groundNapM: 1.95,
  parts: [
  {
    vertices: [
      [-3.781,-0.485,-0.55],
      [-3.8,4.203,-0.55],
      [4.7,-0.184,-0.55],
      [2.8,-3.875,-0.55],
      [4.067,-1.414,-0.55],
      [3.592,-2.337,-0.55],
      [-3.786,0.873,-0.55],
      [-3.792,2.212,-0.55],
      [-3.781,-0.485,11.082],
      [2.8,-3.875,9.89],
      [3.592,-2.337,14.168],
      [4.7,-0.184,13.826],
      [-3.8,4.203,13.633],
      [-3.792,2.212,15.116],
      [-3.786,0.873,14.165],
      [4.067,-1.414,14.972],
    ],
    faces: [
      [0,5,3],
      [4,0,6],
      [2,7,1],
      [6,2,4],
      [0,4,5],
      [2,6,7],
      [9,0,3],
      [0,9,8],
      [5,10,9],
      [9,3,5],
      [1,12,2],
      [11,2,12],
      [12,1,7],
      [7,13,12],
      [14,7,6],
      [7,14,13],
      [2,11,4],
      [15,4,11],
      [8,6,0],
      [6,8,14],
      [4,15,10],
      [10,5,4],
      [12,13,11],
      [15,11,13],
      [9,14,8],
      [14,9,10],
      [13,14,15],
      [10,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.801,4.199],[-3.781,-0.49]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.71,3.95,0.506],[4.57,6.73,0.506],[7.63,9.79,0.506],[10.69,12.85,0.506]],
    depth: 0.41,
    arch: 0,
    crown: 13.77,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-121-amsterdam",
  name: "Zeedijk 121 (Amsterdam)",
  description: "Zeedijk 121 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02868/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

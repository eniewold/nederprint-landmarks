// Madelievenstraat 14–18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174143",
  origin: [120457.17,487759.03],
  groundHeight: 43.939,
  groundSamplePoints: [[6.096,2.07],[6.881,-0.225],[5.312,4.365],[7.09,2.41]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [-6.375,2.991,-0.55],
      [3.254,6.213,-0.55],
      [6.392,-2.966,-0.55],
      [2.277,-4.35,-0.55],
      [-3.228,-6.287,-0.55],
      [-3.714,3.881,-0.55],
      [-5.544,0.542,-0.55],
      [6.392,-2.966,11.264],
      [3.254,6.213,11.188],
      [2.277,-4.35,11.195],
      [-4.186,1.307,11.07],
      [-4.186,1.307,8.399],
      [-5.544,0.542,8.496],
      [-5.544,0.542,11.048],
      [-6.375,2.991,8.296],
      [-3.228,-6.287,11.104],
      [-3.714,3.881,8.16],
      [-3.714,3.881,11.072],
    ],
    faces: [
      [3,1,2],
      [3,4,6],
      [6,0,5],
      [1,3,5],
      [3,6,5],
      [1,8,2],
      [7,2,8],
      [9,3,2],
      [2,7,9],
      [12,13,10],
      [10,11,12],
      [14,0,6],
      [6,12,14],
      [15,4,3],
      [3,9,15],
      [12,6,4],
      [12,15,13],
      [15,12,4],
      [16,17,8],
      [1,5,16],
      [16,8,1],
      [17,16,11],
      [11,10,17],
      [0,14,16],
      [16,5,0],
      [7,8,9],
      [13,15,10],
      [17,10,8],
      [9,10,15],
      [10,9,8],
      [12,11,14],
      [16,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.388,-2.956],[3.25,6.223]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.61,0.68],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-3.232,-6.276],[6.388,-2.956]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.59,0.697],[3.78,5.33,0.65],[6.34,7.89,0.65],[8.9,10.45,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "madelievenstraat-1418-amsterdam",
  name: "Madelievenstraat 14–18 (Amsterdam)",
  description: "Madelievenstraat 14–18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00987/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004238?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

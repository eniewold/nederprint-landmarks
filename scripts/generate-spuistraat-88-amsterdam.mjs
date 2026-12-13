// Spuistraat 88 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175820",
  origin: [121218.93,487608.97],
  groundHeight: 43.474,
  groundSamplePoints: [[4.969,-3.021],[4.12,-4.026],[5.818,-2.016],[5.771,-3.698]],
  groundNapM: 0.484,
  parts: [
  {
    vertices: [
      [-5.293,-0.531,-0.55],
      [-2.393,4.486,-0.55],
      [5.636,-0.155,-0.55],
      [2.291,-4.134,-0.55],
      [2.241,-4.173,-0.55],
      [3.962,-2.145,-0.55],
      [-3.852,1.961,-0.55],
      [5.636,-0.155,11.299],
      [-2.393,4.486,10.872],
      [3.962,-2.145,15.645],
      [2.241,-4.173,11.282],
      [2.291,-4.134,11.38],
      [-3.852,1.961,15.842],
      [-5.293,-0.531,10.996],
    ],
    faces: [
      [1,2,5],
      [6,3,4],
      [4,0,6],
      [6,1,5],
      [3,6,5],
      [1,8,2],
      [7,2,8],
      [2,7,5],
      [9,5,7],
      [10,4,3],
      [3,11,10],
      [8,1,6],
      [6,12,8],
      [13,0,4],
      [4,10,13],
      [13,6,0],
      [6,13,12],
      [5,9,11],
      [11,3,5],
      [7,8,9],
      [12,9,8],
      [11,9,12],
      [12,13,10],
      [10,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.24,-4.16],[5.635,-0.14]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.31,0.571],[4.39,6.22,0.571],[7.12,8.95,0.571],[9.85,11.68,0.571]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.32,
    sill: true,
    ledge: 3.83,
    top: {"center":2.63,"width":4.18,"peak":15.54,"eave":12.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-88-amsterdam",
  name: "Spuistraat 88 (Amsterdam)",
  description: "Spuistraat 88 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00269/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

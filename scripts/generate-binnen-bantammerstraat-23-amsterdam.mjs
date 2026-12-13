// Binnen Bantammerstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181790",
  origin: [122004.15,487423.1],
  groundHeight: 44.727,
  groundSamplePoints: [[-2.517,-4.181],[-1.674,-4.746],[-3.36,-3.616],[-3.102,-5.053]],
  groundNapM: 1.737,
  parts: [
  {
    vertices: [
      [-3.451,-1.926,-0.55],
      [-3.476,-1.862,-0.55],
      [-0.049,4.041,-0.55],
      [3.562,2.088,-0.55],
      [-0.08,-4.186,-0.55],
      [2.196,2.827,-0.55],
      [-1.688,-3.108,-0.55],
      [-3.476,-1.862,7.477],
      [-3.451,-1.926,7.573],
      [-0.049,4.041,6.843],
      [3.562,2.088,8.404],
      [2.196,2.827,11.203],
      [-0.08,-4.186,7.714],
      [-1.688,-3.108,11.213],
      [-1.103,1.726,10.295],
      [-1.103,1.726,7.507],
      [-1.131,-1.298,10.31],
      [0.108,0.861,10.295],
      [0.108,0.861,10.058],
      [-0.121,0.253,10.299],
    ],
    faces: [
      [6,1,2],
      [4,5,3],
      [5,4,6],
      [1,6,0],
      [5,6,2],
      [7,1,0],
      [0,8,7],
      [9,2,1],
      [1,7,9],
      [5,11,10],
      [10,3,5],
      [3,10,12],
      [12,4,3],
      [8,0,6],
      [6,13,8],
      [12,6,4],
      [6,12,13],
      [2,9,5],
      [11,5,9],
      [14,15,16],
      [15,14,18],
      [17,18,14],
      [17,19,18],
      [7,16,15],
      [16,7,8],
      [9,7,15],
      [16,8,13],
      [11,9,15],
      [19,16,13],
      [11,15,18],
      [19,13,11],
      [11,18,19],
      [14,16,19],
      [19,17,14],
      [12,10,13],
      [11,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.451,-1.93],[-0.08,-4.19]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.65,0.72],[3.84,5.4,0.65],[6.41,7.96,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
    top: {"center":2.03,"width":2.98,"peak":11.87,"eave":8.45,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-23-amsterdam",
  name: "Binnen Bantammerstraat 23 (Amsterdam)",
  description: "Binnen Bantammerstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00629/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Tichelstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169481",
  origin: [120518.77,488050.13],
  groundHeight: 43.538,
  groundSamplePoints: [[-5.891,-1.481],[-5.575,-2.609],[-6.206,-0.352],[-6.902,-1.763]],
  groundNapM: 0.548,
  parts: [
  {
    vertices: [
      [-3.933,-3.366,-0.55],
      [-4.122,-2.594,-0.55],
      [-4.176,-2.602,-0.55],
      [-5.222,1.139,-0.55],
      [4.054,3.285,-0.55],
      [5.249,-1.03,-0.55],
      [0.943,2.565,-0.55],
      [1.588,-1.962,-0.55],
      [5.249,-1.03,6.491],
      [4.054,3.285,6.52],
      [0.943,2.565,6.566],
      [-4.176,-2.602,9.58],
      [-4.122,-2.594,9.578],
      [-5.222,1.139,9.622],
      [1.588,-1.962,6.545],
      [-3.933,-3.366,9.57],
      [1.588,-1.962,9.409],
      [0.943,2.565,9.442],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [1,7,0],
      [1,3,6],
      [7,6,5],
      [7,1,6],
      [4,9,8],
      [8,5,4],
      [6,10,9],
      [9,4,6],
      [12,2,1],
      [2,12,11],
      [11,3,2],
      [3,11,13],
      [8,7,5],
      [7,8,14],
      [14,0,7],
      [14,16,15],
      [0,14,15],
      [3,13,10],
      [10,6,3],
      [17,10,13],
      [10,17,16],
      [16,14,10],
      [15,1,0],
      [1,15,12],
      [8,9,10],
      [10,14,8],
      [13,11,12],
      [16,17,12],
      [12,15,16],
      [13,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.221,1.139],[-3.96,-3.374]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.506],[4.15,6.02,0.506],[7.03,8.89,0.506]],
    depth: 0.41,
    arch: 0,
    crown: 9.53,
    sill: false,
    ledge: 3.48,
  },
  {
    line: [[5.25,-1.031],[4.055,3.284]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.96,0.72],[4.15,5.82,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-7-amsterdam",
  name: "Tichelstraat 7 (Amsterdam)",
  description: "Tichelstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00272/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

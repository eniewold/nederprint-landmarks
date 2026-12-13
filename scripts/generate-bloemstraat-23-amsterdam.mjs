// Bloemstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172768",
  origin: [120596.77,487487.29],
  groundHeight: 43.815,
  groundSamplePoints: [[3.462,-9.487],[4.675,-9.05],[2.249,-9.924],[3.818,-10.475]],
  groundNapM: 0.825,
  parts: [
  {
    vertices: [
      [-5.431,7.343,-0.55],
      [-0.584,9.11,-0.55],
      [5.432,-7.334,-0.55],
      [5.239,-7.405,-0.55],
      [5.175,-7.221,-0.55],
      [3.153,-7.932,-0.55],
      [3.227,-8.129,-0.55],
      [0.58,-9.082,-0.55],
      [-2.885,8.271,-0.55],
      [-0.584,9.11,14.367],
      [-2.885,8.271,18.491],
      [-5.431,7.343,14.04],
      [0.58,-9.082,13.893],
      [5.432,-7.334,14.568],
      [3.227,-8.129,18.517],
      [3.153,-7.932,18.516],
      [5.239,-7.405,14.914],
      [5.175,-7.221,14.908],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,0,8],
      [5,1,4],
      [0,5,7],
      [1,5,8],
      [8,10,9],
      [9,1,8],
      [12,0,7],
      [0,12,11],
      [1,9,2],
      [13,2,9],
      [12,7,6],
      [6,14,12],
      [5,15,6],
      [14,6,15],
      [0,11,8],
      [10,8,11],
      [13,3,2],
      [3,13,16],
      [17,5,4],
      [5,17,15],
      [17,4,3],
      [3,16,17],
      [15,11,12],
      [12,14,15],
      [11,15,10],
      [10,15,17],
      [13,9,17],
      [17,16,13],
      [10,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.586,9.101],[-5.432,7.335]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.19,0.561],[5.27,7.77,0.561],[8.67,11.17,0.561],[12.07,14.57,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.21,
    sill: true,
    ledge: 4.71,
  },
  {
    line: [[0.578,-9.091],[5.431,-7.343]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.34,0.561],[4.42,6.33,0.561],[7.23,9.14,0.561],[10.04,11.95,0.561],[12.85,14.76,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-23-amsterdam",
  name: "Bloemstraat 23 (Amsterdam)",
  description: "Bloemstraat 23 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01166/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

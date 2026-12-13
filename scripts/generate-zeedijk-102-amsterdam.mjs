// Zeedijk 102 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177995",
  origin: [121833.06,487457.86],
  groundHeight: 44.98,
  groundSamplePoints: [[6.08,-2.883],[5.601,-4.859],[6.56,-0.907],[7.101,-3.131]],
  groundNapM: 1.99,
  parts: [
  {
    vertices: [
      [3.809,-6.514,-0.55],
      [-6.166,-1.055,-0.55],
      [-3.261,6.413,-0.55],
      [5.728,1.39,-0.55],
      [-4.168,-2.148,-0.55],
      [3.085,2.867,-0.55],
      [-3.818,4.98,-0.55],
      [-3.261,6.413,3.054],
      [-3.818,4.98,3.078],
      [-1.36,3.893,6.11],
      [-1.36,3.893,3.418],
      [-3.818,4.98,3.414],
      [3.085,2.867,3.976],
      [5.728,1.39,12.891],
      [3.085,2.867,12.851],
      [3.809,-6.514,12.895],
      [-6.166,-1.055,4.167],
      [-4.168,-2.148,6.456],
      [-4.168,-2.148,12.774],
      [-1.838,2.865,6.169],
      [-1.838,2.865,3.427],
      [-1.838,2.865,12.786],
    ],
    faces: [
      [6,2,5],
      [5,3,0],
      [4,1,6],
      [4,5,0],
      [5,4,6],
      [7,2,6],
      [6,8,7],
      [8,11,10],
      [9,10,11],
      [2,7,5],
      [12,5,7],
      [12,14,13],
      [3,5,12],
      [12,13,3],
      [3,13,0],
      [15,0,13],
      [8,6,1],
      [8,16,11],
      [16,8,1],
      [16,1,4],
      [4,17,16],
      [17,4,0],
      [17,15,18],
      [15,17,0],
      [10,9,20],
      [19,20,9],
      [19,21,14],
      [12,20,19],
      [19,14,12],
      [21,19,17],
      [17,18,21],
      [13,14,15],
      [18,15,14],
      [21,18,14],
      [7,8,10],
      [10,20,12],
      [12,7,10],
      [11,16,19],
      [19,9,11],
      [17,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.809,-6.517],[5.728,1.387]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.48,0.611],[4.56,6.51,0.58],[7.41,9.36,0.58],[10.26,12.21,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.85,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-102-amsterdam",
  name: "Zeedijk 102 (Amsterdam)",
  description: "Zeedijk 102 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02858/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

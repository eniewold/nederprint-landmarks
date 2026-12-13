// Nieuwendijk 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179602",
  origin: [121460.95,487990.03],
  groundHeight: 45.348,
  groundSamplePoints: [[7.072,4.02],[6.401,4.95],[7.743,3.09],[7.923,4.634]],
  groundNapM: 2.358,
  parts: [
  {
    vertices: [
      [4.635,5.085,-0.55],
      [7.32,1.364,-0.55],
      [-5.02,-5.176,-0.55],
      [-7.089,-1.277,-0.55],
      [-6.495,-0.955,-0.55],
      [-4.249,-4.767,-0.55],
      [5.986,3.213,-0.55],
      [-5.003,-3.488,11.551],
      [-5.003,-3.488,3.399],
      [-4.249,-4.767,3.433],
      [-4.249,-4.767,9.447],
      [5.986,3.213,11.474],
      [4.635,5.085,8.232],
      [7.32,1.364,8.252],
      [-6.495,-0.955,3.332],
      [-7.089,-1.277,2.825],
      [-5.02,-5.176,2.779],
      [-6.495,-0.955,7.408],
    ],
    faces: [
      [4,0,6],
      [6,1,5],
      [4,2,3],
      [5,4,6],
      [2,4,5],
      [10,8,9],
      [8,10,7],
      [0,12,6],
      [11,6,12],
      [6,11,13],
      [13,1,6],
      [9,5,1],
      [9,13,10],
      [13,9,1],
      [3,15,4],
      [14,4,15],
      [16,3,2],
      [3,16,15],
      [17,14,8],
      [8,7,17],
      [14,17,12],
      [0,4,14],
      [14,12,0],
      [16,2,5],
      [5,9,16],
      [10,13,11],
      [11,7,10],
      [7,11,12],
      [12,17,7],
      [14,15,8],
      [16,9,8],
      [16,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.319,1.37],[4.635,5.09]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.16,0.72],[4.24,5.84,0.58],[6.74,8.34,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.98,
    sill: true,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-4-amsterdam",
  name: "Nieuwendijk 4 (Amsterdam)",
  description: "Nieuwendijk 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02585/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

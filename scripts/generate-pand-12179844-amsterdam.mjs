// Pand 12179844 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179844",
  origin: [121229.52,488100.93],
  groundHeight: 44.225,
  groundSamplePoints: [[4.003,-1.548],[3.622,-2.519],[4.385,-0.576],[4.981,-1.931]],
  groundNapM: 1.235,
  parts: [
  {
    vertices: [
      [-1.991,2.989,-0.55],
      [3.51,0.883,-0.55],
      [1.985,-3.003,-0.55],
      [-3.509,-0.89,-0.55],
      [-3.024,0.35,-0.55],
      [2.597,-1.445,-0.55],
      [-1.991,2.989,11.29],
      [-3.024,0.35,11.05],
      [-3.509,-0.89,8.941],
      [3.51,0.883,11.593],
      [1.985,-3.003,8.731],
      [2.597,-1.445,11.38],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [0,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [10,3,2],
      [3,10,8],
      [1,9,11],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [10,11,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.984,-2.998],[3.509,0.889]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.66,0.72],[4.74,6.68,0.58],[7.58,9.52,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179844-amsterdam",
  name: "Pand 12179844 (Amsterdam)",
  description: "Pand 12179844 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02594/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

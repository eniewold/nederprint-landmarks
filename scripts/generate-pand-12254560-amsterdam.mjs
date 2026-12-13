// Pand 12254560 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254560",
  origin: [120591.99,486298.11],
  groundHeight: 44.362,
  groundSamplePoints: [[-1.37,1.869],[-2.028,1.386],[-0.712,2.351],[-1.991,2.715]],
  groundNapM: 1.372,
  parts: [
  {
    vertices: [
      [-0.745,-1.742,-0.55],
      [-1.892,-0.178,-0.55],
      [0.741,1.753,-0.55],
      [1.9,0.198,-0.55],
      [0.741,1.753,2.556],
      [-0.745,-1.742,2.531],
      [1.9,0.198,2.573],
      [-1.892,-0.178,2.514],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [3,6,5],
      [2,4,3],
      [6,3,4],
      [1,7,2],
      [4,2,7],
      [7,1,0],
      [0,5,7],
      [6,4,5],
      [7,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.744,1.745],[-1.888,-0.185]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.741,-1.749],[1.903,0.191]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254560-amsterdam",
  name: "Pand 12254560 (Amsterdam)",
  description: "Pand 12254560 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01982/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Rozenstraat 135 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174996",
  origin: [120408.54,487269.37],
  groundHeight: 43.927,
  groundSamplePoints: [[3.079,-7.777],[4.064,-7.363],[2.093,-8.191],[3.485,-8.745]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [-3.42,6.166,-0.55],
      [-0.343,6.696,-0.55],
      [4.526,-5.716,-0.55],
      [0.585,-7.373,-0.55],
      [-4.531,5.71,-0.55],
      [4.019,-4.423,-0.55],
      [-0.153,-5.485,-0.55],
      [0.585,-7.373,3.971],
      [4.526,-5.716,4.171],
      [-0.153,-5.485,4.512],
      [-0.153,-5.485,14.999],
      [4.019,-4.423,4.542],
      [4.019,-4.423,15.002],
      [-3.42,6.166,14.542],
      [-4.531,5.71,14.547],
      [-0.343,6.696,14.554],
    ],
    faces: [
      [5,2,3],
      [6,4,0],
      [6,1,5],
      [5,3,6],
      [1,6,0],
      [7,3,2],
      [2,8,7],
      [7,6,3],
      [6,7,9],
      [10,9,11],
      [11,12,10],
      [4,14,13],
      [13,0,4],
      [9,4,6],
      [9,10,14],
      [4,9,14],
      [0,13,1],
      [15,1,13],
      [5,11,8],
      [8,2,5],
      [1,15,11],
      [11,5,1],
      [12,11,15],
      [9,7,11],
      [8,11,7],
      [14,10,13],
      [15,13,10],
      [12,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.592,7.342],[-4.532,5.723]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.73,0.72],[4.58,6.98,0.65],[7.77,10.18,0.65],[11.19,13.6,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 14.52,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.585,-7.36],[4.526,-5.704]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.48,0.72]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-135-amsterdam",
  name: "Rozenstraat 135 (Amsterdam)",
  description: "Rozenstraat 135 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01259/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

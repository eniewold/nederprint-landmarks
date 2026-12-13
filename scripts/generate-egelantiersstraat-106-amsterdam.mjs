// Egelantiersstraat 106 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172974",
  origin: [120640.69,487777.0],
  groundHeight: 43.602,
  groundSamplePoints: [[-1.66,4.759],[-0.678,5.101],[-2.642,4.418],[-2.005,5.751]],
  groundNapM: 0.612,
  parts: [
  {
    vertices: [
      [-0.755,-4.159,-0.55],
      [-3.181,2.808,-0.55],
      [0.748,4.175,-0.55],
      [3.176,-2.802,-0.55],
      [-1.868,3.265,-0.55],
      [-0.701,3.671,-0.55],
      [1.293,-3.452,-0.55],
      [0.169,-3.84,-0.55],
      [0.169,-3.84,9.032],
      [1.293,-3.452,10.932],
      [-3.181,2.808,9.087],
      [-0.755,-4.159,9.131],
      [-1.868,3.265,8.945],
      [3.176,-2.802,7.565],
      [0.748,4.175,8.326],
      [-0.701,3.671,10.919],
    ],
    faces: [
      [6,5,3],
      [5,2,3],
      [7,0,1],
      [5,6,4],
      [4,7,1],
      [7,4,6],
      [8,7,6],
      [6,9,8],
      [10,1,0],
      [0,11,10],
      [8,0,7],
      [0,8,11],
      [1,10,12],
      [12,4,1],
      [2,14,13],
      [13,3,2],
      [4,12,5],
      [15,5,12],
      [5,15,14],
      [14,2,5],
      [13,6,3],
      [6,13,9],
      [11,8,10],
      [12,10,8],
      [9,15,12],
      [12,8,9],
      [14,15,13],
      [9,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.756,-4.167],[3.176,-2.81]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.17,0.72],[4.25,5.85,0.58],[6.75,8.35,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.99,
    sill: true,
    ledge: 3.69,
    top: {"center":2.08,"width":3.08,"peak":14.12,"eave":8.84,"form":"hals","depth":0.17},
  },
  {
    line: [[0.748,4.168],[-3.181,2.801]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.17,0.72],[4.25,5.86,0.58],[6.76,8.36,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-106-amsterdam",
  name: "Egelantiersstraat 106 (Amsterdam)",
  description: "Egelantiersstraat 106 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00862/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

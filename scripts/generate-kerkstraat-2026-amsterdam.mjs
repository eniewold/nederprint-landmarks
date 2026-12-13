// Kerkstraat 20–26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169245",
  origin: [120755.56,486562.47],
  groundHeight: 44.129,
  groundSamplePoints: [[5.64,5.579],[2.255,8.999],[9.024,2.159],[6.386,6.317]],
  groundNapM: 1.139,
  parts: [
  {
    vertices: [
      [-11.44,2.199,-0.55],
      [-2.088,11.454,-0.55],
      [11.45,-2.226,-0.55],
      [2.1,-11.48,-0.55],
      [-10.161,3.465,-0.55],
      [-2.95,10.602,-0.55],
      [10.579,-3.088,-0.55],
      [3.152,-10.44,-0.55],
      [-2.088,11.454,10.263],
      [-2.95,10.602,12.731],
      [11.45,-2.226,10.225],
      [-10.161,3.465,12.741],
      [-11.44,2.199,8.843],
      [2.1,-11.48,9.524],
      [3.152,-10.44,12.729],
      [10.579,-3.088,12.719],
    ],
    faces: [
      [6,4,5],
      [5,1,2],
      [0,7,3],
      [7,0,4],
      [5,2,6],
      [4,6,7],
      [5,9,8],
      [8,1,5],
      [1,8,10],
      [10,2,1],
      [0,12,4],
      [11,4,12],
      [12,0,3],
      [3,13,12],
      [13,3,7],
      [7,14,13],
      [4,11,9],
      [9,5,4],
      [15,7,6],
      [7,15,14],
      [10,6,2],
      [6,10,15],
      [12,14,11],
      [14,12,13],
      [9,11,15],
      [14,15,11],
      [8,9,10],
      [15,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.449,-2.211],[-2.089,11.469]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.63,0.642],[3.82,5.41,0.642],[6.42,8.01,0.642],[9.02,10.61,0.642]],
    depth: 0.41,
    arch: 0,
    crown: 11.25,
    sill: false,
    ledge: 3.15,
  },
  {
    line: [[-11.44,2.214],[2.1,-11.466]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.15,0.642],[4.34,6.39,0.642],[7.4,9.45,0.642]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-2026-amsterdam",
  name: "Kerkstraat 20–26 (Amsterdam)",
  description: "Kerkstraat 20–26 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00158/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Laurierstraat 81–87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167870",
  origin: [120453.44,487228.07],
  groundHeight: 43.824,
  groundSamplePoints: [[-2.646,6.438],[-7.014,4.65],[1.721,8.225],[-3.044,7.409]],
  groundNapM: 0.834,
  parts: [
  {
    vertices: [
      [-10.87,1.601,-0.55],
      [6.6,8.748,-0.55],
      [10.458,-0.559,-0.55],
      [8.162,-1.499,-0.55],
      [8.729,-2.887,-0.55],
      [-4.228,-8.188,-0.55],
      [-4.795,-6.8,-0.55],
      [-7.053,-7.725,-0.55],
      [6.6,8.748,11.161],
      [-10.87,1.601,11.162],
      [-7.053,-7.725,11.139],
      [-4.795,-6.8,11.139],
      [8.729,-2.887,11.134],
      [8.162,-1.499,11.137],
      [-4.228,-8.188,11.135],
      [10.458,-0.559,11.137],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [6,1,3],
      [4,6,3],
      [1,6,0],
      [0,9,8],
      [8,1,0],
      [10,0,7],
      [0,10,9],
      [10,7,6],
      [6,11,10],
      [3,13,12],
      [12,4,3],
      [12,5,4],
      [5,12,14],
      [14,6,5],
      [6,14,11],
      [13,3,2],
      [2,15,13],
      [1,8,15],
      [15,2,1],
      [14,12,11],
      [9,10,11],
      [15,8,13],
      [13,11,12],
      [9,11,8],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.6,8.762],[-10.87,1.614]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.6,0.687],[3.79,5.35,0.65],[6.36,7.91,0.65],[8.92,10.48,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.12,
    sill: false,
    ledge: 3.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-8187-amsterdam",
  name: "Laurierstraat 81–87 (Amsterdam)",
  description: "Laurierstraat 81–87 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01525/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

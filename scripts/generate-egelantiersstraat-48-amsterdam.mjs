// Egelantiersstraat 48 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173638",
  origin: [120737.31,487823.39],
  groundHeight: 43.453,
  groundSamplePoints: [[-2.973,-1.056],[-3.296,-0.144],[-2.65,-1.967],[-3.962,-1.407]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [2.351,-1.215,-0.55],
      [-1.052,-2.421,-0.55],
      [-2.345,1.226,-0.55],
      [1.059,2.432,-0.55],
      [-0.559,1.859,-0.55],
      [0.753,-1.781,-0.55],
      [1.059,2.432,6.604],
      [-0.559,1.859,9.616],
      [-2.345,1.226,6.357],
      [-1.052,-2.421,6.32],
      [2.351,-1.215,6.636],
      [0.753,-1.781,9.613],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [9,1,5],
      [5,11,9],
      [10,5,0],
      [5,10,11],
      [8,11,7],
      [11,8,9],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.347,1.219],[-1.054,-2.428]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.85,0.72],[4.93,6.55,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.19,
    sill: true,
    ledge: 4.37,
  },
  {
    line: [[2.35,-1.222],[1.057,2.425]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.05,0.72],[5.13,6.87,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-48-amsterdam",
  name: "Egelantiersstraat 48 (Amsterdam)",
  description: "Egelantiersstraat 48 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track32_Sphere_00084/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

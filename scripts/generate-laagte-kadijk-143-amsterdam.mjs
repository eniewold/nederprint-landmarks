// Laagte Kadijk 143 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181546",
  origin: [122829.44,486882.87],
  groundHeight: 43.778,
  groundSamplePoints: [[3.3,5.7],[4.609,4.937],[1.991,6.463],[3.829,6.607]],
  groundNapM: 0.788,
  parts: [
  {
    vertices: [
      [0.015,-6.043,-0.55],
      [-5.238,-3.014,-0.55],
      [-0.0,6.057,-0.55],
      [5.237,3.006,-0.55],
      [-5.238,-3.014,15.842],
      [0.015,-6.043,15.942],
      [5.237,3.006,15.555],
      [-0.0,6.057,15.454],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.239,3.008],[0.002,6.059]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.58,2.98,0.637],[4.26,6.18,0.637],[7.32,9.24,0.637],[10.25,12.17,0.637],[13.04,14.96,0.637]],
    depth: 0.41,
    arch: 0,
    crown: 15.45,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[-5.236,-3.013],[0.018,-6.041]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.0,0.637],[4.19,6.18,0.637],[7.19,9.17,0.637],[10.18,12.17,0.637],[13.18,15.17,0.637]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-143-amsterdam",
  name: "Laagte Kadijk 143 (Amsterdam)",
  description: "Laagte Kadijk 143 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01685/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

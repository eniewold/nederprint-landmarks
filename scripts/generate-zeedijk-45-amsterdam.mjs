// Zeedijk 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182636",
  origin: [121905.97,487598.67],
  groundHeight: 45.137,
  groundSamplePoints: [[-6.258,3.258],[-6.447,2.207],[-6.069,4.308],[-7.291,3.444]],
  groundNapM: 2.147,
  parts: [
  {
    vertices: [
      [-5.307,0.922,-0.55],
      [-4.551,5.122,-0.55],
      [5.977,-1.642,-0.55],
      [4.117,-4.739,-0.55],
      [5.3,-2.768,-0.55],
      [4.441,-4.198,-0.55],
      [0.769,-2.728,-0.55],
      [-4.88,3.3,-0.55],
      [-4.88,3.3,12.141],
      [-5.307,0.922,8.352],
      [4.441,-4.198,9.336],
      [5.3,-2.768,12.13],
      [5.977,-1.642,10.297],
      [-4.551,5.122,9.724],
      [0.769,-2.728,9.932],
      [0.769,-2.728,8.306],
      [4.117,-4.739,10.054],
      [0.932,-2.154,9.272],
    ],
    faces: [
      [5,3,6],
      [6,0,7],
      [6,1,2],
      [4,5,6],
      [1,6,7],
      [2,4,6],
      [9,7,0],
      [7,9,8],
      [4,11,10],
      [10,5,4],
      [1,13,2],
      [12,2,13],
      [15,6,3],
      [15,16,14],
      [16,15,3],
      [13,1,7],
      [7,8,13],
      [5,10,3],
      [16,3,10],
      [15,14,17],
      [15,0,6],
      [0,15,9],
      [2,12,4],
      [11,4,12],
      [16,10,14],
      [17,14,10],
      [17,8,9],
      [9,15,17],
      [17,10,11],
      [8,17,11],
      [12,13,11],
      [8,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.551,5.119],[-5.307,0.918]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.62,0.72],[4.7,6.61,0.58],[7.51,9.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.06,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-45-amsterdam",
  name: "Zeedijk 45 (Amsterdam)",
  description: "Zeedijk 45 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00100/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Blankenstraat 85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185571",
  origin: [123793.85,486937.84],
  groundHeight: 43.903,
  groundSamplePoints: [[-3.345,3.381],[-4.106,2.625],[-2.585,4.136],[-4.085,4.126]],
  groundNapM: 0.913,
  parts: [
  {
    vertices: [
      [-3.914,0.913,-0.55],
      [-0.872,3.935,-0.55],
      [3.916,-0.931,-0.55],
      [0.854,-3.935,-0.55],
      [0.108,2.939,-0.55],
      [-3.026,0.01,-0.55],
      [-0.872,3.935,8.842],
      [-3.914,0.913,8.908],
      [-3.026,0.01,9.078],
      [0.108,2.939,11.641],
      [0.108,2.939,9.03],
      [-3.026,0.01,11.675],
      [0.854,-3.935,11.714],
      [3.916,-0.931,11.679],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [1,6,4],
      [10,4,6],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [13,3,2],
      [3,13,12],
      [10,9,13],
      [2,4,10],
      [10,13,2],
      [7,8,6],
      [10,6,8],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.854,-3.936],[3.916,-0.932]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.73,0.72],[3.92,5.61,0.65],[6.62,8.31,0.65],[9.32,11.0,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.64,
    sill: false,
    ledge: 3.25,
  },
  {
    line: [[-0.873,3.934],[-3.915,0.912]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.75,0.72],[3.94,5.59,0.65],[6.6,8.25,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-85-amsterdam",
  name: "Blankenstraat 85 (Amsterdam)",
  description: "Blankenstraat 85 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00068/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Binnen Dommersstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169324",
  origin: [120838.81,488446.83],
  groundHeight: 43.881,
  groundSamplePoints: [[-5.273,4.903],[-6.124,3.978],[-4.421,5.829],[-6.045,5.614]],
  groundNapM: 0.891,
  parts: [
  {
    vertices: [
      [-5.98,2.141,-0.55],
      [-2.575,5.844,-0.55],
      [5.985,-2.13,-0.55],
      [2.575,-5.828,-0.55],
      [4.049,-0.327,-0.55],
      [0.341,-3.747,-0.55],
      [-5.211,1.425,-0.55],
      [-5.425,2.746,-0.55],
      [-5.425,2.746,11.639],
      [-5.425,2.746,8.107],
      [-5.071,1.59,10.117],
      [-5.071,1.59,11.626],
      [-5.98,2.141,7.725],
      [-5.211,1.425,11.624],
      [-5.211,1.425,10.036],
      [0.341,-3.747,8.432],
      [0.341,-3.747,11.57],
      [-2.575,5.844,11.678],
      [2.575,-5.828,8.528],
      [5.985,-2.13,8.592],
      [4.049,-0.327,8.508],
      [4.049,-0.327,11.613],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [6,0,7],
      [6,1,4],
      [5,4,3],
      [1,6,7],
      [8,9,10],
      [10,11,8],
      [12,7,0],
      [7,12,9],
      [15,6,5],
      [14,16,13],
      [6,15,14],
      [16,14,15],
      [12,0,6],
      [6,14,12],
      [9,1,7],
      [9,8,17],
      [1,9,17],
      [15,5,3],
      [3,18,15],
      [2,19,18],
      [18,3,2],
      [16,15,20],
      [20,21,16],
      [4,20,2],
      [19,2,20],
      [1,17,20],
      [20,4,1],
      [21,20,17],
      [13,10,14],
      [10,13,11],
      [15,18,20],
      [19,20,18],
      [14,10,9],
      [9,12,14],
      [17,8,11],
      [16,21,11],
      [11,13,16],
      [17,11,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.576,5.841],[-5.982,2.138]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.94,0.547],[5.02,7.4,0.547],[8.3,10.68,0.547]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.6,
    sill: true,
    ledge: 4.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-dommersstraat-19-amsterdam",
  name: "Binnen Dommersstraat 19 (Amsterdam)",
  description: "Binnen Dommersstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002941?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

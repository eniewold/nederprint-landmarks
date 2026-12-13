// Herenstraat 37–39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177533",
  origin: [121025.58,487829.15],
  groundHeight: 44.603,
  groundSamplePoints: [[3.564,6.146],[5.151,5.156],[1.976,7.136],[4.119,7.036]],
  groundNapM: 1.613,
  parts: [
  {
    vertices: [
      [6.025,3.027,-0.55],
      [0.41,-6.853,-0.55],
      [-6.049,-3.125,-0.55],
      [-0.327,6.987,-0.55],
      [2.839,4.954,-0.55],
      [1.344,-5.209,-0.55],
      [-5.272,-1.753,-0.55],
      [2.839,4.954,10.625],
      [-0.327,6.987,10.648],
      [6.025,3.027,10.603],
      [-5.272,-1.753,10.563],
      [-5.272,-1.753,2.622],
      [1.344,-5.209,2.604],
      [1.344,-5.209,10.523],
      [0.41,-6.853,2.696],
      [-6.049,-3.125,2.698],
    ],
    faces: [
      [6,1,2],
      [6,3,4],
      [4,0,5],
      [1,6,5],
      [6,4,5],
      [3,8,7],
      [7,4,3],
      [4,7,9],
      [9,0,4],
      [13,11,12],
      [11,13,10],
      [5,12,1],
      [14,1,12],
      [14,2,1],
      [2,14,15],
      [11,6,2],
      [2,15,11],
      [11,3,6],
      [11,10,8],
      [3,11,8],
      [0,9,12],
      [12,5,0],
      [13,12,9],
      [14,12,11],
      [11,15,14],
      [8,10,7],
      [13,9,7],
      [13,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.025,3.02],[-0.326,6.98]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.83,0.573],[4.91,6.97,0.573],[7.87,9.93,0.573]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.57,
    sill: true,
    ledge: 4.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenstraat-3739-amsterdam",
  name: "Herenstraat 37–39 (Amsterdam)",
  description: "Herenstraat 37–39 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01722/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

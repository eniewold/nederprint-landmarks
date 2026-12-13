// Prinsenstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176608",
  origin: [120919.25,487886.24],
  groundHeight: 44.298,
  groundSamplePoints: [[5.039,8.737],[6.099,8.095],[3.98,9.378],[5.583,9.635]],
  groundNapM: 1.308,
  parts: [
  {
    vertices: [
      [-2.028,-8.716,-0.55],
      [-6.543,-6.149,-0.55],
      [2.222,8.872,-0.55],
      [6.459,6.307,-0.55],
      [0.3,-4.693,-0.55],
      [-0.475,-6.032,-0.55],
      [-5.053,-3.596,-0.55],
      [-5.053,-3.596,12.002],
      [-5.053,-3.596,2.995],
      [-0.475,-6.032,2.96],
      [-0.475,-6.032,12.004],
      [0.3,-4.693,12.016],
      [-6.543,-6.149,3.5],
      [2.222,8.872,12.115],
      [6.459,6.307,12.114],
      [-2.028,-8.716,3.489],
    ],
    faces: [
      [6,0,1],
      [4,2,3],
      [6,4,5],
      [0,6,5],
      [4,6,2],
      [10,8,9],
      [8,10,7],
      [4,11,9],
      [9,5,4],
      [10,9,11],
      [8,6,1],
      [1,12,8],
      [8,2,6],
      [8,7,13],
      [2,8,13],
      [2,13,14],
      [14,3,2],
      [3,14,11],
      [11,4,3],
      [15,1,0],
      [1,15,12],
      [5,9,0],
      [15,0,9],
      [7,10,11],
      [14,13,11],
      [7,11,13],
      [8,12,15],
      [15,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.459,6.299],[2.221,8.865]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.539],[4.03,5.82,0.539],[6.83,8.63,0.539],[9.64,11.43,0.539]],
    depth: 0.41,
    arch: 0,
    crown: 12.07,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-19-amsterdam",
  name: "Prinsenstraat 19 (Amsterdam)",
  description: "Prinsenstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track37_Sphere_00017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

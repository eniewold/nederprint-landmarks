// Willemsstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173087",
  origin: [120793.45,488288.7],
  groundHeight: 43.316,
  groundSamplePoints: [[1.332,-5.377],[3.415,-4.889],[-0.75,-5.866],[1.572,-6.4]],
  groundNapM: 0.326,
  parts: [
  {
    vertices: [
      [-3.141,-5.03,-0.55],
      [-5.057,3.332,-0.55],
      [1.472,4.861,-0.55],
      [1.693,3.919,-0.55],
      [3.45,4.332,-0.55],
      [5.189,-3.074,-0.55],
      [-3.141,-5.03,9.78],
      [1.693,3.919,9.766],
      [1.472,4.861,9.77],
      [3.45,4.332,9.755],
      [-5.057,3.332,9.811],
      [5.189,-3.074,9.728],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,8,7],
      [7,3,2],
      [3,7,9],
      [9,4,3],
      [6,1,0],
      [1,6,10],
      [1,10,8],
      [8,2,1],
      [11,0,5],
      [0,11,6],
      [4,9,11],
      [11,5,4],
      [10,6,7],
      [7,8,10],
      [11,9,7],
      [11,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.141,-5.04],[5.189,-3.086]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.02,0.51],[4.21,6.13,0.51],[7.14,9.06,0.51]],
    depth: 0.41,
    arch: 0,
    crown: 9.7,
    sill: false,
    ledge: 3.54,
  },
  {
    line: [[1.472,4.851],[-5.058,3.32]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.03,0.516],[4.22,6.15,0.516],[7.16,9.1,0.516]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-26-amsterdam",
  name: "Willemsstraat 26 (Amsterdam)",
  description: "Willemsstraat 26 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00248/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Palmstraat 85 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172521",
  origin: [120656.2,488288.5],
  groundHeight: 43.482,
  groundSamplePoints: [[-1.55,6.731],[-3.829,6.208],[0.73,7.253],[-1.784,7.754]],
  groundNapM: 0.492,
  parts: [
  {
    vertices: [
      [5.815,-4.356,-0.55],
      [-3.299,-6.464,-0.55],
      [-5.806,4.38,-0.55],
      [3.312,6.471,-0.55],
      [4.004,3.477,-0.55],
      [4.788,0.085,-0.55],
      [-4.325,-2.029,-0.55],
      [-5.112,1.376,-0.55],
      [4.004,3.477,13.662],
      [3.312,6.471,10.13],
      [-5.806,4.38,10.118],
      [-5.112,1.376,13.664],
      [-3.299,-6.464,9.516],
      [5.815,-4.356,9.529],
      [-4.325,-2.029,9.61],
      [4.788,0.085,9.622],
    ],
    faces: [
      [6,0,1],
      [4,7,3],
      [7,2,3],
      [0,6,5],
      [5,7,4],
      [7,5,6],
      [3,9,4],
      [8,4,9],
      [10,2,7],
      [7,11,10],
      [2,10,3],
      [9,3,10],
      [12,1,0],
      [0,13,12],
      [12,6,1],
      [6,12,14],
      [5,15,13],
      [13,0,5],
      [14,7,6],
      [7,14,11],
      [4,8,15],
      [15,5,4],
      [11,8,9],
      [9,10,11],
      [14,12,13],
      [13,15,14],
      [14,8,11],
      [8,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.311,6.46],[-5.807,4.37]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.35,0.667],[4.26,6.52,0.65],[7.53,9.78,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.7,
    sill: false,
    ledge: 3.87,
  },
  {
    line: [[-3.3,-6.475],[5.815,-4.367]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.95,0.667],[4.14,5.99,0.65],[7.0,8.85,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmstraat-85-amsterdam",
  name: "Palmstraat 85 (Amsterdam)",
  description: "Palmstraat 85 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01054/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004799?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

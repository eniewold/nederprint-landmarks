// Binnen Oranjestraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176505",
  origin: [120923.19,488362.67],
  groundHeight: 43.874,
  groundSamplePoints: [[5.234,-4.913],[5.931,-4.175],[4.537,-5.65],[5.998,-5.634]],
  groundNapM: 0.884,
  parts: [
  {
    vertices: [
      [3.405,-4.872,-0.55],
      [2.942,-4.494,-0.55],
      [2.332,-4.956,-0.55],
      [-5.649,2.514,-0.55],
      [-2.876,5.479,-0.55],
      [5.648,-2.499,-0.55],
      [-3.852,0.832,-0.55],
      [-0.496,3.251,-0.55],
      [4.462,-3.752,-0.55],
      [-5.649,2.514,3.598],
      [-3.852,0.832,3.557],
      [-2.015,2.157,11.177],
      [-2.015,2.157,3.487],
      [-3.852,0.832,7.45],
      [3.405,-4.872,8.419],
      [4.462,-3.752,11.014],
      [5.648,-2.499,7.885],
      [-2.876,5.479,3.483],
      [2.332,-4.956,7.111],
      [-0.496,3.251,3.429],
      [-0.496,3.251,7.847],
      [2.942,-4.494,8.376],
    ],
    faces: [
      [1,2,6],
      [6,3,4],
      [7,5,8],
      [8,0,1],
      [7,6,4],
      [1,7,8],
      [7,1,6],
      [10,3,6],
      [3,10,9],
      [10,13,12],
      [11,12,13],
      [8,15,14],
      [14,0,8],
      [5,16,8],
      [15,8,16],
      [17,4,3],
      [3,9,17],
      [10,6,2],
      [10,18,13],
      [18,10,2],
      [19,20,16],
      [5,7,19],
      [19,16,5],
      [18,2,1],
      [1,21,18],
      [4,17,19],
      [19,7,4],
      [12,11,20],
      [20,19,12],
      [21,1,0],
      [0,14,21],
      [9,10,12],
      [19,17,12],
      [9,12,17],
      [18,11,13],
      [11,18,21],
      [21,14,15],
      [11,21,15],
      [16,20,15],
      [11,15,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.859,-5.461],[5.647,-2.51]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.66,0.72],[5.74,8.08,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 8.72,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-22-amsterdam",
  name: "Binnen Oranjestraat 22 (Amsterdam)",
  description: "Binnen Oranjestraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02367/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

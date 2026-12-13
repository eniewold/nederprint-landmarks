// Binnen Brouwersstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180009",
  origin: [121215.07,488171.53],
  groundHeight: 45.318,
  groundSamplePoints: [[-4.237,1.869],[-3.642,2.926],[-4.832,0.813],[-5.152,2.384]],
  groundNapM: 2.328,
  parts: [
  {
    vertices: [
      [-1.87,3.314,-0.55],
      [4.054,1.034,-0.55],
      [2.128,-3.364,-0.55],
      [-4.249,-0.912,-0.55],
      [-3.557,0.316,-0.55],
      [-2.109,2.888,-0.55],
      [3.134,-1.068,-0.55],
      [2.128,-3.364,8.01],
      [3.134,-1.068,11.698],
      [-3.557,0.316,9.707],
      [-4.249,-0.912,7.645],
      [4.054,1.034,8.337],
      [-1.87,3.314,8.89],
      [-2.109,2.888,9.602],
      [-1.375,0.918,11.783],
    ],
    faces: [
      [5,0,1],
      [4,6,2],
      [2,3,4],
      [6,5,1],
      [5,6,4],
      [6,8,7],
      [7,2,6],
      [10,4,3],
      [4,10,9],
      [0,12,11],
      [11,1,0],
      [10,3,2],
      [2,7,10],
      [1,11,6],
      [8,6,11],
      [12,0,5],
      [5,13,12],
      [13,5,4],
      [4,9,13],
      [7,9,10],
      [14,7,8],
      [7,14,9],
      [11,12,8],
      [14,8,12],
      [13,14,12],
      [14,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.871,3.32],[-4.25,-0.906]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.18,0.526],[4.26,5.87,0.526],[6.77,8.38,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.02,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-brouwersstraat-1-amsterdam",
  name: "Binnen Brouwersstraat 1 (Amsterdam)",
  description: "Binnen Brouwersstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02545/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002940?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Foeliedwarsstraat 54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170743",
  origin: [122552.03,487076.78],
  groundHeight: 44.722,
  groundSamplePoints: [[4.602,5.036],[3.552,6.016],[5.653,4.055],[5.319,5.803]],
  groundNapM: 1.732,
  parts: [
  {
    vertices: [
      [1.58,5.995,-0.55],
      [5.83,2.126,-0.55],
      [-1.584,-6.016,-0.55],
      [-5.834,-2.146,-0.55],
      [0.828,5.169,-0.55],
      [3.372,4.364,-0.55],
      [3.372,4.364,9.862],
      [1.58,5.995,9.812],
      [5.83,2.126,12.312],
      [3.372,4.364,12.304],
      [0.947,5.062,12.286],
      [-1.584,-6.016,12.186],
      [-5.834,-2.146,12.172],
      [0.828,5.169,12.285],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [2,3,4],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [6,10,9],
      [1,8,11],
      [11,2,1],
      [12,3,2],
      [2,11,12],
      [7,0,4],
      [4,13,7],
      [12,4,3],
      [4,12,13],
      [6,7,10],
      [13,10,7],
      [8,9,11],
      [12,11,10],
      [10,13,12],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.783,2.088],[1.58,6.009]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.56,0.614],[3.75,5.27,0.614],[6.28,7.8,0.614],[8.81,10.33,0.614]],
    depth: 0.41,
    arch: 0,
    crown: 10.97,
    sill: false,
    ledge: 3.08,
  },
  {
    line: [[-5.834,-2.133],[-1.584,-6.003]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.85,0.614],[4.04,5.86,0.614],[6.87,8.68,0.614],[9.69,11.5,0.614]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "foeliedwarsstraat-54-amsterdam",
  name: "Foeliedwarsstraat 54 (Amsterdam)",
  description: "Foeliedwarsstraat 54 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01618/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002889?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

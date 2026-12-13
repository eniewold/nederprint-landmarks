// Rozenstraat 177 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168969",
  origin: [120341.94,487244.95],
  groundHeight: 43.476,
  groundSamplePoints: [[2.089,-5.347],[3.38,-4.805],[0.798,-5.889],[2.496,-6.315]],
  groundNapM: 0.486,
  parts: [
  {
    vertices: [
      [1.021,5.177,-0.55],
      [4.15,-3.032,-0.55],
      [-1.013,-5.2,-0.55],
      [-4.136,2.997,-0.55],
      [1.408,4.163,-0.55],
      [1.67,-4.073,-0.55],
      [-1.544,4.091,-0.55],
      [0.145,4.807,-0.55],
      [1.67,-4.073,12.814],
      [4.15,-3.032,8.439],
      [-1.013,-5.2,8.003],
      [-4.136,2.997,8.26],
      [0.145,4.807,9.927],
      [-1.544,4.091,12.911],
      [1.021,5.177,9.915],
      [1.408,4.163,8.386],
      [1.408,4.163,9.815],
      [0.482,4.062,9.851],
    ],
    faces: [
      [5,4,1],
      [5,2,3],
      [4,7,0],
      [6,5,3],
      [4,6,7],
      [4,5,6],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [10,3,2],
      [3,10,11],
      [6,13,12],
      [12,7,6],
      [7,12,14],
      [14,0,7],
      [3,11,6],
      [13,6,11],
      [4,15,1],
      [9,1,15],
      [0,14,15],
      [15,4,0],
      [16,15,14],
      [15,16,17],
      [8,11,10],
      [11,8,13],
      [8,9,13],
      [12,13,17],
      [15,17,9],
      [17,13,9],
      [14,12,17],
      [17,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.02,5.19],[-4.137,3.009]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.81,0.602],[4.89,6.74,0.58],[7.64,9.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.85,
    sill: true,
    ledge: 4.05,
    top: {"center":2.8,"width":4.52,"peak":14.04,"eave":9.7,"form":"hals","depth":0.17},
  },
  {
    line: [[-1.015,-5.186],[4.148,-3.018]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.28,0.602],[4.36,6.04,0.58],[6.94,8.62,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-177-amsterdam",
  name: "Rozenstraat 177 (Amsterdam)",
  description: "Rozenstraat 177 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01273/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

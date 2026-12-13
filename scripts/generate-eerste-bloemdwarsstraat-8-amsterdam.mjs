// Eerste Bloemdwarsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168707",
  origin: [120551.09,487508.56],
  groundHeight: 43.514,
  groundSamplePoints: [[4.086,1.53],[4.581,0.295],[3.59,2.764],[5.06,1.92]],
  groundNapM: 0.524,
  parts: [
  {
    vertices: [
      [3.826,-1.452,-0.55],
      [-1.885,-3.555,-0.55],
      [-3.76,1.541,-0.55],
      [1.845,3.486,-0.55],
      [2.859,-1.809,-0.55],
      [0.946,3.175,-0.55],
      [2.51,1.829,-0.55],
      [3.055,0.47,-0.55],
      [3.055,0.47,8.44],
      [3.055,0.47,10.971],
      [2.136,0.076,11.036],
      [-3.76,1.541,11.336],
      [-1.885,-3.555,11.372],
      [1.845,3.486,8.548],
      [0.946,3.175,11.017],
      [2.51,1.829,8.489],
      [2.51,1.829,10.964],
      [3.826,-1.452,8.372],
      [1.669,1.291,11.028],
      [2.859,-1.809,11.048],
    ],
    faces: [
      [7,4,1],
      [6,2,5],
      [5,3,6],
      [4,7,0],
      [2,6,1],
      [6,7,1],
      [8,9,10],
      [11,2,1],
      [1,12,11],
      [5,14,13],
      [13,3,5],
      [3,13,15],
      [15,6,3],
      [15,16,9],
      [7,6,8],
      [15,9,8],
      [15,8,6],
      [7,8,17],
      [17,0,7],
      [2,11,14],
      [14,5,2],
      [15,18,16],
      [19,1,4],
      [1,19,12],
      [17,4,0],
      [4,17,19],
      [13,14,15],
      [18,15,14],
      [11,12,18],
      [18,14,11],
      [9,16,18],
      [19,10,12],
      [9,18,10],
      [10,18,12],
      [17,8,10],
      [10,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.823,-1.443],[1.842,3.497]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.49,0.577],[4.57,6.38,0.577],[7.28,9.1,0.577]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.74,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-8-amsterdam",
  name: "Eerste Bloemdwarsstraat 8 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00861/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

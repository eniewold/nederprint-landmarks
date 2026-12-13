// Warmoesstraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178547",
  origin: [121708.51,487605.68],
  groundHeight: 45.088,
  groundSamplePoints: [[-7.099,4.928],[-6.502,5.579],[-7.695,4.276],[-7.873,5.637]],
  groundNapM: 2.098,
  parts: [
  {
    vertices: [
      [-5.753,4.254,-0.55],
      [-5.827,4.321,-0.55],
      [-4.91,5.322,-0.55],
      [7.442,-3.457,-0.55],
      [6.397,-5.568,-0.55],
      [-7.26,2.683,-0.55],
      [-7.176,2.846,-0.55],
      [-7.104,2.778,-0.55],
      [7.352,-3.639,-0.55],
      [-5.973,4.013,-0.55],
      [-4.91,5.322,9.93],
      [-5.827,4.321,12.083],
      [-7.104,2.778,9.617],
      [-7.176,2.846,9.659],
      [-7.26,2.683,9.32],
      [6.397,-5.568,8.721],
      [7.442,-3.457,12.36],
      [-5.973,4.013,12.637],
      [-5.753,4.254,12.118],
      [7.352,-3.639,12.69],
    ],
    faces: [
      [0,2,3],
      [7,4,5],
      [5,6,7],
      [2,0,1],
      [9,4,7],
      [8,0,3],
      [4,9,8],
      [0,8,9],
      [10,2,1],
      [1,11,10],
      [6,13,12],
      [12,7,6],
      [15,5,4],
      [5,15,14],
      [14,6,5],
      [6,14,13],
      [2,10,3],
      [16,3,10],
      [12,9,7],
      [9,12,17],
      [18,0,9],
      [9,17,18],
      [11,1,0],
      [0,18,11],
      [3,16,8],
      [19,8,16],
      [8,19,15],
      [15,4,8],
      [18,17,19],
      [10,11,18],
      [19,16,10],
      [10,18,19],
      [15,19,17],
      [12,13,14],
      [15,17,12],
      [12,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.91,5.319],[-7.296,2.713]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,7.06,0.58],[7.96,10.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.69,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-53-amsterdam",
  name: "Warmoesstraat 53 (Amsterdam)",
  description: "Warmoesstraat 53 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01812/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

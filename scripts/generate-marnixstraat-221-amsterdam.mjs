// Marnixstraat 221 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168229",
  origin: [120352.51,487808.18],
  groundHeight: 44.324,
  groundSamplePoints: [[-4.025,1.628],[-5.271,-1.524],[-2.779,4.78],[-5.001,2.014]],
  groundNapM: 1.334,
  parts: [
  {
    vertices: [
      [0.269,-7.45,-0.55],
      [-5.259,-5.183,-0.55],
      [-0.274,7.425,-0.55],
      [5.269,5.14,-0.55],
      [-3.492,-0.716,-0.55],
      [-2.913,0.75,-0.55],
      [-2.249,2.429,-0.55],
      [5.269,5.14,17.019],
      [-0.274,7.425,12.576],
      [-2.249,2.429,12.586],
      [0.269,-7.45,17.029],
      [-5.259,-5.183,12.601],
      [-1.093,0.136,15.063],
      [-1.093,0.136,14.011],
      [-1.256,1.234,13.598],
      [-2.913,0.75,15.485],
      [-3.492,-0.716,12.592],
      [-1.02,-0.355,14.196],
    ],
    faces: [
      [5,3,0],
      [0,1,4],
      [3,5,6],
      [3,6,2],
      [5,0,4],
      [2,8,3],
      [7,3,8],
      [8,2,6],
      [6,9,8],
      [3,7,0],
      [10,0,7],
      [11,1,0],
      [0,10,11],
      [13,14,12],
      [9,6,5],
      [5,15,9],
      [16,4,1],
      [1,11,16],
      [16,5,4],
      [5,16,15],
      [12,17,13],
      [12,14,15],
      [9,15,14],
      [17,12,15],
      [15,16,17],
      [8,9,14],
      [10,7,17],
      [16,11,17],
      [14,13,7],
      [8,14,7],
      [10,17,11],
      [13,17,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.277,7.436],[-5.262,-5.173]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.68,3.66,0.555],[4.31,6.27,0.555],[7.17,9.14,0.555],[10.04,12.01,0.555]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.93,
    sill: false,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-221-amsterdam",
  name: "Marnixstraat 221 (Amsterdam)",
  description: "Marnixstraat 221 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

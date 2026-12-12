// Scheepsbouwweg 121 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249141",
  origin: [121789.05,491037.35],
  groundHeight: 44.264,
  groundSamplePoints: [[7.536,-2.089],[7.243,-3.148],[7.829,-1.029],[6.524,-1.809]],
  groundNapM: 1.274,
  parts: [
  {
    vertices: [
      [4.637,-3.552,-0.55],
      [-5.81,-0.658,-0.55],
      [-4.635,3.578,-0.55],
      [5.81,0.686,-0.55],
      [-4.23,-1.095,-0.55],
      [-5.779,-0.547,-0.55],
      [-2.4,2.959,-0.55],
      [-2.4,2.959,3.584],
      [-4.635,3.578,3.597],
      [5.81,0.686,6.827],
      [-2.4,2.959,6.692],
      [-5.779,-0.547,4.652],
      [-5.779,-0.547,3.61],
      [-5.81,-0.658,3.888],
      [4.637,-3.552,6.856],
      [-4.23,-1.095,6.711],
      [-4.23,-1.095,7.331],
      [-4.206,-1.042,9.873],
      [-4.206,-1.042,6.711],
      [-4.206,-1.042,3.601],
    ],
    faces: [
      [4,1,5],
      [4,2,6],
      [6,3,0],
      [2,4,5],
      [4,6,0],
      [2,8,7],
      [7,6,2],
      [7,10,9],
      [3,6,7],
      [7,9,3],
      [12,5,1],
      [12,13,11],
      [13,12,1],
      [8,2,5],
      [5,12,8],
      [3,9,0],
      [14,0,9],
      [15,1,4],
      [15,16,13],
      [1,15,13],
      [15,4,0],
      [0,14,15],
      [12,11,18],
      [18,19,12],
      [17,18,11],
      [10,7,19],
      [19,18,10],
      [18,17,16],
      [16,15,18],
      [11,13,16],
      [16,17,11],
      [8,12,19],
      [19,7,8],
      [9,10,14],
      [15,14,18],
      [18,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.637,-3.568],[5.809,0.67]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.79,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-121-amsterdam",
  name: "Scheepsbouwweg 121",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00413/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

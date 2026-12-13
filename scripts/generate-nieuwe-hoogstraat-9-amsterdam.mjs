// Nieuwe Hoogstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182329",
  origin: [121785.49,487115.09],
  groundHeight: 44.328,
  groundSamplePoints: [[-3.29,-7.852],[-1.766,-8.505],[-4.814,-7.2],[-3.703,-8.817]],
  groundNapM: 1.338,
  parts: [
  {
    vertices: [
      [-0.49,7.874,-0.55],
      [5.913,5.11,-0.55],
      [0.29,-7.916,-0.55],
      [-5.651,-5.35,-0.55],
      [-5.806,-5.306,-0.55],
      [-5.806,-5.306,14.83],
      [-5.651,-5.35,14.83],
      [-1.637,5.028,-0.55],
      [5.542,5.27,-0.55],
      [5.542,5.27,3.937],
      [-0.49,7.874,4.004],
      [5.913,5.11,14.817],
      [5.542,5.27,14.817],
      [-1.637,5.028,14.809],
      [-1.637,5.028,4.021],
      [0.29,-7.916,14.843],
    ],
    faces: [
      [3,4,7],
      [7,0,8],
      [8,1,2],
      [2,3,7],
      [7,8,2],
      [0,10,9],
      [9,8,0],
      [9,12,11],
      [1,8,9],
      [9,11,1],
      [14,7,4],
      [14,5,13],
      [5,14,4],
      [10,0,7],
      [7,14,10],
      [1,11,2],
      [15,2,11],
      [6,3,2],
      [2,15,6],
      [3,5,4],
      [5,3,6],
      [14,13,12],
      [12,9,14],
      [9,10,14],
      [15,11,12],
      [13,5,6],
      [15,12,13],
      [13,6,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.806,-5.306],[0.289,-7.916]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.673],[3.98,5.77,0.65],[6.78,8.56,0.65],[9.57,11.36,0.65],[12.37,14.15,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.79,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-hoogstraat-9-amsterdam",
  name: "Nieuwe Hoogstraat 9 (Amsterdam)",
  description: "Nieuwe Hoogstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03154/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003908?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

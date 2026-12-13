// Marnixstraat 223 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168166",
  origin: [120347.45,487795.4],
  groundHeight: 44.312,
  groundSamplePoints: [[-4.019,1.623],[-5.3,-1.617],[-2.738,4.863],[-4.996,2.009]],
  groundNapM: 1.322,
  parts: [
  {
    vertices: [
      [0.187,-7.623,-0.55],
      [-5.322,-5.364,-0.55],
      [-0.199,7.597,-0.55],
      [5.329,5.33,-0.55],
      [-3.598,-1.002,-0.55],
      [-2.878,0.818,-0.55],
      [-2.203,2.526,-0.55],
      [5.329,5.33,17.061],
      [-0.199,7.597,12.61],
      [-2.203,2.526,12.631],
      [0.187,-7.623,17.101],
      [-5.322,-5.364,12.664],
      [-3.598,-1.002,12.646],
      [-2.878,0.818,15.633],
      [0.148,-0.65,15.138],
    ],
    faces: [
      [5,3,0],
      [0,1,4],
      [3,6,2],
      [0,4,5],
      [3,5,6],
      [2,8,3],
      [7,3,8],
      [8,2,6],
      [6,9,8],
      [3,7,0],
      [10,0,7],
      [11,1,0],
      [0,10,11],
      [12,4,1],
      [1,11,12],
      [12,5,4],
      [5,12,13],
      [9,6,5],
      [5,13,9],
      [14,13,12],
      [7,8,9],
      [12,11,10],
      [7,9,14],
      [14,12,10],
      [10,7,14],
      [9,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.202,7.607],[-5.326,-5.354]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.81,3.8,0.568],[4.32,6.3,0.568],[7.2,9.17,0.568],[10.07,12.05,0.568]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.97,
    sill: false,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-223-amsterdam",
  name: "Marnixstraat 223 (Amsterdam)",
  description: "Marnixstraat 223 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02182/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

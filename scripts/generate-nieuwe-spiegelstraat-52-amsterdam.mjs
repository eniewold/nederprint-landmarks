// Nieuwe Spiegelstraat 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177098",
  origin: [121039.93,486298.71],
  groundHeight: 44.368,
  groundSamplePoints: [[-2.717,-2.149],[-4.043,-0.766],[-1.391,-3.532],[-3.475,-2.876]],
  groundNapM: 1.378,
  parts: [
  {
    vertices: [
      [2.7,-3.846,-0.55],
      [2.7,-3.898,-0.55],
      [0.91,-3.986,-0.55],
      [0.899,-3.916,-0.55],
      [-4.395,1.546,-0.55],
      [-1.401,4.448,-0.55],
      [4.126,-1.28,-0.55],
      [0.899,-3.916,13.505],
      [0.91,-3.986,13.506],
      [-4.395,1.546,13.395],
      [-1.401,4.448,13.427],
      [4.126,-1.28,13.542],
      [2.7,-3.898,13.533],
      [2.7,-3.846,13.533],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,6,0],
      [0,2,3],
      [6,3,5],
      [7,3,2],
      [2,8,7],
      [9,4,3],
      [3,7,9],
      [4,9,5],
      [10,5,9],
      [5,10,6],
      [11,6,10],
      [0,13,12],
      [12,1,0],
      [8,2,1],
      [1,12,8],
      [6,11,13],
      [13,0,6],
      [8,12,13],
      [10,9,7],
      [13,11,7],
      [7,8,13],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.7,-3.891],[4.127,-1.274]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.53,0.65],[7.54,9.69,0.65],[10.7,12.85,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.49,
    sill: false,
    ledge: 3.71,
  },
  {
    line: [[-4.395,1.552],[0.91,-3.981]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.16,0.584],[4.35,6.48,0.584],[7.49,9.61,0.584],[10.62,12.74,0.584]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-52-amsterdam",
  name: "Nieuwe Spiegelstraat 52 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 52 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00363/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

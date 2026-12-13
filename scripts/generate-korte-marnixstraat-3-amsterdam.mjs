// Korte Marnixstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176967",
  origin: [120680.89,488603.9],
  groundHeight: 44.594,
  groundSamplePoints: [[-5.423,4.334],[-6.038,2.864],[-4.807,5.804],[-6.391,4.739]],
  groundNapM: 1.604,
  parts: [
  {
    vertices: [
      [1.967,-6.062,-0.55],
      [-5.408,0.876,-0.55],
      [-2.944,6.755,-0.55],
      [1.8,1.953,-0.55],
      [2.047,2.205,-0.55],
      [6.124,-1.651,-0.55],
      [3.326,-4.621,-0.55],
      [-4.893,2.103,-0.55],
      [1.8,1.953,16.197],
      [-2.944,6.755,16.231],
      [2.047,2.205,16.165],
      [-4.893,2.103,16.217],
      [-4.893,2.103,16.65],
      [-5.408,0.876,16.257],
      [1.967,-6.062,16.257],
      [6.124,-1.651,16.12],
      [3.326,-4.621,16.193],
      [3.326,-4.621,16.495],
    ],
    faces: [
      [3,0,1],
      [3,1,7],
      [7,2,3],
      [3,4,5],
      [0,3,6],
      [6,3,5],
      [2,9,8],
      [8,3,2],
      [10,4,3],
      [3,8,10],
      [11,2,7],
      [11,12,9],
      [2,11,9],
      [13,1,0],
      [0,14,13],
      [4,10,15],
      [15,5,4],
      [11,7,1],
      [1,13,11],
      [6,16,0],
      [14,0,16],
      [5,15,6],
      [16,6,15],
      [17,16,15],
      [17,11,16],
      [11,17,12],
      [13,14,16],
      [16,11,13],
      [8,9,12],
      [15,10,8],
      [12,17,8],
      [15,8,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.946,6.752],[-5.409,0.872]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.54,0.658],[4.62,6.68,0.58],[7.58,9.64,0.58],[10.54,12.6,0.58],[13.5,15.56,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.2,
    sill: true,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-3-amsterdam",
  name: "Korte Marnixstraat 3 (Amsterdam)",
  description: "Korte Marnixstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004082?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Herengracht 221 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167628",
  origin: [120978.05,487348.25],
  groundHeight: 43.751,
  groundSamplePoints: [[-11.253,1.79],[-11.357,0.497],[-11.15,3.083],[-12.3,1.873]],
  groundNapM: 0.761,
  parts: [
  {
    vertices: [
      [-9.7,4.283,-0.55],
      [10.334,0.858,-0.55],
      [9.464,-4.238,-0.55],
      [-10.113,-0.89,-0.55],
      [-9.696,4.187,-0.55],
      [9.918,-1.574,-0.55],
      [-9.903,1.679,-0.55],
      [-10.113,-0.89,11.326],
      [9.464,-4.238,11.15],
      [-9.903,1.679,15.0],
      [-9.7,4.283,11.285],
      [-9.696,4.187,11.42],
      [9.918,-1.574,15.016],
      [10.334,0.858,11.496],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [1,6,4],
      [1,4,0],
      [6,5,3],
      [8,3,2],
      [3,8,7],
      [7,6,3],
      [6,7,9],
      [10,0,4],
      [4,11,10],
      [11,4,6],
      [6,9,11],
      [1,13,5],
      [12,5,13],
      [0,10,1],
      [13,1,10],
      [5,12,8],
      [8,2,5],
      [9,12,11],
      [13,10,11],
      [13,11,12],
      [8,12,9],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.701,4.269],[-10.114,-0.904]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.52,0.72],[4.6,6.37,0.58],[7.27,9.04,0.58],[9.94,11.71,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.07,
    sill: true,
    ledge: 3.76,
    top: {"center":2.59,"width":4.11,"peak":18.71,"eave":11.92,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-221-amsterdam",
  name: "Herengracht 221",
  description: "De gevel aan de waterzijde is circa 5,19 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01137/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

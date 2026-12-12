// Korte Prinsengracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167545",
  origin: [121151.76,488331.1],
  groundHeight: 44.727,
  groundSamplePoints: [[-4.936,4.167],[-4.332,5.23],[-5.539,3.103],[-5.849,4.685]],
  groundNapM: 1.737,
  parts: [
  {
    vertices: [
      [-4.276,0.717,-0.55],
      [-4.058,1.639,-0.55],
      [-4.092,2.909,-0.55],
      [-2.554,5.621,-0.55],
      [5.229,-1.712,-0.55],
      [2.239,-5.418,-0.55],
      [3.792,-3.493,-0.55],
      [-3.724,3.558,-0.55],
      [5.229,-1.712,11.6],
      [-2.554,5.621,11.515],
      [-3.724,3.558,15.483],
      [-4.092,2.909,14.196],
      [3.792,-3.493,15.528],
      [2.239,-5.418,11.15],
      [-4.276,0.717,11.142],
      [-4.058,1.639,12.597],
    ],
    faces: [
      [1,4,6],
      [6,5,0],
      [1,2,7],
      [4,7,3],
      [6,0,1],
      [4,1,7],
      [3,9,4],
      [8,4,9],
      [9,3,7],
      [7,10,9],
      [11,7,2],
      [7,11,10],
      [4,8,6],
      [12,6,8],
      [6,12,13],
      [13,5,6],
      [14,0,5],
      [5,13,14],
      [15,2,1],
      [2,15,11],
      [14,1,0],
      [1,14,15],
      [13,10,11],
      [15,14,13],
      [10,13,12],
      [11,15,13],
      [8,9,12],
      [10,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.555,5.627],[-4.968,1.374]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.47,0.58],[7.37,9.3,0.58],[10.2,12.13,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 12.77,
    sill: false,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-7-amsterdam",
  name: "Korte Prinsengracht 7",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00348/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

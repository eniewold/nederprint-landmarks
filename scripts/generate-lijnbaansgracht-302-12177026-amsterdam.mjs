// Lijnbaansgracht 302 · pand 177026 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177026",
  origin: [121031.87,486024.12],
  groundHeight: 44.18,
  groundSamplePoints: [[-2.121,-3.408],[-4.358,-1.677],[0.116,-5.138],[-2.764,-4.238]],
  groundNapM: 1.19,
  parts: [
  {
    vertices: [
      [3.228,-5.61,-0.55],
      [3.159,-5.79,-0.55],
      [-5.77,1.117,-0.55],
      [-2.731,4.917,-0.55],
      [4.811,0.656,-0.55],
      [4.253,-1.55,-0.55],
      [3.822,-3.257,-0.55],
      [-4.256,3.009,-0.55],
      [-4.256,3.009,11.053],
      [-5.77,1.117,6.543],
      [-2.731,4.917,6.856],
      [-4.256,3.009,11.197],
      [4.253,-1.55,11.126],
      [4.811,0.656,7.145],
      [-4.084,2.876,11.261],
      [-4.084,2.876,11.054],
      [-4.007,2.963,11.057],
      [3.159,-5.79,6.602],
      [3.228,-5.61,6.947],
      [3.822,-3.257,11.082],
    ],
    faces: [
      [2,0,1],
      [6,7,5],
      [7,3,4],
      [0,2,6],
      [5,7,4],
      [7,6,2],
      [9,7,2],
      [7,9,8],
      [10,3,7],
      [8,11,10],
      [10,7,8],
      [4,13,5],
      [12,5,13],
      [15,16,14],
      [3,10,4],
      [13,4,10],
      [9,2,1],
      [1,17,9],
      [0,18,17],
      [17,1,0],
      [5,12,19],
      [19,6,5],
      [11,8,15],
      [15,14,11],
      [6,19,18],
      [18,0,6],
      [16,15,12],
      [19,12,15],
      [12,13,10],
      [11,14,16],
      [16,12,10],
      [10,11,16],
      [18,19,15],
      [15,8,9],
      [15,17,18],
      [17,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.769,1.121],[3.179,-5.801]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.05,0.72],[5.13,6.87,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 7.51,
    sill: true,
    ledge: 4.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-302-12177026-amsterdam",
  name: "Lijnbaansgracht 302 · pand 177026",
  description: "De gevel aan de waterzijde is circa 11,31 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00574/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

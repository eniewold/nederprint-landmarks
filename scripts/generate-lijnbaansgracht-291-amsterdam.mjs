// Lijnbaansgracht 291 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177112",
  origin: [120983.67,486066.84],
  groundHeight: 43.651,
  groundSamplePoints: [[-4.639,-5.831],[-5.61,-5.072],[-3.668,-6.59],[-5.285,-6.658]],
  groundNapM: 0.661,
  parts: [
  {
    vertices: [
      [1.891,6.306,-0.55],
      [5.741,3.23,-0.55],
      [-1.867,-6.291,-0.55],
      [-1.931,-6.265,-0.55],
      [-5.75,-3.254,-0.55],
      [3.762,4.811,-0.55],
      [-3.77,-4.816,-0.55],
      [3.762,4.811,11.742],
      [1.891,6.306,9.725],
      [5.741,3.23,9.464],
      [-5.75,-3.254,9.713],
      [-3.77,-4.816,11.836],
      [-1.867,-6.291,9.672],
      [-1.931,-6.265,9.731],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [2,3,6],
      [6,4,5],
      [5,2,6],
      [0,8,5],
      [7,5,8],
      [5,7,9],
      [9,1,5],
      [10,4,6],
      [6,11,10],
      [1,9,2],
      [12,2,9],
      [10,0,4],
      [0,10,8],
      [12,3,2],
      [3,12,13],
      [13,6,3],
      [6,13,11],
      [11,7,10],
      [8,10,7],
      [9,7,12],
      [13,12,11],
      [7,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.749,-3.25],[-1.866,-6.285]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.92,0.72],[4.71,6.63,0.58],[7.82,9.75,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.11,
    sill: true,
    ledge: 4.16,
    top: {"center":2.46,"width":3.85,"peak":14.56,"eave":9.96,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-291-amsterdam",
  name: "Lijnbaansgracht 291",
  description: "De gevel aan de waterzijde is circa 4,93 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00561/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

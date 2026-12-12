// Prinsengracht 148 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174416",
  origin: [120693.9,487636.62],
  groundHeight: 43.791,
  groundSamplePoints: [[5.839,-4.013],[6.541,-2.725],[5.136,-5.302],[4.917,-3.51]],
  groundNapM: 0.801,
  parts: [
  {
    vertices: [
      [-3.631,4.822,-0.55],
      [5.138,-0.278,-0.55],
      [2.328,-5.433,-0.55],
      [-2.69,-0.354,-0.55],
      [-5.43,1.731,-0.55],
      [3.905,-2.54,-0.55],
      [-4.205,3.835,-0.55],
      [-2.69,-0.354,12.981],
      [2.328,-5.433,11.687],
      [3.905,-2.54,17.526],
      [-4.205,3.835,17.068],
      [-5.43,1.731,12.732],
      [5.138,-0.278,13.344],
      [-3.631,4.822,15.209],
    ],
    faces: [
      [3,5,2],
      [3,4,6],
      [3,0,1],
      [5,3,1],
      [0,3,6],
      [8,3,2],
      [3,8,7],
      [5,9,8],
      [8,2,5],
      [11,6,4],
      [6,11,10],
      [0,13,12],
      [12,1,0],
      [11,4,3],
      [3,7,11],
      [13,0,6],
      [6,10,13],
      [1,12,5],
      [9,5,12],
      [7,10,11],
      [7,8,9],
      [10,7,9],
      [12,13,9],
      [10,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.326,-5.441],[5.137,-0.287]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.97,0.72],[5.05,7.16,0.58],[8.06,10.16,0.58],[11.06,13.17,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.53,
    sill: true,
    ledge: 4.21,
    top: {"center":2.94,"width":4.79,"peak":17.32,"eave":13.38,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-148-amsterdam",
  name: "Prinsengracht 148",
  description: "De gevel aan de waterzijde is circa 5,87 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03112/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

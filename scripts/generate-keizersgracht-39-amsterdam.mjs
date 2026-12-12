// Keizersgracht 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175950",
  origin: [121108.47,487978.7],
  groundHeight: 43.823,
  groundSamplePoints: [[-7.539,4.324],[-6.968,5.332],[-8.11,3.317],[-6.625,3.807]],
  groundNapM: 0.833,
  parts: [
  {
    vertices: [
      [4.385,-5.119,-0.55],
      [-6.413,1.019,-0.55],
      [-6.246,1.348,-0.55],
      [-6.409,1.44,-0.55],
      [-4.307,5.152,-0.55],
      [6.624,-1.24,-0.55],
      [4.59,-4.764,-0.55],
      [5.654,-2.92,-0.55],
      [-5.34,3.33,-0.55],
      [-6.246,1.348,16.363],
      [-6.246,1.348,11.046],
      [-6.413,1.019,16.454],
      [4.59,-4.764,11.008],
      [5.654,-2.92,14.046],
      [4.59,-4.764,16.0],
      [6.624,-1.24,10.857],
      [-4.307,5.152,10.703],
      [4.385,-5.119,16.103],
      [-5.34,3.33,14.145],
      [-6.409,1.44,11.047],
    ],
    faces: [
      [1,6,0],
      [6,1,2],
      [2,3,8],
      [8,4,5],
      [6,2,7],
      [7,8,5],
      [8,7,2],
      [10,2,1],
      [10,11,9],
      [11,10,1],
      [7,13,12],
      [12,6,7],
      [10,9,14],
      [14,12,10],
      [4,16,5],
      [15,5,16],
      [5,15,7],
      [13,7,15],
      [12,14,17],
      [0,6,12],
      [12,17,0],
      [16,4,8],
      [8,18,16],
      [17,1,0],
      [1,17,11],
      [10,3,2],
      [3,10,19],
      [19,8,3],
      [8,19,18],
      [14,9,11],
      [11,17,14],
      [15,16,13],
      [18,13,16],
      [18,19,10],
      [18,12,13],
      [12,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.309,5.157],[-6.592,1.126]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.39,4.05,0.72],[4.99,7.34,0.58],[8.24,10.59,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.51,
    sill: true,
    ledge: 4.71,
    top: {"center":2.32,"width":3.55,"peak":13.9,"eave":11.36,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-39-amsterdam",
  name: "Keizersgracht 39",
  description: "De gevel aan de waterzijde is circa 4,63 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01753/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Prinsengracht 337 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173670",
  origin: [120686.41,487300.76],
  groundHeight: 44.006,
  groundSamplePoints: [[-6.452,0.395],[-6.39,1.362],[-6.515,-0.571],[-7.5,0.463]],
  groundNapM: 1.016,
  parts: [
  {
    vertices: [
      [-5.229,-1.611,-0.55],
      [-5.208,-1.495,-0.55],
      [-4.979,2.255,-0.55],
      [5.219,1.642,-0.55],
      [4.988,-2.224,-0.55],
      [-5.103,0.233,-0.55],
      [5.104,-0.291,-0.55],
      [-5.208,-1.495,10.11],
      [-5.229,-1.611,9.927],
      [4.988,-2.224,9.808],
      [-4.979,2.255,9.618],
      [-5.103,0.233,12.842],
      [5.219,1.642,9.786],
      [5.104,-0.291,12.865],
    ],
    faces: [
      [6,2,3],
      [1,6,4],
      [4,0,1],
      [2,6,5],
      [5,6,1],
      [8,1,0],
      [1,8,7],
      [9,0,4],
      [0,9,8],
      [10,2,5],
      [5,11,10],
      [2,10,3],
      [12,3,10],
      [7,5,1],
      [5,7,11],
      [3,12,6],
      [13,6,12],
      [6,13,9],
      [9,4,6],
      [10,11,13],
      [13,12,10],
      [9,13,11],
      [7,8,9],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.98,2.241],[-5.23,-1.625]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,7.05,0.58],[7.95,10.04,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.68,
    sill: true,
    ledge: 4.4,
    top: {"center":1.94,"width":2.79,"peak":13.07,"eave":10.53,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-337-amsterdam",
  name: "Prinsengracht 337",
  description: "De gevel aan de waterzijde is circa 3,87 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02864/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

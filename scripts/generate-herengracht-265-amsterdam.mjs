// Herengracht 265 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177172",
  origin: [120966.43,487189.41],
  groundHeight: 43.499,
  groundSamplePoints: [[-12.495,1.339],[-12.41,2.692],[-12.581,-0.014],[-13.543,1.405]],
  groundNapM: 0.509,
  parts: [
  {
    vertices: [
      [-11.319,-1.437,-0.55],
      [-10.931,3.85,-0.55],
      [-10.977,3.975,-0.55],
      [11.606,1.299,-0.55],
      [11.0,-3.819,-0.55],
      [-11.119,1.276,-0.55],
      [11.308,-1.216,-0.55],
      [-10.931,3.85,14.063],
      [-11.119,1.276,16.564],
      [-10.977,3.975,13.949],
      [11.606,1.299,14.106],
      [11.308,-1.216,16.561],
      [-11.319,-1.437,14.023],
      [11.0,-3.819,14.111],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,1,3],
      [5,6,0],
      [6,5,3],
      [7,1,5],
      [5,8,7],
      [9,2,1],
      [1,7,9],
      [2,9,3],
      [10,3,9],
      [3,10,6],
      [11,6,10],
      [12,0,4],
      [4,13,12],
      [6,11,13],
      [13,4,6],
      [12,5,0],
      [5,12,8],
      [10,9,7],
      [8,11,10],
      [10,7,8],
      [13,11,12],
      [8,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.977,3.96],[-11.319,-1.452]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.64,0.65],[6.65,8.37,0.65],[9.38,11.11,0.65],[12.12,13.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.48,
    sill: false,
    ledge: 3.25,
    top: {"center":2.71,"width":4.34,"peak":18.89,"eave":14.33,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-265-amsterdam",
  name: "Herengracht 265",
  description: "De gevel aan de waterzijde is circa 5,42 m breed met halsgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01499/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

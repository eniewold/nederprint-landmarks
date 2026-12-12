// Nieuwe Herengracht 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182569",
  origin: [122255.11,486709.66],
  groundHeight: 44.574,
  groundSamplePoints: [[3.326,-2.37],[2.603,-3.117],[4.049,-1.624],[4.08,-3.101]],
  groundNapM: 1.584,
  parts: [
  {
    vertices: [
      [-1.426,3.087,-0.55],
      [3.804,0.075,-0.55],
      [0.912,-2.912,-0.55],
      [-3.437,-0.408,-0.55],
      [-2.378,1.432,-0.55],
      [2.475,-1.297,-0.55],
      [-1.426,3.087,10.348],
      [-2.378,1.432,13.702],
      [-3.437,-0.408,9.814],
      [3.804,0.075,10.429],
      [2.475,-1.297,13.677],
      [0.912,-2.912,9.697],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.91,-2.925],[3.802,0.062]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.8,0.72],[4.88,7.12,0.58],[8.02,10.26,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.18,
    sill: true,
    ledge: 4.6,
    top: {"center":2.08,"width":3.08,"peak":16.07,"eave":11.03,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-69-amsterdam",
  name: "Nieuwe Herengracht 69",
  description: "De gevel aan de waterzijde is circa 4,16 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02056/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

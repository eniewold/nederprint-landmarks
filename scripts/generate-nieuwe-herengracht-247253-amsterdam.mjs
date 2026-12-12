// Nieuwe Herengracht 247–253 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181519",
  origin: [122512.36,486987.07],
  groundHeight: 43.863,
  groundSamplePoints: [[5.384,-5.043],[4.686,-5.792],[6.082,-4.294],[6.152,-5.759]],
  groundNapM: 0.873,
  parts: [
  {
    vertices: [
      [-5.799,2.597,-0.55],
      [-2.979,5.6,-0.55],
      [5.793,-2.638,-0.55],
      [3.0,-5.634,-0.55],
      [-4.295,4.2,-0.55],
      [4.495,-4.031,-0.55],
      [-2.979,5.6,9.889],
      [-4.295,4.2,13.107],
      [5.793,-2.638,9.894],
      [-5.799,2.597,9.502],
      [3.0,-5.634,9.489],
      [4.495,-4.031,13.084],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,1,4],
      [4,7,6],
      [1,6,2],
      [8,2,6],
      [9,4,0],
      [4,9,7],
      [10,0,3],
      [0,10,9],
      [2,8,5],
      [11,5,8],
      [5,11,10],
      [10,3,5],
      [6,7,11],
      [11,8,6],
      [10,11,7],
      [7,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.0,-5.621],[5.793,-2.624]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.77,0.72],[3.96,5.42,0.65],[6.43,7.88,0.65],[8.89,10.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.71,
    sill: false,
    ledge: 3.01,
    top: {"center":2.05,"width":3.02,"peak":15.28,"eave":10.56,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-247253-amsterdam",
  name: "Nieuwe Herengracht 247–253",
  description: "De gevel aan de waterzijde is circa 4,1 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01458/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

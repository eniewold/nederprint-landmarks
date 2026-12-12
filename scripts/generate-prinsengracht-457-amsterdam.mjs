// Prinsengracht 457 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174687",
  origin: [120669.47,487058.54],
  groundHeight: 44.232,
  groundSamplePoints: [[-4.645,0.354],[-4.567,1.218],[-4.724,-0.511],[-5.691,0.448]],
  groundNapM: 1.242,
  parts: [
  {
    vertices: [
      [-3.143,1.977,-0.55],
      [3.441,1.476,-0.55],
      [3.226,-1.91,-0.55],
      [-3.457,-1.483,-0.55],
      [-3.39,-0.754,-0.55],
      [-3.266,0.62,-0.55],
      [3.297,-0.784,-0.55],
      [3.297,-0.784,14.904],
      [3.441,1.476,11.271],
      [-3.143,1.977,11.839],
      [-3.457,-1.483,12.303],
      [3.226,-1.91,12.851],
      [-3.266,0.62,13.74],
      [-3.266,0.62,14.026],
      [-2.816,0.501,14.122],
      [-3.39,-0.754,13.635],
      [-1.789,-0.179,14.994],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [4,2,3],
      [5,6,4],
      [2,4,6],
      [1,8,6],
      [7,6,8],
      [0,9,8],
      [8,1,0],
      [10,3,2],
      [2,11,10],
      [6,7,11],
      [11,2,6],
      [9,0,5],
      [12,13,9],
      [9,5,12],
      [13,12,14],
      [15,5,4],
      [5,15,12],
      [10,4,3],
      [4,10,15],
      [16,15,10],
      [16,11,7],
      [11,16,10],
      [12,15,14],
      [16,14,15],
      [9,13,14],
      [7,8,16],
      [14,16,9],
      [8,9,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.144,1.961],[-3.458,-1.498]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,2.74,0.72],[3.93,5.38,0.65],[6.39,7.84,0.65],[8.85,10.31,0.65],[11.16,12.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.13,
    sill: false,
    ledge: 2.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-457-amsterdam",
  name: "Prinsengracht 457",
  description: "De gevel aan de waterzijde is circa 3,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02296/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

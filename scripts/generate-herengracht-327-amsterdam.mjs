// Herengracht 327 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171899",
  origin: [120947.21,486990.26],
  groundHeight: 43.638,
  groundSamplePoints: [[-4.142,0.417],[-4.261,-0.9],[-4.023,1.734],[-5.188,0.511]],
  groundNapM: 0.648,
  parts: [
  {
    vertices: [
      [-3.035,-2.324,-0.55],
      [-3.062,-2.26,-0.55],
      [-2.56,2.946,-0.55],
      [3.116,2.315,-0.55],
      [2.535,-2.922,-0.55],
      [0.023,2.659,-0.55],
      [-0.52,-2.594,-0.55],
      [-3.062,-2.26,11.399],
      [-3.035,-2.324,11.444],
      [-0.52,-2.594,14.773],
      [0.023,2.659,14.818],
      [-2.56,2.946,11.397],
      [3.116,2.315,11.123],
      [2.535,-2.922,11.124],
    ],
    faces: [
      [5,1,2],
      [6,5,3],
      [3,4,6],
      [1,6,0],
      [1,5,6],
      [7,1,0],
      [0,8,7],
      [8,0,6],
      [6,9,8],
      [2,11,5],
      [10,5,11],
      [5,10,12],
      [12,3,5],
      [11,2,1],
      [1,7,11],
      [3,12,4],
      [13,4,12],
      [13,6,4],
      [6,13,9],
      [9,7,8],
      [7,9,10],
      [7,10,11],
      [12,10,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.56,2.93],[-3.035,-2.339]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.38,0.72],[5.46,7.99,0.58],[8.89,11.43,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.07,
    sill: true,
    ledge: 4.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-327-amsterdam",
  name: "Herengracht 327",
  description: "De gevel aan de waterzijde is circa 5,29 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01953/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Teldershof 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238975",
  origin: [114976.77,488180.38],
  groundHeight: 42.614,
  groundSamplePoints: [[4.288,2.89],[-4.402,2.727]],
  groundNapM: -0.376,
  parts: [
  {
    vertices: [
      [-3.099,5.57,-0.55],
      [2.891,5.683,-0.55],
      [3.1,-5.57,-0.55],
      [-2.89,-5.684,-0.55],
      [-2.994,-0.118,-0.55],
      [2.996,0.0,-0.55],
      [-3.099,5.57,6.431],
      [-2.994,-0.118,7.963],
      [-2.89,-5.684,6.306],
      [2.891,5.683,6.435],
      [3.1,-5.57,6.308],
      [2.996,0.0,7.965],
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
      [8,3,2],
      [2,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.886,5.678],[-3.104,5.566]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,5.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.54,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-82-amsterdam",
  name: "Teldershof 82",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01338/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

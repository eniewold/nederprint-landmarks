// Lauriergracht 1 · pand 173923 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173923",
  origin: [120628.66,487208.08],
  groundHeight: 44.224,
  groundSamplePoints: [[-1.779,5.14],[-3.009,4.64],[-0.549,5.64],[-2.174,6.112]],
  groundNapM: 1.234,
  parts: [
  {
    vertices: [
      [-3.729,2.904,-0.55],
      [1.191,4.904,-0.55],
      [2.482,3.623,-0.55],
      [2.277,-0.482,-0.55],
      [2.18,-0.466,-0.55],
      [1.829,-5.39,-0.55],
      [0.066,-6.131,-0.55],
      [1.829,-5.39,7.416],
      [2.18,-0.466,7.445],
      [0.066,-6.131,7.478],
      [1.191,4.904,7.531],
      [-3.729,2.904,7.703],
      [2.482,3.623,7.469],
      [2.277,-0.482,7.441],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [4,0,2],
      [0,4,6],
      [4,8,7],
      [7,5,4],
      [7,6,5],
      [6,7,9],
      [0,11,10],
      [10,1,0],
      [1,10,12],
      [12,2,1],
      [9,0,6],
      [0,9,11],
      [13,4,3],
      [4,13,8],
      [2,12,13],
      [13,3,2],
      [9,7,8],
      [10,11,12],
      [13,12,8],
      [9,8,11],
      [8,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.19,4.889],[-3.731,2.889]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.05,0.72],[5.13,6.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 7.52,
    sill: true,
    ledge: 4.57,
  },
  {
    line: [[1.828,-5.405],[2.48,3.608]],
    margin: 0.71,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.98,0.58],[5.06,6.77,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-1-12173923-amsterdam",
  name: "Lauriergracht 1 · pand 173923",
  description: "De gevel aan de waterzijde is circa 5,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01659/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

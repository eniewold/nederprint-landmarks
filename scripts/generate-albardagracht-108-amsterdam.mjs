// Albardagracht 108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068347",
  origin: [115162.32,488237.07],
  groundHeight: 42.604,
  groundSamplePoints: [[3.853,-2.12],[4.903,-2.1]],
  groundNapM: -0.386,
  parts: [
  {
    vertices: [
      [-2.547,4.359,-0.55],
      [2.378,4.457,-0.55],
      [2.549,-4.342,-0.55],
      [-2.377,-4.437,-0.55],
      [2.495,-1.551,-0.55],
      [-2.433,-1.506,-0.55],
      [2.378,4.457,12.534],
      [-2.547,4.359,12.528],
      [-2.433,-1.506,9.708],
      [-2.433,-1.506,12.495],
      [-2.377,-4.437,9.604],
      [2.495,-1.551,9.693],
      [2.495,-1.551,12.5],
      [2.549,-4.342,9.594],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [12,8,11],
      [8,12,9],
      [1,6,11],
      [11,4,1],
      [12,11,6],
      [13,3,2],
      [3,13,10],
      [4,11,13],
      [13,2,4],
      [7,9,6],
      [12,6,9],
      [8,10,11],
      [13,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.38,-4.441],[2.546,-4.346]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.05,0.65],[7.06,8.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.57,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-108-amsterdam",
  name: "Albardagracht 108",
  description: "De gevel aan de waterzijde is circa 4,93 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02144/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

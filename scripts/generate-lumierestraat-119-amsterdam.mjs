// Lumièrestraat 119 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248113",
  origin: [128818.3,485347.34],
  groundHeight: 43.835,
  groundSamplePoints: [[1.656,-5.355],[2.446,-6.046]],
  groundNapM: 0.845,
  parts: [
  {
    vertices: [
      [1.403,6.76,-0.55],
      [6.539,2.267,-0.55],
      [-1.327,-6.714,-0.55],
      [-6.585,-2.355,-0.55],
      [-4.493,0.014,-0.55],
      [-4.493,0.014,10.336],
      [-6.585,-2.355,10.317],
      [1.403,6.76,10.39],
      [-1.327,-6.714,10.443],
      [6.539,2.267,10.515],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [6,4,3],
      [4,6,5],
      [5,0,4],
      [0,5,7],
      [1,9,8],
      [8,2,1],
      [6,3,2],
      [2,8,6],
      [0,7,1],
      [9,1,7],
      [6,8,5],
      [9,7,5],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.585,-2.351],[-1.326,-6.71]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.53,0.65],[7.54,9.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.3,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "lumierestraat-119-amsterdam",
  name: "Lumièrestraat 119",
  description: "De gevel aan de waterzijde is circa 6,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01112/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Goudreinetstraat 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147678",
  origin: [121889.5,491525.69],
  groundHeight: 44.403,
  groundSamplePoints: [[4.823,-1.331],[5.155,-0.126],[4.492,-2.536],[5.836,-1.61]],
  groundNapM: 1.413,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.861,3.393,-0.55],
      [4.187,1.453,-0.55],
      [2.859,-3.368,-0.55],
      [-4.188,-1.429,-0.55],
      [4.187,1.453,7.054],
      [-2.861,3.393,7.011],
      [2.859,-3.368,7.076],
      [-4.188,-1.429,7.033],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.858,-3.382],[4.186,1.438]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.42,6.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.02,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-18-amsterdam",
  name: "Goudreinetstraat 18",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00222/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

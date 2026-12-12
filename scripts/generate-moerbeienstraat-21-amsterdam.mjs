// Moerbeienstraat 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125811",
  origin: [121865.16,491437.93],
  groundHeight: 44.211,
  groundSamplePoints: [[4.823,-1.326],[5.155,-0.121],[4.49,-2.531],[5.835,-1.606]],
  groundNapM: 1.221,
  parts: [
  {
    vertices: [
      [-2.846,3.399,-0.55],
      [4.187,1.457,-0.55],
      [2.857,-3.362,-0.55],
      [-4.176,-1.419,-0.55],
      [4.187,1.457,7.261],
      [-2.846,3.399,7.217],
      [2.857,-3.362,7.261],
      [-4.176,-1.419,7.217],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.856,-3.376],[4.187,1.443]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.52,6.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.22,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-21-amsterdam",
  name: "Moerbeienstraat 21",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00127/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Moerbeienstraat 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129630",
  origin: [121863.83,491433.11],
  groundHeight: 44.249,
  groundSamplePoints: [[4.822,-1.325],[5.155,-0.12],[4.49,-2.53],[5.834,-1.604]],
  groundNapM: 1.259,
  parts: [
  {
    vertices: [
      [2.857,-3.362,-0.55],
      [-4.178,-1.421,-0.55],
      [-2.846,3.401,-0.55],
      [4.187,1.458,-0.55],
      [-4.178,-1.421,7.18],
      [2.857,-3.362,7.23],
      [4.187,1.458,7.228],
      [-2.846,3.401,7.178],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.856,-3.376],[4.186,1.444]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.51,6.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.19,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-20-amsterdam",
  name: "Moerbeienstraat 20",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00128/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

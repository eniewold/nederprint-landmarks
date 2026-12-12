// Louvrelaan 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151851",
  origin: [117061.5,486855.42],
  groundHeight: 42.355,
  groundSamplePoints: [[-0.079,6.279],[-1.447,6.263],[1.288,6.295],[-0.092,7.329]],
  groundNapM: -0.635,
  parts: [
  {
    vertices: [
      [2.671,4.946,-0.55],
      [2.805,-4.916,-0.55],
      [-2.662,-4.98,-0.55],
      [-2.798,4.882,-0.55],
      [2.805,-4.916,8.433],
      [2.671,4.946,8.317],
      [-2.662,-4.98,8.394],
      [-2.798,4.882,8.278],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[2.671,4.961],[-2.798,4.897]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.54,0.72],[3.73,5.16,0.65],[6.17,7.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.25,
    sill: false,
    ledge: 3.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-52-amsterdam",
  name: "Louvrelaan 52",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00794/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Morellenstraat 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154691",
  origin: [121923.08,491647.16],
  groundHeight: 44.351,
  groundSamplePoints: [[4.82,-1.318],[4.48,-2.552],[5.16,-0.083],[5.832,-1.597]],
  groundNapM: 1.361,
  parts: [
  {
    vertices: [
      [4.2,1.524,-0.55],
      [2.838,-3.413,-0.55],
      [-4.199,-1.473,-0.55],
      [-2.848,3.425,-0.55],
      [2.838,-3.413,7.099],
      [4.2,1.524,7.123],
      [-2.848,3.425,7.084],
      [-4.199,-1.473,7.061],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.838,-3.428],[4.199,1.51]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.54,0.72],[4.73,6.7,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.06,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-22-amsterdam",
  name: "Morellenstraat 22",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00337/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

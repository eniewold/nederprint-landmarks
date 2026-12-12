// Korte Prinsengracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176179",
  origin: [121103.36,488359.34],
  groundHeight: 44.868,
  groundSamplePoints: [[5.964,-5.038],[6.701,-3.749],[5.226,-6.327],[6.875,-5.56]],
  groundNapM: 1.878,
  parts: [
  {
    vertices: [
      [-6.696,2.31,-0.55],
      [-2.767,6.559,-0.55],
      [6.268,-1.796,-0.55],
      [3.317,-6.952,-0.55],
      [-2.767,6.559,15.761],
      [-6.696,2.31,15.752],
      [6.268,-1.796,15.755],
      [3.317,-6.952,15.745],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.317,-6.945],[6.267,-1.79]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.41,0.72],[4.49,6.46,0.58],[7.36,9.33,0.58],[10.23,12.2,0.58],[13.1,15.07,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.71,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-10-amsterdam",
  name: "Korte Prinsengracht 10",
  description: "De gevel aan de waterzijde is circa 5,94 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00526/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

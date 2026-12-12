// Prinsengracht 340 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173831",
  origin: [120605.34,486845.14],
  groundHeight: 43.709,
  groundSamplePoints: [[4.441,1.449],[4.397,0.375],[4.484,2.523],[5.49,1.407]],
  groundNapM: 0.719,
  parts: [
  {
    vertices: [
      [-3.916,-0.05,-0.55],
      [3.179,3.636,-0.55],
      [3.006,-0.66,-0.55],
      [-2.196,-3.363,-0.55],
      [0.23,-2.102,-0.55],
      [-0.172,-2.311,-0.55],
      [-1.82,1.039,-0.55],
      [0.33,2.155,-0.55],
      [0.33,2.155,11.858],
      [-1.82,1.039,11.866],
      [3.179,3.636,7.525],
      [-3.916,-0.05,7.404],
      [3.006,-0.66,7.564],
      [-2.196,-3.363,7.478],
      [-0.172,-2.311,11.785],
      [0.23,-2.102,11.784],
    ],
    faces: [
      [6,4,5],
      [5,3,0],
      [2,7,1],
      [7,2,4],
      [5,0,6],
      [4,6,7],
      [6,9,8],
      [8,7,6],
      [7,8,10],
      [10,1,7],
      [0,11,6],
      [9,6,11],
      [1,10,2],
      [12,2,10],
      [11,0,3],
      [3,13,11],
      [15,5,4],
      [5,15,14],
      [12,4,2],
      [4,12,15],
      [13,3,5],
      [5,14,13],
      [9,14,15],
      [15,8,9],
      [12,10,8],
      [8,15,12],
      [11,14,9],
      [14,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.005,-0.644],[3.179,3.652]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.45,0.72],[5.53,7.68,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.32,
    sill: true,
    ledge: 4.97,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-340-amsterdam",
  name: "Prinsengracht 340",
  description: "De gevel aan de waterzijde is circa 4,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02349/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

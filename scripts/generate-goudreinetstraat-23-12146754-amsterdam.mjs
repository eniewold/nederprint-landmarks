// Goudreinetstraat 23 · pand 146754 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146754",
  origin: [121913.51,491562.92],
  groundHeight: 44.367,
  groundSamplePoints: [[3.747,-1.024],[4.213,0.747],[3.281,-2.794],[4.762,-1.291]],
  groundNapM: 1.377,
  parts: [
  {
    vertices: [
      [-3.413,-2.841,-0.55],
      [-1.513,4.229,-0.55],
      [3.41,2.863,-0.55],
      [1.509,-4.207,-0.55],
      [-1.513,4.229,7.207],
      [-3.413,-2.841,7.182],
      [3.41,2.863,7.24],
      [1.509,-4.207,7.214],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[1.509,-4.221],[3.374,2.861]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.31,0.72],[4.5,6.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.18,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudreinetstraat-23-12146754-amsterdam",
  name: "Goudreinetstraat 23 · pand 146754",
  description: "De gevel aan de waterzijde is circa 7,32 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00236/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

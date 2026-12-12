// Singel 522 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168476",
  origin: [121228.41,486647.91],
  groundHeight: 43.409,
  groundSamplePoints: [[1.385,6.361],[2.468,6.14],[0.303,6.582],[1.595,7.39]],
  groundNapM: 0.419,
  parts: [
  {
    vertices: [
      [-1.049,5.486,-0.55],
      [3.282,4.602,-0.55],
      [1.055,-5.478,-0.55],
      [-3.275,-4.594,-0.55],
      [1.345,4.997,-0.55],
      [-0.562,-5.148,-0.55],
      [-0.562,-5.148,15.327],
      [1.055,-5.478,14.725],
      [-1.049,5.486,14.667],
      [-3.275,-4.594,14.527],
      [3.282,4.602,14.651],
      [1.345,4.997,15.374],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,5,2],
      [5,7,6],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,11],
      [10,11,7],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.281,4.596],[-1.05,5.48]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.81,0.72],[4.89,7.29,0.58],[8.19,10.58,0.58],[11.48,13.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.8,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-522-amsterdam",
  name: "Singel 522",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01508/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

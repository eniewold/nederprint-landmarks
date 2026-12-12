// Marnixkade 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174120",
  origin: [120308.9,487813.53],
  groundHeight: 43.695,
  groundSamplePoints: [[-6.438,2.502],[-7.012,1.046],[-5.865,3.958]],
  groundNapM: 0.705,
  parts: [
  {
    vertices: [
      [-4.031,4.909,-0.55],
      [6.337,0.894,-0.55],
      [4.042,-4.929,-0.55],
      [-6.324,-0.915,-0.55],
      [-5.865,0.25,-0.55],
      [4.604,1.565,-0.55],
      [3.361,-4.665,-0.55],
      [-4.031,4.909,15.414],
      [-5.865,0.25,15.266],
      [4.042,-4.929,11.857],
      [6.337,0.894,12.011],
      [4.604,1.565,15.364],
      [3.361,-4.665,13.175],
      [3.361,-4.665,12.212],
      [3.532,-4.318,13.127],
      [-6.324,-0.915,12.285],
      [2.784,-3.091,15.216],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [6,3,4],
      [1,6,5],
      [5,6,4],
      [8,0,4],
      [0,8,7],
      [1,10,9],
      [9,2,1],
      [5,11,10],
      [10,1,5],
      [0,7,11],
      [11,5,0],
      [9,6,2],
      [13,9,12],
      [6,9,13],
      [13,12,14],
      [13,3,6],
      [3,13,15],
      [15,4,3],
      [4,15,8],
      [11,7,16],
      [8,16,7],
      [10,11,16],
      [12,9,14],
      [10,16,14],
      [10,14,9],
      [15,16,8],
      [16,15,13],
      [16,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.035,4.919],[-6.329,-0.905]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.1,0.72],[5.18,7.6,0.58],[8.5,10.91,0.58],[11.81,14.22,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.86,
    sill: true,
    ledge: 4.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-82-amsterdam",
  name: "Marnixkade 82",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00028/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

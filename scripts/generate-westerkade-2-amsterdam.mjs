// Westerkade 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174805",
  origin: [120368.13,487831.19],
  groundHeight: 43.857,
  groundSamplePoints: [[4.104,-1.66],[5.362,1.553],[2.845,-4.873],[5.081,-2.043]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [5.367,5.249,-0.55],
      [2.979,-0.847,-0.55],
      [2.693,-0.743,-0.55],
      [2.187,-2.156,-0.55],
      [2.383,-2.371,-0.55],
      [0.333,-7.604,-0.55],
      [-5.366,-5.232,-0.55],
      [-0.312,7.578,-0.55],
      [2.979,-0.847,12.997],
      [5.367,5.249,13.038],
      [2.693,-0.743,13.23],
      [2.187,-2.156,13.188],
      [-0.312,7.578,17.74],
      [-5.366,-5.232,17.681],
      [0.333,-7.604,12.952],
      [2.383,-2.371,12.987],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [2,6,7],
      [7,0,2],
      [6,3,5],
      [6,2,3],
      [0,9,8],
      [8,1,0],
      [8,2,1],
      [2,8,10],
      [2,10,11],
      [11,3,2],
      [7,12,9],
      [9,0,7],
      [13,7,6],
      [7,13,12],
      [14,6,5],
      [6,14,13],
      [3,11,15],
      [15,4,3],
      [4,15,14],
      [14,5,4],
      [12,13,10],
      [8,9,10],
      [14,15,11],
      [12,10,9],
      [14,11,13],
      [11,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.33,-7.594],[5.363,5.259]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.91,0.72],[4.43,6.5,0.58],[7.4,9.46,0.58],[10.36,12.42,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.34,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerkade-2-amsterdam",
  name: "Westerkade 2",
  description: "De gevel aan de waterzijde is circa 13,8 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track15_Sphere_00013/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

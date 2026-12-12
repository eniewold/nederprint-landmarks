// Marnixkade 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174119",
  origin: [120304.31,487801.88],
  groundHeight: 43.715,
  groundSamplePoints: [[-6.439,2.497],[-7.015,1.034],[-5.863,3.96]],
  groundNapM: 0.725,
  parts: [
  {
    vertices: [
      [-4.026,4.919,-0.55],
      [6.341,0.906,-0.55],
      [5.249,-1.868,-0.55],
      [4.962,-1.755,-0.55],
      [4.426,-3.958,-0.55],
      [4.037,-4.946,-0.55],
      [-6.329,-0.933,-0.55],
      [-5.104,2.181,-0.55],
      [5.249,-1.868,17.036],
      [6.341,0.906,13.121],
      [4.962,-1.755,17.034],
      [-4.026,4.919,13.117],
      [-5.104,2.181,16.981],
      [-6.329,-0.933,12.744],
      [4.037,-4.946,12.846],
      [4.426,-3.958,14.192],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [3,6,7],
      [3,0,1],
      [6,3,4],
      [0,3,7],
      [1,9,2],
      [8,2,9],
      [10,3,2],
      [2,8,10],
      [0,11,1],
      [9,1,11],
      [13,7,6],
      [7,13,12],
      [13,6,5],
      [5,14,13],
      [4,15,14],
      [14,5,4],
      [11,0,7],
      [7,12,11],
      [3,10,15],
      [15,4,3],
      [9,11,10],
      [10,8,9],
      [12,10,11],
      [14,12,13],
      [12,14,15],
      [12,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.031,4.929],[-6.334,-0.923]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.76,0.72],[4.84,7.0,0.58],[7.9,10.06,0.58],[10.96,13.11,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.75,
    sill: true,
    ledge: 4.28,
    top: {"center":3.14,"width":5.21,"peak":17.06,"eave":13.6,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-84-amsterdam",
  name: "Marnixkade 84",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00031/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

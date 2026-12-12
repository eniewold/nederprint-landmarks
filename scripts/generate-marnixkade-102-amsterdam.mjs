// Marnixkade 102 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173513",
  origin: [120257.91,487684.23],
  groundHeight: 43.622,
  groundSamplePoints: [[-6.375,2.543],[-6.938,1.117],[-5.813,3.969],[-7.352,2.928]],
  groundNapM: 0.632,
  parts: [
  {
    vertices: [
      [-6.239,-0.814,-0.55],
      [-3.99,4.888,-0.55],
      [6.254,0.788,-0.55],
      [5.697,-0.623,-0.55],
      [4.987,-1.871,-0.55],
      [5.175,-1.947,-0.55],
      [4.004,-4.912,-0.55],
      [-5.058,2.182,-0.55],
      [5.697,-0.623,14.489],
      [6.254,0.788,12.608],
      [-5.058,2.182,16.119],
      [-6.239,-0.814,12.39],
      [-3.99,4.888,12.51],
      [4.004,-4.912,12.565],
      [5.175,-1.947,16.255],
      [4.987,-1.871,16.252],
    ],
    faces: [
      [4,5,6],
      [4,0,7],
      [3,1,2],
      [7,3,4],
      [0,4,6],
      [3,7,1],
      [2,9,3],
      [8,3,9],
      [11,7,0],
      [7,11,10],
      [12,1,7],
      [7,10,12],
      [1,12,2],
      [9,2,12],
      [11,0,6],
      [6,13,11],
      [4,15,5],
      [14,5,15],
      [5,14,13],
      [13,6,5],
      [3,8,4],
      [15,4,8],
      [13,10,11],
      [15,13,14],
      [10,13,15],
      [12,10,15],
      [8,9,12],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.995,4.899],[-6.244,-0.804]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.28,0.72],[4.36,6.37,0.58],[7.83,9.84,0.58],[10.67,12.67,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.1,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-102-amsterdam",
  name: "Marnixkade 102",
  description: "De gevel aan de waterzijde is circa 6,13 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00056/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

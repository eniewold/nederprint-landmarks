// Marnixkade 113 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169807",
  origin: [120216.37,487578.71],
  groundHeight: 43.594,
  groundSamplePoints: [[-6.289,2.497],[-6.9,0.952],[-5.677,4.041],[-7.265,2.883]],
  groundNapM: 0.604,
  parts: [
  {
    vertices: [
      [-6.252,-1.098,-0.55],
      [-3.807,5.079,-0.55],
      [5.95,1.22,-0.55],
      [5.142,-0.543,-0.55],
      [5.536,-0.714,-0.55],
      [3.794,-5.112,-0.55],
      [4.543,-3.222,-0.55],
      [-5.595,0.561,-0.55],
      [-4.392,3.6,-0.55],
      [-6.252,-1.098,12.331],
      [3.794,-5.112,12.45],
      [4.543,-3.222,17.347],
      [-3.807,5.079,13.222],
      [-4.392,3.6,16.596],
      [-5.595,0.561,16.63],
      [5.536,-0.714,17.32],
      [5.142,-0.543,17.291],
      [5.95,1.22,13.186],
    ],
    faces: [
      [1,2,3],
      [3,4,6],
      [7,5,0],
      [8,1,3],
      [5,7,6],
      [7,8,3],
      [6,7,3],
      [9,0,5],
      [5,10,9],
      [6,11,10],
      [10,5,6],
      [12,1,8],
      [8,13,12],
      [9,7,0],
      [7,9,14],
      [13,8,7],
      [7,14,13],
      [3,16,4],
      [15,4,16],
      [4,15,6],
      [11,6,15],
      [2,17,3],
      [16,3,17],
      [1,12,17],
      [17,2,1],
      [14,9,10],
      [10,11,14],
      [13,14,16],
      [11,15,16],
      [11,16,14],
      [13,16,12],
      [17,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.811,5.089],[-6.256,-1.089]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.93,0.72],[5.01,7.28,0.58],[8.18,10.45,0.58],[11.35,13.62,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.26,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-113-amsterdam",
  name: "Marnixkade 113",
  description: "De gevel aan de waterzijde is circa 6,64 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00079/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

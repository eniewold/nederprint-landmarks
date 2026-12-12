// Marnixstraat 239 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174936",
  origin: [120309.24,487689.94],
  groundHeight: 43.79,
  groundSamplePoints: [[6.855,-2.707],[6.378,-3.927],[7.332,-1.487],[7.833,-3.09]],
  groundNapM: 0.8,
  parts: [
  {
    vertices: [
      [4.648,-4.665,-0.55],
      [-6.559,-0.21,-0.55],
      [-4.669,4.622,-0.55],
      [0.931,-3.188,-0.55],
      [-1.512,-2.216,-0.55],
      [6.545,0.185,-0.55],
      [6.441,-0.02,-0.55],
      [6.441,-0.02,15.213],
      [6.545,0.185,15.212],
      [4.648,-4.665,15.242],
      [-6.559,-0.21,15.276],
      [-1.512,-2.216,15.261],
      [-0.61,-0.596,17.983],
      [-0.61,-0.596,15.249],
      [-1.512,-2.216,17.966],
      [-4.669,4.622,15.246],
      [0.931,-3.188,15.253],
      [0.931,-3.188,18.04],
      [1.95,-2.298,15.244],
      [1.95,-2.298,18.064],
    ],
    faces: [
      [4,1,2],
      [4,6,3],
      [6,0,3],
      [5,4,2],
      [6,4,5],
      [5,8,6],
      [7,6,8],
      [6,7,0],
      [9,0,7],
      [11,1,4],
      [1,11,10],
      [14,13,11],
      [13,14,12],
      [15,2,1],
      [1,10,15],
      [2,15,8],
      [8,5,2],
      [9,3,0],
      [3,9,16],
      [17,16,18],
      [18,19,17],
      [16,4,3],
      [16,17,14],
      [4,16,11],
      [11,16,14],
      [13,12,18],
      [19,18,12],
      [14,17,12],
      [19,12,17],
      [10,11,13],
      [8,15,13],
      [16,9,18],
      [10,13,15],
      [7,18,9],
      [8,13,7],
      [18,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.644,-4.655],[6.552,0.224]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.56,0.72],[4.08,5.95,0.58],[6.85,8.72,0.58],[9.9,11.76,0.58],[12.57,14.43,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.18,
    sill: true,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-239-amsterdam",
  name: "Marnixstraat 239",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00030/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

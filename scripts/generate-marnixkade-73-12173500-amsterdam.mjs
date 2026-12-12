// Marnixkade 73 · pand 173500 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173500",
  origin: [120380.33,487995.04],
  groundHeight: 44.268,
  groundSamplePoints: [[-5.595,4.108],[-5.847,3.465],[-5.344,4.751],[-6.573,4.49]],
  groundNapM: 1.278,
  parts: [
  {
    vertices: [
      [-5.491,2.052,-0.55],
      [-4.842,2.332,-0.55],
      [-3.835,4.904,-0.55],
      [6.309,1.004,-0.55],
      [4.17,-4.319,-0.55],
      [5.08,-4.649,-0.55],
      [4.882,-5.185,-0.55],
      [-6.16,-1.017,-0.55],
      [-5.91,-0.368,-0.55],
      [-6.191,0.28,-0.55],
      [-4.842,2.332,15.46],
      [-5.491,2.052,15.462],
      [-6.191,0.28,15.456],
      [-3.835,4.904,15.469],
      [6.309,1.004,15.387],
      [-5.91,-0.368,15.451],
      [-6.16,-1.017,15.449],
      [4.882,-5.185,15.36],
      [5.08,-4.649,15.362],
      [4.17,-4.319,15.369],
    ],
    faces: [
      [1,2,3],
      [4,5,6],
      [4,7,8],
      [1,9,0],
      [4,1,3],
      [7,4,6],
      [9,1,8],
      [1,4,8],
      [0,11,10],
      [10,1,0],
      [12,0,9],
      [0,12,11],
      [10,2,1],
      [2,10,13],
      [2,13,14],
      [14,3,2],
      [15,9,8],
      [9,15,12],
      [16,8,7],
      [8,16,15],
      [5,18,17],
      [17,6,5],
      [4,19,18],
      [18,5,4],
      [17,7,6],
      [7,17,16],
      [3,14,19],
      [19,4,3],
      [17,18,19],
      [15,16,19],
      [11,12,10],
      [14,13,10],
      [17,19,16],
      [15,10,12],
      [19,14,10],
      [10,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.85,4.865],[-6.138,-0.985]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,6.02,0.65],[7.03,8.93,0.65],[9.94,11.85,0.65],[12.86,14.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.41,
    sill: false,
    ledge: 3.44,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-73-12173500-amsterdam",
  name: "Marnixkade 73 · pand 173500",
  description: "De gevel aan de waterzijde is circa 6,28 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02398/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Marnixkade 103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168507",
  origin: [120255.66,487678.52],
  groundHeight: 43.615,
  groundSamplePoints: [[-6.38,2.543],[-6.944,1.113],[-5.815,3.972],[-7.356,2.928]],
  groundNapM: 0.625,
  parts: [
  {
    vertices: [
      [3.997,-4.924,-0.55],
      [-6.25,-0.823,-0.55],
      [-3.989,4.896,-0.55],
      [6.254,0.798,-0.55],
      [5.158,-1.983,-0.55],
      [-5.095,2.099,-0.55],
      [5.158,-1.983,16.581],
      [6.254,0.798,13.667],
      [-5.095,2.099,16.476],
      [-6.25,-0.823,13.503],
      [-3.989,4.896,13.544],
      [3.997,-4.924,13.589],
      [2.222,2.018,13.976],
      [2.222,2.018,15.405],
      [0.711,0.979,15.452],
      [-0.897,3.265,15.418],
      [-0.897,3.265,13.938],
      [-0.467,1.428,15.458],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [12,13,14],
      [15,16,17],
      [4,6,11],
      [11,0,4],
      [16,15,12],
      [13,12,15],
      [9,11,6],
      [6,8,9],
      [13,15,17],
      [17,14,13],
      [16,10,8],
      [10,16,12],
      [17,16,8],
      [7,10,12],
      [17,8,14],
      [7,12,6],
      [6,14,8],
      [14,6,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.994,4.906],[-6.254,-0.813]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.28,3.6,0.72],[4.65,6.86,0.58],[8.32,10.53,0.58],[11.43,13.65,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.01,
    sill: true,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-103-amsterdam",
  name: "Marnixkade 103",
  description: "De gevel aan de waterzijde is circa 6,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00057/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

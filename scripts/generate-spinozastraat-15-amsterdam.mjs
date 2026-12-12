// Spinozastraat 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180996",
  origin: [122474.7,486003.46],
  groundHeight: 43.816,
  groundSamplePoints: [[2.317,-6.97],[3.786,-6.481],[0.849,-7.459],[2.649,-7.966]],
  groundNapM: 0.826,
  parts: [
  {
    vertices: [
      [-4.827,4.715,-0.55],
      [1.048,6.666,-0.55],
      [4.824,-4.709,-0.55],
      [-1.049,-6.662,-0.55],
      [-2.321,5.548,-0.55],
      [3.912,-5.012,-0.55],
      [-0.721,-6.553,-0.55],
      [-4.827,4.715,17.184],
      [-1.049,-6.662,16.747],
      [4.824,-4.709,15.982],
      [1.048,6.666,16.205],
      [-2.321,5.548,20.017],
      [3.912,-5.012,17.015],
      [-0.721,-6.553,17.118],
      [0.736,-3.409,19.757],
    ],
    faces: [
      [6,0,4],
      [5,1,2],
      [0,6,3],
      [1,5,4],
      [6,4,5],
      [8,0,3],
      [0,8,7],
      [1,10,9],
      [9,2,1],
      [4,11,10],
      [10,1,4],
      [9,5,2],
      [5,9,12],
      [12,6,5],
      [6,12,13],
      [0,7,4],
      [11,4,7],
      [8,3,6],
      [6,13,8],
      [7,14,11],
      [14,7,8],
      [14,8,13],
      [12,14,13],
      [10,11,14],
      [12,9,14],
      [10,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.046,-6.666],[4.828,-4.712]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.79,0.72],[4.87,7.12,0.58],[8.02,10.26,0.58],[11.16,13.41,0.58],[14.31,16.55,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.19,
    sill: true,
    ledge: 4.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "spinozastraat-15-amsterdam",
  name: "Spinozastraat 15",
  description: "De gevel aan de waterzijde is circa 6,19 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_03485/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Marnixkade 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169806",
  origin: [120221.26,487591.61],
  groundHeight: 43.568,
  groundSamplePoints: [[-6.217,2.391],[-5.839,3.372],[-6.595,1.409],[-7.197,2.768]],
  groundNapM: 0.578,
  parts: [
  {
    vertices: [
      [-4.197,3.86,-0.55],
      [5.714,0.044,-0.55],
      [4.201,-3.883,-0.55],
      [-5.709,-0.067,-0.55],
      [-1.634,-1.637,-0.55],
      [-0.116,2.288,-0.55],
      [-0.116,2.288,17.736],
      [-4.197,3.86,14.053],
      [5.714,0.044,12.585],
      [-5.709,-0.067,13.968],
      [-1.634,-1.637,17.645],
      [4.201,-3.883,12.491],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.201,3.869],[-5.713,-0.058]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.55,3.43,0.72],[4.32,6.7,0.65],[7.87,10.25,0.65],[11.65,14.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.39,
    sill: false,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-110-amsterdam",
  name: "Marnixkade 110",
  description: "De gevel aan de waterzijde is circa 4,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00076/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

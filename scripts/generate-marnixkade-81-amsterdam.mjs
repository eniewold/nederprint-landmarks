// Marnixkade 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174190",
  origin: [120311.19,487819.35],
  groundHeight: 43.595,
  groundSamplePoints: [[-6.436,2.501],[-5.863,3.955],[-7.008,1.048]],
  groundNapM: 0.605,
  parts: [
  {
    vertices: [
      [-4.03,4.904,-0.55],
      [6.336,0.891,-0.55],
      [4.047,-4.926,-0.55],
      [-6.321,-0.911,-0.55],
      [4.741,1.508,-0.55],
      [2.436,-4.302,-0.55],
      [2.436,-4.302,15.448],
      [4.047,-4.926,12.098],
      [-4.03,4.904,15.42],
      [-6.321,-0.911,15.468],
      [6.336,0.891,12.082],
      [4.741,1.508,15.4],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [8,0,3],
      [3,9,8],
      [6,3,5],
      [3,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,11],
      [11,4,0],
      [6,7,10],
      [10,11,6],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.034,4.914],[-6.325,-0.901]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.38,0.72],[4.57,7.2,0.65],[8.21,10.83,0.65],[11.84,14.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.39,
    sill: false,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-81-amsterdam",
  name: "Marnixkade 81",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00027/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

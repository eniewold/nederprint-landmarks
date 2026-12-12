// Marnixstraat 269 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174916",
  origin: [120269.5,487588.86],
  groundHeight: 43.689,
  groundSamplePoints: [[6.885,-2.721],[6.407,-3.933],[7.362,-1.509],[7.862,-3.105]],
  groundNapM: 0.699,
  parts: [
  {
    vertices: [
      [4.679,-4.66,-0.55],
      [-6.578,-0.197,-0.55],
      [-4.657,4.645,-0.55],
      [6.588,0.189,-0.55],
      [5.712,-2.036,-0.55],
      [-6.496,0.008,-0.55],
      [-5.56,2.368,-0.55],
      [6.588,0.189,13.521],
      [-4.657,4.645,13.424],
      [-5.56,2.368,13.457],
      [-6.496,0.008,13.453],
      [-5.56,2.368,15.805],
      [-6.578,-0.197,13.248],
      [4.679,-4.66,13.231],
      [5.712,-2.036,15.844],
      [-4.44,1.93,14.442],
      [-4.44,1.93,15.809],
      [-5.688,0.301,13.981],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,6],
      [6,4,5],
      [2,8,3],
      [7,3,8],
      [10,6,5],
      [6,10,9],
      [8,2,6],
      [9,11,8],
      [8,6,9],
      [12,5,1],
      [5,12,10],
      [13,1,0],
      [1,13,12],
      [4,14,13],
      [13,0,4],
      [3,7,4],
      [14,4,7],
      [11,9,15],
      [15,16,11],
      [16,15,17],
      [9,10,17],
      [17,15,9],
      [7,8,16],
      [16,14,7],
      [11,16,8],
      [13,14,16],
      [10,12,17],
      [13,16,17],
      [13,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.674,-4.65],[6.583,0.198]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.26,0.72],[4.34,5.98,0.58],[6.88,8.53,0.58],[9.43,11.07,0.58],[11.97,13.62,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.98,
    sill: true,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-269-amsterdam",
  name: "Marnixstraat 269",
  description: "De gevel aan de waterzijde is circa 5,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

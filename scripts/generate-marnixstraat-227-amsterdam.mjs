// Marnixstraat 227 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174109",
  origin: [120337.21,487769.51],
  groundHeight: 44.284,
  groundSamplePoints: [[-4.003,1.653],[-5.305,-1.641],[-2.701,4.948],[-4.98,2.039]],
  groundNapM: 1.294,
  parts: [
  {
    vertices: [
      [0.179,-7.767,-0.55],
      [-5.348,-5.442,-0.55],
      [-0.14,7.735,-0.55],
      [5.347,5.476,-0.55],
      [-3.488,-0.739,-0.55],
      [-2.897,0.756,-0.55],
      [-2.235,2.432,-0.55],
      [5.347,5.476,17.127],
      [-0.14,7.735,12.682],
      [-1.098,0.054,14.107],
      [-1.098,0.054,15.017],
      [-0.975,-0.44,14.327],
      [0.179,-7.767,17.13],
      [-5.348,-5.442,12.64],
      [-2.235,2.432,12.665],
      [-2.897,0.756,15.215],
      [-3.488,-0.739,12.655],
      [-1.43,1.388,13.511],
    ],
    faces: [
      [3,6,2],
      [5,3,0],
      [0,1,4],
      [3,5,6],
      [0,4,5],
      [2,8,3],
      [7,3,8],
      [10,11,9],
      [3,7,0],
      [12,0,7],
      [13,1,0],
      [0,12,13],
      [14,2,6],
      [2,14,8],
      [14,6,5],
      [5,15,14],
      [13,4,1],
      [4,13,16],
      [16,5,4],
      [5,16,15],
      [9,17,10],
      [17,14,15],
      [15,10,17],
      [8,14,17],
      [12,7,11],
      [16,13,11],
      [8,17,7],
      [12,11,13],
      [9,7,17],
      [11,7,9],
      [11,15,16],
      [15,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.143,7.746],[-5.352,-5.432]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.67,3.67,0.576],[4.33,6.31,0.576],[7.21,9.19,0.576],[10.09,12.08,0.576]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.0,
    sill: false,
    ledge: 4.05,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-227-amsterdam",
  name: "Marnixstraat 227 (Amsterdam)",
  description: "Marnixstraat 227 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02177/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

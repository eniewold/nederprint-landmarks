// Marnixstraat 215 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168230",
  origin: [120367.66,487846.51],
  groundHeight: 44.357,
  groundSamplePoints: [[3.099,7.866],[1.711,8.411],[4.487,7.321],[3.482,8.843]],
  groundNapM: 1.367,
  parts: [
  {
    vertices: [
      [0.158,-7.742,-0.55],
      [-5.37,-5.474,-0.55],
      [-0.167,7.689,-0.55],
      [5.386,5.508,-0.55],
      [-3.354,-0.374,-0.55],
      [-2.742,1.175,-0.55],
      [-2.014,3.016,-0.55],
      [5.386,5.508,17.081],
      [-0.167,7.689,12.678],
      [-2.014,3.016,12.636],
      [0.158,-7.742,16.97],
      [-5.37,-5.474,12.56],
      [-1.129,0.571,15.137],
      [-1.129,0.571,13.891],
      [-1.089,1.77,13.603],
      [-2.742,1.175,15.427],
      [-3.354,-0.374,12.606],
      [-1.151,-0.083,14.048],
    ],
    faces: [
      [5,3,0],
      [0,1,4],
      [3,5,6],
      [3,6,2],
      [5,0,4],
      [2,8,3],
      [7,3,8],
      [9,2,6],
      [2,9,8],
      [3,7,10],
      [10,0,3],
      [11,1,0],
      [0,10,11],
      [13,14,12],
      [9,6,5],
      [5,15,9],
      [11,4,1],
      [4,11,16],
      [16,5,4],
      [5,16,15],
      [12,17,13],
      [12,14,15],
      [9,15,14],
      [8,9,14],
      [10,7,17],
      [16,11,17],
      [8,14,7],
      [10,17,11],
      [13,7,14],
      [17,7,13],
      [17,12,15],
      [15,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.171,7.699],[-5.373,-5.463]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.51,0.575],[4.59,6.55,0.575],[7.45,9.42,0.575],[10.32,12.29,0.575]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.93,
    sill: false,
    ledge: 4.03,
  },
  {
    line: [[5.382,5.519],[-0.171,7.699]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.67,0.63],[4.75,6.84,0.58],[7.74,9.83,0.58],[10.73,12.82,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-215-amsterdam",
  name: "Marnixstraat 215 (Amsterdam)",
  description: "Marnixstraat 215 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track15_Sphere_00005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

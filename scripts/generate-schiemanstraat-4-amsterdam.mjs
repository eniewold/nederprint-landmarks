// Schiemanstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171450",
  origin: [120744.51,488816.32],
  groundHeight: 44.372,
  groundSamplePoints: [[-4.493,-10.897],[-3.494,-11.249],[-5.493,-10.545],[-4.842,-11.887]],
  groundNapM: 1.382,
  parts: [
  {
    vertices: [
      [-2.045,-10.324,-0.55],
      [-5.949,-8.908,-0.55],
      [-4.068,-4.276,-0.55],
      [-4.003,-4.302,-0.55],
      [2.314,10.642,-0.55],
      [5.975,9.082,-0.55],
      [-1.572,1.448,-0.55],
      [3.304,10.22,-0.55],
      [2.314,10.642,2.798],
      [-1.572,1.448,2.626],
      [-5.949,-8.908,4.188],
      [-2.045,-10.324,4.176],
      [-4.003,-4.302,4.16],
      [-4.068,-4.276,4.16],
      [-1.572,1.448,4.124],
      [-0.435,0.869,4.121],
      [5.975,9.082,4.057],
      [3.304,10.22,4.064],
    ],
    faces: [
      [3,1,2],
      [6,4,7],
      [6,0,3],
      [1,3,0],
      [5,6,7],
      [0,6,5],
      [9,4,6],
      [4,9,8],
      [11,1,0],
      [1,11,10],
      [2,13,12],
      [12,3,2],
      [13,2,1],
      [1,10,13],
      [9,6,3],
      [9,12,14],
      [12,9,3],
      [14,15,9],
      [5,16,0],
      [11,0,16],
      [4,8,7],
      [17,7,8],
      [7,17,16],
      [16,5,7],
      [17,8,9],
      [9,15,17],
      [10,11,12],
      [12,13,10],
      [15,14,12],
      [16,17,15],
      [12,11,15],
      [16,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.044,-8.92],[-2.046,-10.327]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.5,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 4.14,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.974,9.079],[2.312,10.639]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.15,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "schiemanstraat-4-amsterdam",
  name: "Schiemanstraat 4 (Amsterdam)",
  description: "Schiemanstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00964/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004480?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Elandsgracht 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173857",
  origin: [120600.66,487011.48],
  groundHeight: 43.802,
  groundSamplePoints: [[-2.589,4.902],[-1.677,5.382],[-3.501,4.421],[-3.078,5.831]],
  groundNapM: 0.812,
  parts: [
  {
    vertices: [
      [-0.134,4.684,-0.55],
      [3.79,-2.72,-0.55],
      [0.144,-4.65,-0.55],
      [-3.783,2.762,-0.55],
      [1.361,-4.006,-0.55],
      [2.622,-0.518,-0.55],
      [-0.635,-3.182,-0.55],
      [2.622,-0.518,15.7],
      [2.622,-0.518,2.808],
      [-0.134,4.684,15.464],
      [3.79,-2.72,2.419],
      [-3.783,2.762,15.492],
      [-0.635,-3.182,13.443],
      [-0.635,-3.182,15.763],
      [0.853,-1.965,13.441],
      [0.853,-1.965,15.734],
      [1.361,-4.006,2.401],
      [0.144,-4.65,13.512],
      [1.361,-4.006,13.522],
      [0.853,-1.965,2.723],
    ],
    faces: [
      [5,6,3],
      [3,0,5],
      [5,1,4],
      [6,4,2],
      [6,5,4],
      [0,9,8],
      [8,5,0],
      [7,8,9],
      [5,8,10],
      [10,1,5],
      [12,3,6],
      [12,13,11],
      [3,12,11],
      [15,12,14],
      [12,15,13],
      [3,11,9],
      [9,0,3],
      [16,4,1],
      [1,10,16],
      [16,2,4],
      [16,18,17],
      [2,16,17],
      [12,6,2],
      [2,17,12],
      [14,19,8],
      [14,7,15],
      [7,14,8],
      [19,14,18],
      [18,16,19],
      [10,8,19],
      [19,16,10],
      [11,13,15],
      [7,9,15],
      [11,15,9],
      [12,17,18],
      [18,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.135,4.668],[-3.785,2.746]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.35,0.72],[4.43,6.35,0.58],[7.25,9.17,0.58],[10.07,11.99,0.58],[12.89,14.81,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.45,
    sill: true,
    ledge: 3.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-3-amsterdam",
  name: "Elandsgracht 3 (Amsterdam)",
  description: "Elandsgracht 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00136/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

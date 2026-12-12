// Mezquitalaan 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066172",
  origin: [117196.19,487012.01],
  groundHeight: 42.335,
  groundSamplePoints: [[-6.685,1.698],[-6.36,2.931],[-7.01,0.465],[-7.7,1.966]],
  groundNapM: -0.655,
  parts: [
  {
    vertices: [
      [1.97,2.053,-0.55],
      [2.069,2.423,-0.55],
      [5.954,1.387,-0.55],
      [4.556,-3.91,-0.55],
      [-6.029,-1.1,-0.55],
      [-5.878,-0.529,-0.55],
      [-5.976,-0.503,-0.55],
      [-5.542,1.139,-0.55],
      [-5.446,1.115,-0.55],
      [-4.728,3.832,-0.55],
      [2.069,2.423,8.644],
      [1.97,2.053,8.63],
      [5.954,1.387,8.682],
      [-4.728,3.832,8.565],
      [-5.446,1.115,8.46],
      [-5.542,1.139,8.459],
      [-5.976,-0.503,8.395],
      [-6.029,-1.1,8.374],
      [4.556,-3.91,8.477],
      [-5.878,-0.529,8.396],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [5,6,7],
      [8,9,0],
      [3,0,2],
      [5,7,8],
      [0,4,5],
      [5,8,0],
      [11,1,0],
      [1,11,10],
      [1,10,2],
      [12,2,10],
      [9,13,0],
      [11,0,13],
      [14,9,8],
      [9,14,13],
      [7,15,8],
      [14,8,15],
      [16,7,6],
      [7,16,15],
      [17,4,3],
      [3,18,17],
      [17,5,4],
      [5,17,19],
      [16,6,5],
      [5,19,16],
      [2,12,18],
      [18,3,2],
      [19,17,11],
      [15,16,19],
      [11,13,14],
      [12,10,11],
      [14,19,11],
      [14,15,19],
      [12,11,18],
      [18,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.729,3.82],[-6.03,-1.112]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.25,0.65],[6.26,7.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.38,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-23-amsterdam",
  name: "Mezquitalaan 23",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00908/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

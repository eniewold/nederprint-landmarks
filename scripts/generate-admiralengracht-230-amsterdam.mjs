// Admiralengracht 230 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012112210",
  origin: [118853.84,487400.95],
  groundHeight: 43.527,
  groundSamplePoints: [[-6.666,-1.204],[-6.389,-2.744],[-6.943,0.337],[-7.699,-1.389]],
  groundNapM: 0.537,
  parts: [
  {
    vertices: [
      [5.897,-2.133,-0.55],
      [-4.782,-4.053,-0.55],
      [-5.89,2.107,-0.55],
      [4.789,4.028,-0.55],
      [1.374,3.414,-0.55],
      [2.867,-2.678,-0.55],
      [-3.165,2.598,-0.55],
      [-0.895,3.006,-0.55],
      [0.24,-3.149,-0.55],
      [-2.059,-3.564,-0.55],
      [4.789,4.028,12.243],
      [1.374,3.414,12.362],
      [-3.165,2.598,17.355],
      [-5.89,2.107,14.16],
      [5.897,-2.133,12.252],
      [-4.782,-4.053,14.167],
      [2.867,-2.678,12.358],
      [1.374,3.414,14.598],
      [-0.895,3.006,14.742],
      [2.867,-2.678,14.545],
      [0.24,-3.149,14.711],
      [-2.059,-3.564,17.358],
    ],
    faces: [
      [9,6,7],
      [5,4,3],
      [3,0,5],
      [2,9,1],
      [9,2,6],
      [8,4,5],
      [9,7,8],
      [4,8,7],
      [4,11,10],
      [10,3,4],
      [2,13,6],
      [12,6,13],
      [3,10,0],
      [14,0,10],
      [13,2,1],
      [1,15,13],
      [14,5,0],
      [5,14,16],
      [7,18,11],
      [11,4,7],
      [17,11,18],
      [6,12,18],
      [18,7,6],
      [11,17,19],
      [19,16,11],
      [16,8,5],
      [16,19,20],
      [8,16,20],
      [20,9,8],
      [9,20,21],
      [15,1,9],
      [9,21,15],
      [14,10,16],
      [11,16,10],
      [19,17,20],
      [18,20,17],
      [18,12,20],
      [21,20,12],
      [13,21,12],
      [21,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.891,2.116],[-4.783,-4.045]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.75,0.65],[6.76,8.53,0.65],[9.54,11.31,0.65],[12.32,14.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.73,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-230-amsterdam",
  name: "Admiralengracht 230",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00233/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

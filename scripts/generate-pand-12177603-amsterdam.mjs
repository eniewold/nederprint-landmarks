// Pand 12177603 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177603",
  origin: [120968.41,486776.62],
  groundHeight: 44.36,
  groundSamplePoints: [[1.053,-2.363],[-0.859,-3.995],[2.965,-0.73],[1.735,-3.161]],
  groundNapM: 1.37,
  parts: [
  {
    vertices: [
      [2.742,3.875,-0.55],
      [4.0,1.914,-0.55],
      [-3.649,-4.617,-0.55],
      [-4.582,-2.975,-0.55],
      [-2.215,-1.431,-0.55],
      [-0.248,-0.046,-0.55],
      [-1.276,1.488,-0.55],
      [-0.813,1.763,-0.55],
      [-1.131,1.27,-0.55],
      [2.742,3.875,2.463],
      [-0.813,1.763,2.121],
      [-0.673,1.527,6.805],
      [-0.673,1.527,2.248],
      [-0.813,1.763,6.794],
      [-1.276,1.488,7.447],
      [-0.248,-0.046,2.943],
      [-2.215,-1.431,2.832],
      [4.0,1.914,3.555],
      [-4.582,-2.975,2.653],
      [-3.649,-4.617,3.529],
      [-1.131,1.27,2.199],
      [-1.131,1.27,7.44],
    ],
    faces: [
      [7,0,1],
      [4,2,3],
      [7,8,6],
      [5,7,1],
      [5,2,4],
      [7,5,8],
      [2,5,1],
      [7,10,0],
      [9,0,10],
      [10,13,12],
      [11,12,13],
      [6,14,10],
      [10,7,6],
      [13,10,14],
      [4,16,5],
      [15,5,16],
      [0,9,1],
      [17,1,9],
      [3,18,4],
      [16,4,18],
      [18,3,2],
      [2,19,18],
      [19,2,1],
      [1,17,19],
      [20,6,8],
      [20,21,14],
      [6,20,14],
      [20,8,5],
      [5,15,20],
      [11,20,12],
      [20,11,21],
      [9,10,12],
      [19,17,15],
      [16,18,19],
      [12,20,15],
      [15,16,19],
      [9,12,17],
      [15,17,12],
      [13,14,11],
      [21,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.648,-4.601],[4.001,1.929]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.73,0.59]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177603-amsterdam",
  name: "Pand 12177603 (Amsterdam)",
  description: "Pand 12177603 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

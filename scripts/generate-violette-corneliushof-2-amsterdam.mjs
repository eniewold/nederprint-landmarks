// Violette Corneliushof 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248115",
  origin: [128793.6,485367.07],
  groundHeight: 44.532,
  groundSamplePoints: [[-5.358,1.022],[1.8,-5.078]],
  groundNapM: 1.542,
  parts: [
  {
    vertices: [
      [1.039,6.248,-0.55],
      [6.087,1.83,-0.55],
      [-0.981,-6.195,-0.55],
      [-6.14,-1.914,-0.55],
      [-1.566,-5.71,-0.55],
      [-5.462,-1.143,-0.55],
      [6.087,1.83,9.05],
      [1.039,6.248,9.17],
      [-5.462,-1.143,9.039],
      [-1.444,-5.578,2.71],
      [-1.444,-5.578,8.923],
      [-5.07,-1.576,9.028],
      [-5.462,-1.143,9.71],
      [-0.981,-6.195,8.908],
      [-6.14,-1.914,9.706],
      [-1.566,-5.71,2.714],
      [-1.566,-5.71,8.921],
    ],
    faces: [
      [4,1,2],
      [5,4,3],
      [1,5,0],
      [5,1,4],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,10,11],
      [12,11,8],
      [1,6,13],
      [13,2,1],
      [8,5,3],
      [8,14,12],
      [14,8,3],
      [15,3,4],
      [3,15,14],
      [10,9,15],
      [15,16,10],
      [15,4,2],
      [15,13,16],
      [13,15,2],
      [12,14,11],
      [15,9,11],
      [15,11,14],
      [8,11,7],
      [6,7,11],
      [16,13,10],
      [10,6,11],
      [6,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.139,-1.91],[-0.98,-6.192]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.58,0.65],[6.59,8.24,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.88,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-2-amsterdam",
  name: "Violette Corneliushof 2",
  description: "De gevel aan de waterzijde is circa 6,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000612/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

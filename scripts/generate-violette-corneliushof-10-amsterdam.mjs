// Violette Corneliushof 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248123",
  origin: [128716.95,485432.62],
  groundHeight: 43.629,
  groundSamplePoints: [[-5.836,0.552],[-6.625,1.245]],
  groundNapM: 0.639,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.9,7.311,-0.55],
      [6.923,2.907,-0.55],
      [6.584,2.558,-0.55],
      [6.692,2.466,-0.55],
      [0.241,-4.891,-0.55],
      [-1.762,-7.3,-0.55],
      [-7.062,-2.894,-0.55],
      [-7.062,-2.894,10.058],
      [-1.762,-7.3,9.944],
      [0.241,-4.891,9.944],
      [1.9,7.311,10.049],
      [6.584,2.558,9.94],
      [6.923,2.907,9.939],
      [6.692,2.466,9.938],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [4,0,2],
      [0,4,6],
      [8,6,5],
      [6,8,7],
      [4,9,8],
      [8,5,4],
      [10,0,6],
      [6,7,10],
      [1,12,2],
      [11,2,12],
      [2,11,13],
      [13,3,2],
      [3,13,4],
      [9,4,13],
      [0,10,12],
      [12,1,0],
      [9,13,11],
      [7,8,9],
      [12,10,11],
      [7,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.062,-2.89],[-1.761,-7.297]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.28,0.65],[7.29,9.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.92,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-10-amsterdam",
  name: "Violette Corneliushof 10",
  description: "De gevel aan de waterzijde is circa 6,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000602/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

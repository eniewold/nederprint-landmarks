// Stettineiland 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247617",
  origin: [120457.84,489735.99],
  groundHeight: 42.764,
  groundSamplePoints: [[2.737,2.273],[3.544,2.945]],
  groundNapM: -0.226,
  parts: [
  {
    vertices: [
      [5.272,-2.879,-0.55],
      [1.86,-5.701,-0.55],
      [-5.276,2.874,-0.55],
      [-1.874,5.705,-0.55],
      [3.176,-0.362,-0.55],
      [-0.114,-3.329,-0.55],
      [0.614,2.716,-0.55],
      [-2.761,-0.149,-0.55],
      [-1.874,5.705,10.025],
      [-5.276,2.874,9.946],
      [0.614,2.716,13.572],
      [-2.761,-0.149,13.532],
      [3.176,-0.362,10.038],
      [3.176,-0.362,8.115],
      [1.86,-5.701,7.842],
      [5.272,-2.879,8.252],
      [-0.114,-3.329,7.712],
      [-0.114,-3.329,9.881],
    ],
    faces: [
      [2,3,6],
      [5,0,1],
      [6,7,2],
      [7,6,4],
      [0,5,4],
      [7,4,5],
      [2,9,3],
      [8,3,9],
      [3,8,6],
      [10,6,8],
      [9,2,7],
      [7,11,9],
      [6,10,13],
      [13,4,6],
      [12,13,10],
      [14,1,0],
      [0,15,14],
      [16,5,1],
      [1,14,16],
      [16,7,5],
      [16,17,11],
      [7,16,11],
      [17,16,13],
      [13,12,17],
      [4,13,0],
      [15,0,13],
      [8,9,10],
      [11,10,9],
      [10,11,12],
      [17,12,11],
      [16,14,15],
      [15,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.874,5.702],[-5.276,2.87]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.45,6.6,0.65],[7.61,9.77,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.41,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-65-amsterdam",
  name: "Stettineiland 65",
  description: "De gevel aan de waterzijde is circa 4,43 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/04/16/TMX7316010203-001129/pano_0001_001109/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

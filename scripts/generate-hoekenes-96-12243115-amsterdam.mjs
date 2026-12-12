// Hoekenes 96 · pand 243115 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243115",
  origin: [115199.42,485055.74],
  groundHeight: 42.434,
  groundSamplePoints: [[-3.48,-1.043],[-3.081,-2.272],[-3.879,0.186],[-4.479,-1.367]],
  groundNapM: -0.556,
  parts: [
  {
    vertices: [
      [2.917,-1.718,-0.55],
      [-1.398,-3.096,-0.55],
      [-2.995,1.82,-0.55],
      [-1.881,2.183,-0.55],
      [-1.71,1.66,-0.55],
      [-0.432,2.075,-0.55],
      [-0.603,2.6,-0.55],
      [1.313,3.222,-0.55],
      [-1.398,-3.096,2.892],
      [2.917,-1.718,2.904],
      [-0.603,2.6,2.9],
      [-0.432,2.075,2.9],
      [1.313,3.222,2.906],
      [-1.71,1.66,2.897],
      [-1.881,2.183,2.897],
      [-2.995,1.82,2.894],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [8,1,0],
      [0,9,8],
      [5,10,6],
      [10,5,11],
      [6,10,7],
      [12,7,10],
      [7,12,9],
      [9,0,7],
      [4,13,5],
      [11,5,13],
      [14,13,3],
      [4,3,13],
      [2,15,3],
      [14,3,15],
      [8,2,1],
      [2,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.994,1.832],[-1.398,-3.085]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.21,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-96-12243115-amsterdam",
  name: "Hoekenes 96 · pand 243115",
  description: "De gevel aan de waterzijde is circa 5,17 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000274/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

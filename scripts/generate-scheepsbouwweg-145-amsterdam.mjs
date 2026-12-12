// Scheepsbouwweg 145 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249152",
  origin: [121803.38,491089.33],
  groundHeight: 44.222,
  groundSamplePoints: [[7.583,-2.081],[7.284,-3.162],[7.883,-0.999],[6.572,-1.801]],
  groundNapM: 1.232,
  parts: [
  {
    vertices: [
      [-4.533,3.672,-0.55],
      [5.869,0.737,-0.55],
      [4.673,-3.587,-0.55],
      [-3.419,-1.349,-0.55],
      [-3.489,-1.576,-0.55],
      [-5.824,-0.932,-0.55],
      [-3.251,-1.395,-0.55],
      [-2.14,2.997,-0.55],
      [-2.14,2.997,6.91],
      [-2.14,2.997,3.603],
      [-3.251,-1.395,3.637],
      [-3.251,-1.395,6.961],
      [-3.419,-1.349,3.639],
      [-5.824,-0.932,3.665],
      [-3.489,-1.576,3.641],
      [5.869,0.737,7.021],
      [-4.533,3.672,3.627],
      [4.673,-3.587,7.069],
    ],
    faces: [
      [1,2,6],
      [3,4,5],
      [3,0,7],
      [7,1,6],
      [0,3,5],
      [7,6,3],
      [8,9,10],
      [10,11,8],
      [10,3,6],
      [3,10,12],
      [14,5,4],
      [5,14,13],
      [3,12,4],
      [14,4,12],
      [9,8,15],
      [1,7,9],
      [9,15,1],
      [16,0,5],
      [5,13,16],
      [10,6,2],
      [10,17,11],
      [17,10,2],
      [1,15,2],
      [17,2,15],
      [0,16,9],
      [9,7,0],
      [8,11,15],
      [17,15,11],
      [12,10,9],
      [13,14,12],
      [9,16,12],
      [13,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.672,-3.603],[5.869,0.722]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.99,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-145-amsterdam",
  name: "Scheepsbouwweg 145",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00402/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

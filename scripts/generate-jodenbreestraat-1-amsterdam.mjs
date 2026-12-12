// Jodenbreestraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182908",
  origin: [121934.64,486997.79],
  groundHeight: 45.152,
  groundSamplePoints: [[-4.527,0.766],[-5.291,1.486],[-2.762,2.636],[-0.998,4.506]],
  groundNapM: 2.162,
  parts: [
  {
    vertices: [
      [-4.65,-2.122,-0.55],
      [-4.961,-1.66,-0.55],
      [1.749,5.45,-0.55],
      [5.308,2.029,-0.55],
      [-1.75,-5.451,-0.55],
      [-4.917,-2.408,-0.55],
      [3.952,3.333,-0.55],
      [-3.139,-4.117,-0.55],
      [-1.75,-5.451,6.579],
      [5.308,2.029,6.558],
      [3.952,3.333,9.727],
      [1.749,5.45,5.505],
      [-4.961,-1.66,5.652],
      [-4.917,-2.408,6.413],
      [-3.139,-4.117,9.821],
      [-4.65,-2.122,6.404],
    ],
    faces: [
      [0,1,2],
      [7,6,3],
      [3,4,7],
      [7,5,0],
      [6,0,2],
      [6,7,0],
      [3,9,4],
      [8,4,9],
      [2,11,6],
      [10,6,11],
      [6,10,9],
      [9,3,6],
      [11,2,1],
      [1,12,11],
      [13,5,7],
      [7,14,13],
      [8,7,4],
      [7,8,14],
      [12,1,0],
      [0,15,12],
      [15,0,5],
      [5,13,15],
      [8,9,14],
      [10,14,9],
      [11,12,15],
      [14,10,15],
      [15,13,14],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.749,5.449],[-5.31,-2.031]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.24,0.72],[4.32,5.59,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 6.23,
    sill: true,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "jodenbreestraat-1-amsterdam",
  name: "Jodenbreestraat 1",
  description: "De gevel aan de waterzijde is circa 10,28 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000706/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

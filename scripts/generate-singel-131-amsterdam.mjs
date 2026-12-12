// Singel 131 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180268",
  origin: [121178.22,487589.53],
  groundHeight: 43.69,
  groundSamplePoints: [[-5.059,2.354],[-5.551,1.594],[-4.566,3.114],[-5.94,2.925]],
  groundNapM: 0.7,
  parts: [
  {
    vertices: [
      [-4.592,-0.042,-0.55],
      [-4.19,0.796,-0.55],
      [-4.392,0.883,-0.55],
      [-2.939,3.126,-0.55],
      [4.831,-0.161,-0.55],
      [3.171,-3.144,-0.55],
      [3.171,-3.144,8.379],
      [4.831,-0.161,8.512],
      [-2.939,3.126,8.457],
      [-4.392,0.883,8.353],
      [-4.19,0.796,8.354],
      [-4.592,-0.042,8.318],
    ],
    faces: [
      [1,2,3],
      [3,4,5],
      [5,0,1],
      [1,3,5],
      [4,7,6],
      [6,5,4],
      [3,8,4],
      [7,4,8],
      [9,3,2],
      [3,9,8],
      [9,2,1],
      [1,10,9],
      [11,0,5],
      [5,6,11],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,8],
      [10,11,6],
      [6,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.941,3.14],[-4.911,0.1]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.16,0.72],[4.19,5.59,0.58],[6.24,7.64,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.31,
    sill: true,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-131-amsterdam",
  name: "Singel 131",
  description: "De gevel aan de waterzijde is circa 3,62 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00368/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

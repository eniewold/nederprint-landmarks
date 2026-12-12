// Keizersgracht 95 · pand 167704 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167704",
  origin: [121029.14,487847.96],
  groundHeight: 44.551,
  groundSamplePoints: [[-3.024,1.732],[-3.909,0.186],[-2.14,3.279],[-3.936,2.253]],
  groundNapM: 1.561,
  parts: [
  {
    vertices: [
      [-2.036,-2.94,-0.55],
      [-1.896,-2.711,-0.55],
      [-3.34,-2.186,-0.55],
      [-3.621,-2.024,-0.55],
      [-3.121,-1.103,-0.55],
      [-0.084,4.161,-0.55],
      [3.615,2.127,-0.55],
      [0.117,-4.184,-0.55],
      [1.712,3.174,-0.55],
      [-3.621,-2.024,9.672],
      [-3.34,-2.186,10.226],
      [-1.896,-2.711,12.805],
      [-3.121,-1.103,9.58],
      [-0.084,4.161,9.314],
      [1.712,3.174,12.821],
      [3.615,2.127,9.478],
      [-2.036,-2.94,12.804],
      [0.117,-4.184,8.971],
    ],
    faces: [
      [1,7,0],
      [4,2,3],
      [8,4,5],
      [1,8,6],
      [7,1,6],
      [4,1,2],
      [4,8,1],
      [9,3,2],
      [2,10,9],
      [10,2,1],
      [1,11,10],
      [12,4,3],
      [3,9,12],
      [13,5,4],
      [4,12,13],
      [5,13,8],
      [14,8,13],
      [8,14,15],
      [15,6,8],
      [16,1,0],
      [1,16,11],
      [17,0,7],
      [0,17,16],
      [6,15,17],
      [17,7,6],
      [14,13,12],
      [12,9,10],
      [12,11,14],
      [11,12,10],
      [11,16,17],
      [15,14,11],
      [11,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.084,4.155],[-3.621,-2.031]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.42,0.72],[4.5,6.46,0.58],[7.36,9.32,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.24,
    sill: true,
    ledge: 4.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-95-12167704-amsterdam",
  name: "Keizersgracht 95 · pand 167704",
  description: "De gevel aan de waterzijde is circa 7,13 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01722/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

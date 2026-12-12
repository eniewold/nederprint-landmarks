// Herengracht 302 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176661",
  origin: [120895.8,487042.39],
  groundHeight: 44.319,
  groundSamplePoints: [[8.889,-0.486],[8.962,0.537],[8.816,-1.509],[9.936,-0.561]],
  groundNapM: 1.329,
  parts: [
  {
    vertices: [
      [7.396,-2.42,-0.55],
      [-8.416,-1.393,-0.55],
      [-8.213,1.761,-0.55],
      [-3.966,1.484,-0.55],
      [-3.905,2.424,-0.55],
      [7.688,1.672,-0.55],
      [-4.469,1.517,-0.55],
      [-3.336,-1.723,-0.55],
      [-3.243,1.012,17.691],
      [-3.243,1.012,11.194],
      [-3.336,-1.723,11.052],
      [-3.336,-1.723,17.671],
      [-4.541,1.252,17.707],
      [-4.541,1.252,11.125],
      [-3.905,2.424,17.708],
      [-3.966,1.484,17.702],
      [7.396,-2.42,17.547],
      [7.688,1.672,17.575],
      [-4.469,1.517,17.708],
      [-4.469,1.517,11.142],
      [-8.213,1.761,10.92],
      [-8.416,-1.393,10.75],
    ],
    faces: [
      [3,4,5],
      [5,0,7],
      [6,1,2],
      [7,6,3],
      [3,5,7],
      [6,7,1],
      [11,9,10],
      [9,11,8],
      [12,13,9],
      [9,8,12],
      [15,4,3],
      [4,15,14],
      [5,17,16],
      [16,0,5],
      [4,14,17],
      [17,5,4],
      [12,19,13],
      [19,12,18],
      [2,20,6],
      [19,6,20],
      [21,1,7],
      [7,10,21],
      [21,2,1],
      [2,21,20],
      [10,7,0],
      [10,16,11],
      [16,10,0],
      [19,18,15],
      [3,6,19],
      [19,15,3],
      [13,19,20],
      [10,9,13],
      [20,21,13],
      [10,13,21],
      [17,14,8],
      [11,16,8],
      [18,12,15],
      [17,8,16],
      [8,15,12],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.396,-2.436],[7.688,1.656]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.87,0.72],[4.95,7.26,0.58],[8.16,10.47,0.58],[11.37,13.67,0.58],[14.57,16.88,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.52,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-302-amsterdam",
  name: "Herengracht 302",
  description: "De gevel aan de waterzijde is circa 4,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01702/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

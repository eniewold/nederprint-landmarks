// Herengracht 298 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176728",
  origin: [120899.13,487058.64],
  groundHeight: 44.388,
  groundSamplePoints: [[6.611,-0.44],[6.533,-1.552],[6.689,0.673],[7.659,-0.513]],
  groundNapM: 1.398,
  parts: [
  {
    vertices: [
      [-5.109,2.592,-0.55],
      [5.42,1.896,-0.55],
      [5.109,-2.556,-0.55],
      [-5.404,-1.863,-0.55],
      [5.297,0.135,-0.55],
      [5.166,-1.752,-0.55],
      [-5.369,-1.334,-0.55],
      [-5.237,0.658,-0.55],
      [5.297,0.135,16.435],
      [5.42,1.896,15.908],
      [5.166,-1.752,16.086],
      [5.166,-1.752,14.261],
      [-5.369,-1.334,16.159],
      [-5.369,-1.334,14.23],
      [5.109,-2.556,14.24],
      [-5.109,2.592,15.95],
      [-5.237,0.658,16.528],
      [-5.404,-1.863,14.216],
    ],
    faces: [
      [0,1,4],
      [6,5,2],
      [2,3,6],
      [7,0,4],
      [7,5,6],
      [5,7,4],
      [1,9,4],
      [8,4,9],
      [4,8,11],
      [11,5,4],
      [10,11,8],
      [10,13,11],
      [13,10,12],
      [5,11,14],
      [14,2,5],
      [15,0,7],
      [7,16,15],
      [17,6,3],
      [6,17,13],
      [0,15,9],
      [9,1,0],
      [17,3,2],
      [2,14,17],
      [13,7,6],
      [13,12,16],
      [7,13,16],
      [16,8,15],
      [9,15,8],
      [11,13,14],
      [17,14,13],
      [10,8,16],
      [16,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.109,-2.571],[5.42,1.88]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.6,0.58],[7.5,9.52,0.58],[10.42,12.45,0.58],[13.35,15.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.01,
    sill: true,
    ledge: 4.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-298-amsterdam",
  name: "Herengracht 298",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01688/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

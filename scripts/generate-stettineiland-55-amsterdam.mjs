// Stettineiland 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247622",
  origin: [120432.25,489714.61],
  groundHeight: 42.771,
  groundSamplePoints: [[-2.886,-2.404],[3.684,3.079]],
  groundNapM: -0.219,
  parts: [
  {
    vertices: [
      [-5.42,2.749,-0.55],
      [-1.733,5.832,-0.55],
      [5.413,-2.741,-0.55],
      [1.723,-5.822,-0.55],
      [-0.115,-3.616,-0.55],
      [3.234,-0.127,-0.55],
      [-2.913,-0.259,-0.55],
      [0.779,2.818,-0.55],
      [0.779,2.818,13.553],
      [-1.733,5.832,9.95],
      [3.234,-0.127,10.164],
      [3.234,-0.127,7.911],
      [-2.913,-0.259,13.544],
      [-0.115,-3.616,7.885],
      [-0.115,-3.616,9.683],
      [-5.42,2.749,9.948],
      [1.723,-5.822,7.957],
      [5.413,-2.741,7.997],
    ],
    faces: [
      [4,2,3],
      [7,6,0],
      [0,1,7],
      [2,4,5],
      [5,6,7],
      [6,5,4],
      [1,9,7],
      [8,7,9],
      [7,8,11],
      [11,5,7],
      [10,11,8],
      [13,6,4],
      [13,14,12],
      [6,13,12],
      [11,10,14],
      [14,13,11],
      [15,0,6],
      [6,12,15],
      [0,15,1],
      [9,1,15],
      [16,3,2],
      [2,17,16],
      [13,4,3],
      [3,16,13],
      [5,11,2],
      [17,2,11],
      [14,10,12],
      [8,12,10],
      [12,8,15],
      [9,15,8],
      [13,16,17],
      [17,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.733,5.829],[-5.42,2.746]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.4,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-55-amsterdam",
  name: "Stettineiland 55",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00943/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

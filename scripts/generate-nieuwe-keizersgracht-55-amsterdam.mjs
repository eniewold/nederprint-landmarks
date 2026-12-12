// Nieuwe Keizersgracht 55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183068",
  origin: [122303.26,486541.02],
  groundHeight: 43.555,
  groundSamplePoints: [[2.055,-7.102],[1.134,-7.388],[2.977,-6.816],[2.366,-8.105]],
  groundNapM: 0.565,
  parts: [
  {
    vertices: [
      [3.501,-5.227,-0.55],
      [-0.186,-6.37,-0.55],
      [-3.307,3.978,-0.55],
      [-1.477,4.531,-0.55],
      [-2.149,6.765,-0.55],
      [-0.283,7.327,-0.55],
      [1.831,-5.744,-0.55],
      [-1.511,4.646,-0.55],
      [-2.149,6.765,14.565],
      [-1.511,4.646,14.022],
      [-1.511,4.646,14.594],
      [3.501,-5.227,11.406],
      [-0.283,7.327,11.238],
      [-1.477,4.531,14.023],
      [-3.307,3.978,10.806],
      [-0.186,-6.37,10.836],
      [-1.359,4.725,14.306],
      [1.831,-5.744,14.388],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [3,0,6],
      [1,3,6],
      [3,7,5],
      [0,3,5],
      [9,4,7],
      [9,10,8],
      [4,9,8],
      [5,12,0],
      [11,0,12],
      [4,8,12],
      [12,5,4],
      [2,14,3],
      [13,3,14],
      [9,7,3],
      [3,13,9],
      [14,2,1],
      [1,15,14],
      [10,9,16],
      [15,1,6],
      [6,17,15],
      [11,6,0],
      [6,11,17],
      [13,16,9],
      [17,14,15],
      [16,13,17],
      [14,17,13],
      [8,10,16],
      [11,12,16],
      [16,17,11],
      [8,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.188,-6.384],[3.499,-5.241]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.57,0.72],[4.65,6.46,0.58],[7.36,9.17,0.58],[10.07,11.88,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.24,
    sill: true,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-55-amsterdam",
  name: "Nieuwe Keizersgracht 55",
  description: "De gevel aan de waterzijde is circa 3,86 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02828/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Marnixkade 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173741",
  origin: [120564.65,488458.35],
  groundHeight: 43.386,
  groundSamplePoints: [[-7.413,2.909],[-7.944,1.56],[-6.882,4.258],[-8.39,3.293]],
  groundNapM: 0.396,
  parts: [
  {
    vertices: [
      [-5.095,5.112,-0.55],
      [7.208,0.279,-0.55],
      [5.088,-5.118,-0.55],
      [-7.22,-0.283,-0.55],
      [-1.541,3.716,-0.55],
      [3.657,1.674,-0.55],
      [6.14,0.699,-0.55],
      [5.399,-4.328,-0.55],
      [1.542,-3.725,-0.55],
      [-3.676,-1.675,-0.55],
      [-3.676,-1.675,17.62],
      [1.542,-3.725,17.58],
      [5.399,-4.328,13.275],
      [5.399,-4.328,14.676],
      [4.324,-4.093,14.502],
      [-5.095,5.112,13.52],
      [-7.22,-0.283,13.541],
      [5.088,-5.118,13.277],
      [7.208,0.279,14.74],
      [6.14,0.699,14.558],
      [3.657,1.674,17.571],
      [-1.541,3.716,17.611],
    ],
    faces: [
      [8,4,5],
      [7,6,1],
      [8,7,2],
      [4,8,9],
      [9,3,0],
      [8,5,6],
      [6,7,8],
      [4,9,0],
      [11,9,8],
      [9,11,10],
      [12,13,14],
      [15,0,3],
      [3,16,15],
      [17,8,2],
      [8,17,11],
      [7,12,2],
      [17,2,12],
      [1,18,12],
      [12,7,1],
      [13,12,18],
      [6,19,1],
      [18,1,19],
      [5,20,19],
      [19,6,5],
      [16,3,9],
      [9,10,16],
      [4,21,20],
      [20,5,4],
      [0,15,4],
      [21,4,15],
      [17,12,14],
      [19,20,11],
      [11,17,14],
      [14,19,11],
      [13,18,19],
      [19,14,13],
      [11,20,21],
      [21,10,11],
      [16,10,15],
      [21,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.095,5.112],[-7.219,-0.284]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.4,3.72,0.72],[4.66,6.88,0.58],[7.78,10.01,0.58],[10.91,13.13,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.05,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-16-amsterdam",
  name: "Marnixkade 16",
  description: "De gevel aan de waterzijde is circa 5,8 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02212/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

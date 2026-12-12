// Lijnbaansgracht 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174840",
  origin: [120332.16,487644.76],
  groundHeight: 43.399,
  groundSamplePoints: [[-5.324,2.068],[-4.907,3.143],[-5.742,0.993],[-6.303,2.448]],
  groundNapM: 0.409,
  parts: [
  {
    vertices: [
      [-3.227,3.718,-0.55],
      [4.912,0.56,-0.55],
      [3.243,-3.74,-0.55],
      [-4.897,-0.581,-0.55],
      [-4.623,0.123,-0.55],
      [-3.428,3.201,-0.55],
      [4.038,-1.691,-0.55],
      [-4.623,0.123,9.587],
      [-4.897,-0.581,8.472],
      [-3.227,3.718,8.791],
      [-3.428,3.201,9.562],
      [4.912,0.56,8.673],
      [3.243,-3.74,8.781],
      [4.038,-1.691,12.021],
      [-2.244,0.871,11.952],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [4,2,3],
      [5,6,4],
      [2,4,6],
      [8,4,3],
      [4,8,7],
      [9,0,5],
      [5,10,9],
      [0,9,11],
      [11,1,0],
      [8,3,2],
      [2,12,8],
      [10,5,4],
      [4,7,10],
      [6,13,12],
      [12,2,6],
      [1,11,6],
      [13,6,11],
      [10,7,14],
      [12,13,14],
      [12,7,8],
      [7,12,14],
      [10,14,9],
      [11,9,14],
      [13,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.231,3.729],[-4.901,-0.571]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.18,0.58],[7.08,8.82,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.46,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-86-amsterdam",
  name: "Lijnbaansgracht 86",
  description: "De gevel aan de waterzijde is circa 4,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00793/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

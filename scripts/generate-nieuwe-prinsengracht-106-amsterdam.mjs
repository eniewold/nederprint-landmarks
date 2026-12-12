// Nieuwe Prinsengracht 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181187",
  origin: [122490.84,486324.95],
  groundHeight: 44.037,
  groundSamplePoints: [[-2.399,8.17],[-3.596,7.818],[-1.201,8.522],[-2.695,9.177]],
  groundNapM: 1.047,
  parts: [
  {
    vertices: [
      [-4.416,6.173,-0.55],
      [0.373,7.582,-0.55],
      [4.412,-6.176,-0.55],
      [-0.379,-7.58,-0.55],
      [0.373,7.582,19.141],
      [-4.416,6.173,19.118],
      [4.412,-6.176,18.126],
      [-0.379,-7.58,18.102],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.377,7.58],[-4.412,6.17]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.48,0.72],[4.56,6.61,0.58],[7.51,9.56,0.58],[10.46,12.52,0.58],[13.42,15.47,0.58],[16.37,18.42,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 19.06,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-106-amsterdam",
  name: "Nieuwe Prinsengracht 106",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02527/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Prinsengracht 809 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177625",
  origin: [121023.67,486225.33],
  groundHeight: 44.113,
  groundSamplePoints: [[-2.001,-4.504],[-1.285,-5.763],[-0.316,-6.003],[-2.253,-5.523]],
  groundNapM: 1.123,
  parts: [
  {
    vertices: [
      [1.228,-3.92,-0.55],
      [-2.645,-2.959,-0.55],
      [-1.01,4.395,-0.55],
      [2.632,2.399,-0.55],
      [-1.724,1.184,-0.55],
      [-1.441,2.457,-0.55],
      [2.122,0.103,-0.55],
      [2.632,2.399,9.303],
      [-1.01,4.395,7.273],
      [-1.441,2.457,11.711],
      [-1.724,1.184,14.626],
      [-2.645,-2.959,8.406],
      [1.228,-3.92,8.522],
      [2.122,0.103,14.559],
      [-1.724,1.184,17.489],
      [-0.645,0.881,14.607],
      [-0.645,0.881,17.282],
      [-0.29,1.671,17.288],
      [-0.29,1.671,12.687],
      [-1.441,2.457,17.548],
    ],
    faces: [
      [5,3,6],
      [6,0,1],
      [6,4,5],
      [3,5,2],
      [4,6,1],
      [2,8,3],
      [7,3,8],
      [8,2,5],
      [5,9,8],
      [11,4,1],
      [4,11,10],
      [11,1,0],
      [0,12,11],
      [6,13,12],
      [12,0,6],
      [3,7,6],
      [13,6,7],
      [16,10,15],
      [10,16,14],
      [9,19,18],
      [17,18,19],
      [9,5,4],
      [10,14,19],
      [10,9,4],
      [9,10,19],
      [18,17,15],
      [16,15,17],
      [8,9,7],
      [13,7,18],
      [18,15,13],
      [18,7,9],
      [19,14,17],
      [16,17,14],
      [15,10,11],
      [15,12,13],
      [12,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.645,-2.954],[1.229,-3.913]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.25,0.72],[4.33,5.98,0.58],[6.88,8.54,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.18,
    sill: true,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-809-amsterdam",
  name: "Prinsengracht 809",
  description: "De gevel aan de waterzijde is circa 3,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02617/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

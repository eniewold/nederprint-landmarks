// Gasthuismolensteeg 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177352",
  origin: [120977.5,487262.26],
  groundHeight: 44.575,
  groundSamplePoints: [[0.447,3.687],[1.71,3.534],[-0.817,3.841],[0.573,4.73]],
  groundNapM: 1.585,
  parts: [
  {
    vertices: [
      [2.253,-2.654,-0.55],
      [-2.801,-2.055,-0.55],
      [-2.243,2.669,-0.55],
      [-2.133,2.702,-0.55],
      [2.811,2.055,-0.55],
      [-0.194,-2.363,-0.55],
      [0.263,2.388,-0.55],
      [2.253,-2.654,9.627],
      [2.811,2.055,9.343],
      [-0.194,-2.363,13.765],
      [-2.133,2.702,9.533],
      [-2.243,2.669,9.353],
      [-2.801,-2.055,9.285],
      [0.263,2.388,13.655],
    ],
    faces: [
      [4,0,5],
      [3,1,2],
      [1,3,6],
      [6,4,5],
      [1,6,5],
      [4,8,0],
      [7,0,8],
      [7,5,0],
      [5,7,9],
      [2,11,3],
      [10,3,11],
      [12,2,1],
      [2,12,11],
      [3,10,6],
      [13,6,10],
      [6,13,8],
      [8,4,6],
      [12,1,5],
      [5,9,12],
      [7,8,9],
      [13,9,8],
      [12,9,13],
      [12,10,11],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.811,2.04],[-2.243,2.654]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.48,3.64,0.554],[4.63,6.59,0.554],[7.35,9.31,0.554]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.21,
    sill: true,
    ledge: 4.2,
    top: {"center":2.55,"width":4.01,"peak":15.28,"eave":10.06,"form":"trap","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "gasthuismolensteeg-9-amsterdam",
  name: "Gasthuismolensteeg 9 (Amsterdam)",
  description: "Gasthuismolensteeg 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01158/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

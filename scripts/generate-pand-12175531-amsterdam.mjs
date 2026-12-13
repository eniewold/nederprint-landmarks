// Pand 12175531 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175531",
  origin: [121116.32,488636.73],
  groundHeight: 44.31,
  groundSamplePoints: [[3.184,-0.283],[3.224,0.171],[3.144,-0.738],[4.23,-0.376]],
  groundNapM: 1.32,
  parts: [
  {
    vertices: [
      [-1.826,-0.764,-0.55],
      [-1.725,-0.451,-0.55],
      [-1.899,-0.418,-0.55],
      [-1.769,1.064,-0.55],
      [1.916,0.736,-0.55],
      [1.756,-1.083,-0.55],
      [1.756,-1.083,2.768],
      [1.916,0.736,2.812],
      [-1.769,1.064,2.637],
      [-1.899,-0.418,2.601],
      [-1.725,-0.451,2.609],
      [-1.826,-0.764,2.598],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,6],
      [6,5,4],
      [9,3,2],
      [3,9,8],
      [9,2,1],
      [1,10,9],
      [11,0,5],
      [5,6,11],
      [3,8,4],
      [7,4,8],
      [11,1,0],
      [1,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.92,0.745],[-1.766,1.073]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175531-amsterdam",
  name: "Pand 12175531 (Amsterdam)",
  description: "Pand 12175531 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

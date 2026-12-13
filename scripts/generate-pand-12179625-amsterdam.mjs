// Pand 12179625 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179625",
  origin: [121495.95,486520.96],
  groundHeight: 43.775,
  groundSamplePoints: [[-0.714,-3.05],[0.706,-3.385],[-2.134,-2.715],[-0.955,-4.072]],
  groundNapM: 0.785,
  parts: [
  {
    vertices: [
      [2.436,-2.4,-0.55],
      [-3.243,-1.059,-0.55],
      [-2.462,2.388,-0.55],
      [3.236,1.123,-0.55],
      [2.81,-0.753,-0.55],
      [-2.905,0.432,-0.55],
      [3.236,1.123,8.233],
      [-2.462,2.388,8.065],
      [2.81,-0.753,10.804],
      [-2.905,0.432,10.742],
      [-3.243,-1.059,8.461],
      [2.436,-2.4,8.289],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [7,2,5],
      [5,9,7],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,8],
      [9,8,7],
      [11,8,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.244,-1.066],[2.436,-2.406]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.2,0.621],[4.28,5.9,0.58],[6.8,8.42,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179625-amsterdam",
  name: "Pand 12179625 (Amsterdam)",
  description: "Pand 12179625 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

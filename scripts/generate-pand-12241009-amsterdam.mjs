// Pand 12241009 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241009",
  origin: [121119.55,487915.39],
  groundHeight: 43.73,
  groundSamplePoints: [[2.308,-1.452],[3.245,0.258],[1.372,-3.162],[3.229,-1.956]],
  groundNapM: 0.74,
  parts: [
  {
    vertices: [
      [2.609,1.899,-0.55],
      [-0.747,-4.231,-0.55],
      [-2.15,-3.462,-0.55],
      [-1.479,-2.234,-0.55],
      [-2.706,-1.561,-0.55],
      [-0.303,2.823,-0.55],
      [0.266,2.513,-0.55],
      [0.433,2.817,-0.55],
      [-2.15,-3.462,3.151],
      [-0.303,2.823,3.143],
      [-2.706,-1.561,3.146],
      [0.266,2.513,3.145],
      [-0.747,-4.231,3.156],
      [2.609,1.899,3.152],
      [-1.479,-2.234,3.15],
      [0.433,2.817,3.145],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [9,5,4],
      [4,10,9],
      [5,9,6],
      [11,6,9],
      [0,13,1],
      [12,1,13],
      [10,4,3],
      [3,14,10],
      [15,7,6],
      [6,11,15],
      [14,3,2],
      [2,8,14],
      [8,2,1],
      [1,12,8],
      [7,15,0],
      [13,0,15],
      [8,12,14],
      [9,10,11],
      [13,15,11],
      [13,14,12],
      [14,11,10],
      [14,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.305,2.83],[-2.708,-1.555]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.544]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12241009-amsterdam",
  name: "Pand 12241009 (Amsterdam)",
  description: "Pand 12241009 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12174511 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174511",
  origin: [120654.58,487903.04],
  groundHeight: 43.439,
  groundSamplePoints: [[1.179,-3.463],[-0.096,-3.898],[2.454,-3.028],[1.518,-4.457]],
  groundNapM: 0.449,
  parts: [
  {
    vertices: [
      [3.294,-1.302,-0.55],
      [-1.808,-3.044,-0.55],
      [-3.299,1.331,-0.55],
      [1.803,3.068,-0.55],
      [-3.104,1.398,-0.55],
      [-0.98,2.121,-0.55],
      [3.294,-1.302,3.367],
      [1.803,3.068,3.257],
      [-3.104,1.398,3.344],
      [-3.104,1.398,0.719],
      [-3.299,1.331,3.347],
      [-2.214,-1.177,3.408],
      [-2.214,-1.177,0.7],
      [-1.808,-3.044,3.457],
      [-0.98,2.121,0.669],
      [-0.98,2.121,3.306],
      [-0.646,-0.572,0.664],
      [-0.646,-0.572,3.379],
    ],
    faces: [
      [1,5,0],
      [5,3,0],
      [4,1,2],
      [5,1,4],
      [3,7,0],
      [6,0,7],
      [2,10,9],
      [9,4,2],
      [8,9,10],
      [9,8,12],
      [11,12,8],
      [10,2,1],
      [1,13,10],
      [14,15,7],
      [3,5,14],
      [14,7,3],
      [6,1,0],
      [1,6,13],
      [15,14,16],
      [16,17,15],
      [4,9,14],
      [14,5,4],
      [12,11,17],
      [17,16,12],
      [14,9,16],
      [12,16,9],
      [7,15,17],
      [13,6,17],
      [8,10,11],
      [7,17,6],
      [13,11,10],
      [13,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.808,-3.056],[3.294,-1.315]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.7,0.583]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174511-amsterdam",
  name: "Pand 12174511 (Amsterdam)",
  description: "Pand 12174511 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12173956 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173956",
  origin: [120576.44,487267.43],
  groundHeight: 43.746,
  groundSamplePoints: [[1.072,-2.594],[2.666,-1.937],[-0.523,-3.252],[1.472,-3.565]],
  groundNapM: 0.756,
  parts: [
  {
    vertices: [
      [3.746,-0.043,-0.55],
      [-2.631,-2.673,-0.55],
      [-3.741,0.013,-0.55],
      [2.638,2.645,-0.55],
      [3.338,0.946,-0.55],
      [-3.072,-1.608,-0.55],
      [-3.072,-1.608,5.033],
      [-3.072,-1.608,3.303],
      [3.338,0.946,3.481],
      [3.338,0.946,5.003],
      [2.638,2.645,4.814],
      [-3.741,0.013,4.853],
      [-2.631,-2.673,3.358],
      [3.746,-0.043,3.531],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [7,5,1],
      [1,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.632,-2.661],[3.746,-0.031]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.69,0.531]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173956-amsterdam",
  name: "Pand 12173956 (Amsterdam)",
  description: "Pand 12173956 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

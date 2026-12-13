// Pand 12173796 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173796",
  origin: [120585.39,486682.96],
  groundHeight: 43.545,
  groundSamplePoints: [[2.345,1.291],[1.723,2.524],[2.966,0.058],[3.282,1.764]],
  groundNapM: 0.555,
  parts: [
  {
    vertices: [
      [2.383,-1.787,-0.55],
      [-0.162,-2.955,-0.55],
      [-2.289,1.737,-0.55],
      [-0.848,2.398,-0.55],
      [-1.013,2.728,-0.55],
      [-0.103,3.144,-0.55],
      [0.343,-2.723,-0.55],
      [-0.266,3.07,-0.55],
      [-0.992,0.224,6.359],
      [2.383,-1.787,2.414],
      [-0.103,3.144,2.575],
      [-1.013,2.728,6.366],
      [-0.848,2.398,6.369],
      [0.343,-2.723,2.264],
      [-0.266,3.07,6.384],
      [-0.266,3.07,2.563],
      [-2.289,1.737,6.334],
      [-0.162,-2.955,6.367],
      [0.343,-2.723,6.38],
      [-0.561,-1.642,2.282],
      [-0.561,-1.642,6.363],
      [-0.992,0.224,2.367],
    ],
    faces: [
      [3,0,6],
      [6,1,2],
      [3,4,7],
      [3,5,0],
      [6,2,3],
      [5,3,7],
      [5,10,9],
      [9,0,5],
      [11,4,3],
      [3,12,11],
      [13,6,0],
      [0,9,13],
      [4,11,15],
      [15,7,4],
      [14,15,11],
      [2,16,3],
      [12,3,16],
      [13,1,6],
      [13,18,17],
      [1,13,17],
      [19,20,18],
      [18,13,19],
      [21,8,20],
      [20,19,21],
      [16,2,1],
      [1,17,16],
      [15,14,8],
      [8,21,15],
      [7,15,5],
      [10,5,15],
      [17,18,20],
      [14,11,12],
      [16,17,20],
      [8,14,12],
      [16,20,8],
      [8,12,16],
      [13,9,19],
      [21,19,9],
      [10,15,21],
      [10,21,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.382,-1.782],[-0.104,3.149]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.75,0.595]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173796-amsterdam",
  name: "Pand 12173796 (Amsterdam)",
  description: "Pand 12173796 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

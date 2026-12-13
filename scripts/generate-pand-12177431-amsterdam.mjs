// Pand 12177431 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177431",
  origin: [120979.24,486379.38],
  groundHeight: 44.369,
  groundSamplePoints: [[2.194,2.198],[0.737,3.683],[3.651,0.713],[2.944,2.934]],
  groundNapM: 1.379,
  parts: [
  {
    vertices: [
      [-4.182,1.758,-0.55],
      [-1.684,4.216,-0.55],
      [4.144,-1.724,-0.55],
      [1.736,-4.266,-0.55],
      [-3.167,0.726,-0.55],
      [-0.892,3.41,-0.55],
      [-4.182,1.758,13.414],
      [-3.167,0.726,4.93],
      [-3.167,0.726,13.348],
      [-0.892,3.41,3.21],
      [-0.892,3.41,13.376],
      [1.736,-4.266,4.958],
      [-1.684,4.216,13.427],
      [4.144,-1.724,3.242],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [2,13,3],
      [11,3,13],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.144,-1.717],[-1.683,4.223]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.81,0.621]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.737,-4.261],[4.144,-1.717]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.97,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177431-amsterdam",
  name: "Pand 12177431 (Amsterdam)",
  description: "Pand 12177431 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

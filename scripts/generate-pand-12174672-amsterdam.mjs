// Pand 12174672 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174672",
  origin: [120740.39,486561.14],
  groundHeight: 43.863,
  groundSamplePoints: [[-2.303,-2.183],[-3.207,-1.202],[-1.4,-3.164],[-3.076,-2.894]],
  groundNapM: 0.873,
  parts: [
  {
    vertices: [
      [-3.118,0.68,-0.55],
      [-0.495,3.215,-0.55],
      [3.124,-0.704,-0.55],
      [0.498,-3.244,-0.55],
      [-0.495,3.215,3.637],
      [-3.118,0.68,3.56],
      [3.124,-0.704,3.667],
      [0.498,-3.244,3.59],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-3.118,0.694],[0.497,-3.23]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.9,0.578]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.123,-0.69],[-0.495,3.23]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.96,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174672-amsterdam",
  name: "Pand 12174672 (Amsterdam)",
  description: "Pand 12174672 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

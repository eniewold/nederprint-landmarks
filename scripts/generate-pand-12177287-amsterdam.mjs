// Pand 12177287 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177287",
  origin: [121045.91,487778.35],
  groundHeight: 43.799,
  groundSamplePoints: [[3.357,-1.882],[4.21,-0.39],[2.504,-3.373],[4.268,-2.403]],
  groundNapM: 0.809,
  parts: [
  {
    vertices: [
      [-0.486,4.198,-0.55],
      [3.891,1.78,-0.55],
      [0.478,-4.188,-0.55],
      [-3.881,-1.742,-0.55],
      [3.891,1.78,3.482],
      [-0.486,4.198,3.531],
      [0.478,-4.188,3.502],
      [-3.881,-1.742,3.551],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.479,-4.195],[3.891,1.772]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.81,0.53]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.485,4.191],[-3.881,-1.748]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.85,0.527]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177287-amsterdam",
  name: "Pand 12177287 (Amsterdam)",
  description: "Pand 12177287 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

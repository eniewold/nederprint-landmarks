// Pand 12172846 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172846",
  origin: [120802.16,488614.67],
  groundHeight: 45.341,
  groundSamplePoints: [[1.708,1.812],[2.486,1.07],[0.93,2.554],[2.433,2.572]],
  groundNapM: 2.351,
  parts: [
  {
    vertices: [
      [-2.308,0.665,-0.55],
      [-0.78,2.323,-0.55],
      [2.334,-0.646,-0.55],
      [0.702,-2.303,-0.55],
      [-0.78,2.323,2.489],
      [-2.308,0.665,2.726],
      [2.334,-0.646,2.352],
      [0.702,-2.303,2.599],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.333,-0.649],[-0.78,2.319]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.309,0.662],[0.701,-2.307]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172846-amsterdam",
  name: "Pand 12172846 (Amsterdam)",
  description: "Pand 12172846 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

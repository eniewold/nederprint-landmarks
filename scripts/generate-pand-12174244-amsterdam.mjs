// Pand 12174244 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174244",
  origin: [120411.47,487597.99],
  groundHeight: 43.754,
  groundSamplePoints: [[-0.966,2.732],[-2.219,2.288],[0.288,3.177],[-1.317,3.722]],
  groundNapM: 0.764,
  parts: [
  {
    vertices: [
      [3.028,-0.573,-0.55],
      [-1.984,-2.351,-0.55],
      [-3.018,0.562,-0.55],
      [1.995,2.34,-0.55],
      [-1.984,-2.351,2.733],
      [3.028,-0.573,2.912],
      [1.995,2.34,2.91],
      [-3.018,0.562,2.731],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.992,2.349],[-3.021,0.571]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.09,0.576]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.987,-2.341],[3.025,-0.563]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.09,0.576]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.025,-0.563],[1.992,2.349]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174244-amsterdam",
  name: "Pand 12174244 (Amsterdam)",
  description: "Pand 12174244 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

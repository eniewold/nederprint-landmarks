// Pand 12174258 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174258",
  origin: [120406.57,487596.26],
  groundHeight: 43.671,
  groundSamplePoints: [[-0.968,2.724],[-2.166,2.299],[0.23,3.149],[-1.319,3.714]],
  groundNapM: 0.681,
  parts: [
  {
    vertices: [
      [2.916,-0.621,-0.55],
      [-1.877,-2.319,-0.55],
      [-2.909,0.592,-0.55],
      [1.882,2.292,-0.55],
      [-1.877,-2.319,2.652],
      [2.916,-0.621,2.58],
      [1.882,2.292,2.563],
      [-2.909,0.592,2.635],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.879,2.301],[-2.913,0.602]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.9,0.553]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.88,-2.31],[2.913,-0.611]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.91,0.553]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174258-amsterdam",
  name: "Pand 12174258 (Amsterdam)",
  description: "Pand 12174258 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

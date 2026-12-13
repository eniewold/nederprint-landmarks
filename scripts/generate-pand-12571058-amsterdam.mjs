// Pand 12571058 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571058",
  origin: [120857.08,488085.94],
  groundHeight: 43.666,
  groundSamplePoints: [[0.624,-2.162],[1.712,-1.845],[-0.465,-2.479],[0.917,-3.17]],
  groundNapM: 0.676,
  parts: [
  {
    vertices: [
      [-2.433,0.243,-0.55],
      [1.92,1.51,-0.55],
      [2.422,-0.22,-0.55],
      [-1.931,-1.487,-0.55],
      [1.92,1.51,2.654],
      [-2.433,0.243,2.56],
      [2.422,-0.22,2.731],
      [-1.931,-1.487,2.636],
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
    line: [[-1.93,-1.499],[2.423,-0.232]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.92,1.497],[-2.433,0.23]],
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
  slug: "pand-12571058-amsterdam",
  name: "Pand 12571058 (Amsterdam)",
  description: "Pand 12571058 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

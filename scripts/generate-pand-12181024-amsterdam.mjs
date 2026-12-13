// Pand 12181024 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181024",
  origin: [122422.49,486408.77],
  groundHeight: 44.841,
  groundSamplePoints: [[0.927,-3.187],[2.029,-2.867],[-0.175,-3.507],[1.22,-4.195]],
  groundNapM: 1.851,
  parts: [
  {
    vertices: [
      [-2.751,1.263,-0.55],
      [1.656,2.544,-0.55],
      [2.754,-1.235,-0.55],
      [-1.654,-2.517,-0.55],
      [2.754,-1.235,3.836],
      [1.656,2.544,3.845],
      [-1.654,-2.517,3.848],
      [-2.751,1.263,3.856],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.654,-2.531],[2.754,-1.25]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.16,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.752,1.249],[-1.654,-2.531]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.17,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.754,-1.25],[1.656,2.529]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.16,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.656,2.529],[-2.752,1.249]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.17,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181024-amsterdam",
  name: "Pand 12181024 (Amsterdam)",
  description: "Pand 12181024 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

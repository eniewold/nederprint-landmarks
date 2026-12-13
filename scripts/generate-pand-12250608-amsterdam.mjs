// Pand 12250608 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012250608",
  origin: [120830.05,486772.71],
  groundHeight: 44.668,
  groundSamplePoints: [[3.69,-0.248],[3.791,1.228],[3.589,-1.724],[4.737,-0.32]],
  groundNapM: 1.678,
  parts: [
  {
    vertices: [
      [2.142,-3.123,-0.55],
      [-2.548,-2.804,-0.55],
      [-2.143,3.101,-0.55],
      [2.546,2.78,-0.55],
      [2.142,-3.123,2.929],
      [2.546,2.78,2.854],
      [-2.143,3.101,2.861],
      [-2.548,-2.804,2.935],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.141,-3.108],[2.545,2.796]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.19,0.627]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.144,3.117],[-2.548,-2.788]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.19,0.627]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.545,2.796],[-2.144,3.117]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.18,0.508]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12250608-amsterdam",
  name: "Pand 12250608 (Amsterdam)",
  description: "Pand 12250608 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

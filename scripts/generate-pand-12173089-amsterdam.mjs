// Pand 12173089 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173089",
  origin: [120771.72,488347.82],
  groundHeight: 43.644,
  groundSamplePoints: [[-0.544,2.338],[0.844,2.659],[-1.933,2.016],[-0.781,3.361]],
  groundNapM: 0.654,
  parts: [
  {
    vertices: [
      [-3.016,0.39,-0.55],
      [2.538,1.678,-0.55],
      [3.012,-0.369,-0.55],
      [-2.542,-1.655,-0.55],
      [2.538,1.678,2.338],
      [-3.016,0.39,2.286],
      [3.012,-0.369,2.519],
      [-2.542,-1.655,2.467],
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
    line: [[-2.542,-1.667],[3.011,-0.38]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.78,0.61]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173089-amsterdam",
  name: "Pand 12173089 (Amsterdam)",
  description: "Pand 12173089 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

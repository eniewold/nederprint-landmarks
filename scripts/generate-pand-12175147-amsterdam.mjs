// Pand 12175147 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175147",
  origin: [121291.04,488244.71],
  groundHeight: 45.14,
  groundSamplePoints: [[-0.944,-2.152],[-0.438,-2.373],[-1.45,-1.93],[-1.365,-3.114]],
  groundNapM: 2.15,
  parts: [
  {
    vertices: [
      [-0.61,1.36,-0.55],
      [1.414,0.475,-0.55],
      [0.611,-1.364,-0.55],
      [-1.415,-0.478,-0.55],
      [1.414,0.475,2.579],
      [-0.61,1.36,3.193],
      [0.611,-1.364,2.597],
      [-1.415,-0.478,3.211],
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
    line: [[-1.416,-0.472],[0.609,-1.357]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175147-amsterdam",
  name: "Pand 12175147 (Amsterdam)",
  description: "Pand 12175147 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

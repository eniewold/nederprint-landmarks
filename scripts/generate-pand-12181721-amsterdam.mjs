// Pand 12181721 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181721",
  origin: [122773.57,487595.13],
  groundHeight: 43.969,
  groundSamplePoints: [[-1.488,1.353],[-1.018,1.875],[-1.958,0.83],[-2.268,2.055]],
  groundNapM: 0.979,
  parts: [
  {
    vertices: [
      [0.457,1.504,-0.55],
      [1.427,0.613,-0.55],
      [-0.452,-1.478,-0.55],
      [-1.422,-0.585,-0.55],
      [0.457,1.504,2.561],
      [-0.452,-1.478,2.543],
      [1.427,0.613,2.569],
      [-1.422,-0.585,2.535],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,6,5],
      [5,2,1],
      [7,3,2],
      [2,5,7],
      [7,0,3],
      [0,7,4],
      [0,4,1],
      [6,1,4],
      [7,5,6],
      [6,4,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.456,1.495],[-1.424,-0.595]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181721-amsterdam",
  name: "Pand 12181721 (Amsterdam)",
  description: "Pand 12181721 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

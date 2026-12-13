// Pand 12179101 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179101",
  origin: [121514.79,485798.68],
  groundHeight: 43.93,
  groundSamplePoints: [[-0.311,-3.056],[1.501,-3.238],[-2.124,-2.873],[-0.417,-4.101]],
  groundNapM: 0.94,
  parts: [
  {
    vertices: [
      [3.449,-2.075,-0.55],
      [-3.801,-1.346,-0.55],
      [-3.458,2.076,-0.55],
      [3.793,1.345,-0.55],
      [-3.801,-1.346,3.062],
      [3.449,-2.075,3.037],
      [3.793,1.345,3.067],
      [-3.458,2.076,3.092],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-3.802,-1.348],[3.449,-2.077]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.37,0.56]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.793,1.343],[-3.458,2.073]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.39,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.458,2.073],[-3.802,-1.348]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.39,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179101-amsterdam",
  name: "Pand 12179101 (Amsterdam)",
  description: "Pand 12179101 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

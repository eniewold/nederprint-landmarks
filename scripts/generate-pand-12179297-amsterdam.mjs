// Pand 12179297 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179297",
  origin: [121418.56,486172.58],
  groundHeight: 43.587,
  groundSamplePoints: [[-0.813,-3.567],[-1.99,-3.297],[0.364,-3.836],[-1.047,-4.59]],
  groundNapM: 0.597,
  parts: [
  {
    vertices: [
      [-1.834,2.799,-0.55],
      [2.873,1.719,-0.55],
      [1.841,-2.778,-0.55],
      [-2.866,-1.699,-0.55],
      [2.873,1.719,3.119],
      [-1.834,2.799,3.094],
      [1.841,-2.778,4.998],
      [-2.866,-1.699,4.974],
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
    line: [[-2.865,-1.712],[1.842,-2.79]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.2,0.524]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.873,1.707],[-1.834,2.786]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.64,0.524]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179297-amsterdam",
  name: "Pand 12179297 (Amsterdam)",
  description: "Pand 12179297 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12169141 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169141",
  origin: [120849.35,487014.01],
  groundHeight: 43.551,
  groundSamplePoints: [[3.337,-0.22],[3.231,-1.842],[3.442,1.401],[4.385,-0.289]],
  groundNapM: 0.561,
  parts: [
  {
    vertices: [
      [-1.774,3.383,-0.55],
      [2.2,3.126,-0.55],
      [1.78,-3.36,-0.55],
      [-2.195,-3.104,-0.55],
      [2.2,3.126,2.662],
      [-1.774,3.383,3.338],
      [1.78,-3.36,2.636],
      [-2.195,-3.104,3.312],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[1.779,-3.376],[2.2,3.11]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.05,0.665]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.2,3.11],[-1.775,3.368]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169141-amsterdam",
  name: "Pand 12169141 (Amsterdam)",
  description: "Pand 12169141 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12176543 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176543",
  origin: [120876.34,487767.29],
  groundHeight: 43.995,
  groundSamplePoints: [[2.883,-1.681],[2.158,-2.896],[3.607,-0.465],[3.785,-2.218]],
  groundNapM: 1.005,
  parts: [
  {
    vertices: [
      [-0.297,3.422,-0.55],
      [3.172,1.448,-0.55],
      [0.275,-3.415,-0.55],
      [-3.168,-1.456,-0.55],
      [3.172,1.448,3.295],
      [-0.297,3.422,3.28],
      [0.275,-3.415,3.297],
      [-3.168,-1.456,3.282],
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
    line: [[0.274,-3.421],[3.172,1.442]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.607]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176543-amsterdam",
  name: "Pand 12176543 (Amsterdam)",
  description: "Pand 12176543 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

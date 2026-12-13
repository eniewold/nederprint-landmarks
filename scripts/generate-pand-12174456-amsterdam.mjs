// Pand 12174456 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174456",
  origin: [120411.69,486587.61],
  groundHeight: 42.985,
  groundSamplePoints: [[-2.923,-1.424],[-2.201,-2.888],[-3.645,0.039],[-3.865,-1.889]],
  groundNapM: -0.005,
  parts: [
  {
    vertices: [
      [0.747,3.678,-0.55],
      [2.87,-2.481,-0.55],
      [1.143,-3.183,-0.55],
      [-2.507,2.36,-0.55],
      [2.87,-2.481,3.592],
      [0.747,3.678,3.543],
      [1.143,-3.183,3.534],
      [-2.507,2.36,3.433],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[-2.507,2.36],[1.143,-3.183]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.79,0.51]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.87,-2.478],[0.746,3.681]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.86,0.666]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174456-amsterdam",
  name: "Pand 12174456 (Amsterdam)",
  description: "Pand 12174456 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});

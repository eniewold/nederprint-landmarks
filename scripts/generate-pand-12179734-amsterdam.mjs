// Pand 12179734 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179734",
  origin: [121201.63,488242.8],
  groundHeight: 45.086,
  groundSamplePoints: [[-1.594,-1.72],[-2.899,-0.514],[-0.29,-2.927],[-2.307,-2.491]],
  groundNapM: 2.096,
  parts: [
  {
    vertices: [
      [-3.284,1.678,-0.55],
      [-1.927,3.145,-0.55],
      [3.289,-1.683,-0.55],
      [1.933,-3.149,-0.55],
      [-1.927,3.145,2.803],
      [-3.284,1.678,2.614],
      [3.289,-1.683,2.795],
      [1.933,-3.149,2.605],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.286,1.684],[1.931,-3.143]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.98,0.547]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179734-amsterdam",
  name: "Pand 12179734 (Amsterdam)",
  description: "Pand 12179734 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

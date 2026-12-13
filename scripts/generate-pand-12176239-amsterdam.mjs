// Pand 12176239 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176239",
  origin: [121065.33,486509.38],
  groundHeight: 43.487,
  groundSamplePoints: [[-2.326,-2.462],[-0.481,-4.198],[-4.17,-0.726],[-3.045,-3.227]],
  groundNapM: 0.497,
  parts: [
  {
    vertices: [
      [5.111,-2.024,-0.55],
      [2.288,-4.966,-0.55],
      [-5.091,1.978,-0.55],
      [-2.298,4.947,-0.55],
      [2.288,-4.966,3.623],
      [5.111,-2.024,3.616],
      [-2.298,4.947,3.606],
      [-5.091,1.978,3.613],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.09,1.993],[2.289,-4.951]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.93,0.594]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.289,-4.951],[5.111,-2.009]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176239-amsterdam",
  name: "Pand 12176239 (Amsterdam)",
  description: "Pand 12176239 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12181229 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181229",
  origin: [122716.56,486994.36],
  groundHeight: 44.608,
  groundSamplePoints: [[-2.025,1.186],[-2.372,0.595],[-1.678,1.778],[-2.931,1.717]],
  groundNapM: 1.618,
  parts: [
  {
    vertices: [
      [-0.166,1.696,-0.55],
      [1.561,0.685,-0.55],
      [0.17,-1.681,-0.55],
      [-1.553,-0.669,-0.55],
      [1.561,0.685,3.3],
      [-0.166,1.696,3.145],
      [0.17,-1.681,2.854],
      [-1.553,-0.669,2.699],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-0.167,1.686],[-1.555,-0.68]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181229-amsterdam",
  name: "Pand 12181229 (Amsterdam)",
  description: "Pand 12181229 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

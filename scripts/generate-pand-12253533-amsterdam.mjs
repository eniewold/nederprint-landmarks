// Pand 12253533 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253533",
  origin: [121135.49,487945.01],
  groundHeight: 44.149,
  groundSamplePoints: [[-3.004,1.733],[-3.784,0.365],[-2.223,3.102],[-3.916,2.254]],
  groundNapM: 1.159,
  parts: [
  {
    vertices: [
      [-0.27,3.795,-0.55],
      [3.39,1.634,-0.55],
      [0.302,-3.778,-0.55],
      [-3.391,-1.677,-0.55],
      [0.302,-3.778,3.292],
      [3.39,1.634,3.251],
      [-3.391,-1.677,3.257],
      [-0.27,3.795,3.215],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.27,3.801],[-3.392,-1.672]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.653]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12253533-amsterdam",
  name: "Pand 12253533 (Amsterdam)",
  description: "Pand 12253533 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12173507 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173507",
  origin: [120417.51,488062.28],
  groundHeight: 44.387,
  groundSamplePoints: [[-0.904,-2.23],[-1.321,-2.06],[-0.486,-2.399],[-1.299,-3.203]],
  groundNapM: 1.397,
  parts: [
  {
    vertices: [
      [-0.434,1.319,-0.55],
      [1.235,0.641,-0.55],
      [0.439,-1.318,-0.55],
      [-1.231,-0.639,-0.55],
      [1.235,0.641,2.735],
      [-0.434,1.319,2.724],
      [0.439,-1.318,2.765],
      [-1.231,-0.639,2.753],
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
    line: [[-0.434,1.319],[-1.23,-0.64]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.06,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173507-amsterdam",
  name: "Pand 12173507 (Amsterdam)",
  description: "Pand 12173507 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

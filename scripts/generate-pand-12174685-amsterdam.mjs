// Pand 12174685 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174685",
  origin: [120712.82,487145.95],
  groundHeight: 44.074,
  groundSamplePoints: [[3.321,-0.207],[3.247,-1.399],[3.395,0.985],[4.369,-0.272]],
  groundNapM: 1.084,
  parts: [
  {
    vertices: [
      [-1.822,2.518,-0.55],
      [2.122,2.275,-0.55],
      [1.828,-2.494,-0.55],
      [-2.116,-2.251,-0.55],
      [2.122,2.275,2.587],
      [-1.822,2.518,2.472],
      [1.828,-2.494,2.437],
      [-2.116,-2.251,2.323],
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
    line: [[1.826,-2.508],[2.121,2.261]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.78,0.518]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174685-amsterdam",
  name: "Pand 12174685 (Amsterdam)",
  description: "Pand 12174685 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

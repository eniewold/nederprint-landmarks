// Pand 12180042 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180042",
  origin: [121475.47,486162.21],
  groundHeight: 43.94,
  groundSamplePoints: [[-0.728,-3.162],[0.397,-3.42],[-1.854,-2.905],[-0.963,-4.186]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [-2.678,-1.318,-0.55],
      [-1.832,2.38,-0.55],
      [2.671,1.35,-0.55],
      [1.823,-2.35,-0.55],
      [-1.832,2.38,3.022],
      [-2.678,-1.318,4.479],
      [2.671,1.35,3.076],
      [1.823,-2.35,4.533],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.678,-1.331],[1.824,-2.362]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.824,-2.362],[2.671,1.337]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180042-amsterdam",
  name: "Pand 12180042 (Amsterdam)",
  description: "Pand 12180042 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

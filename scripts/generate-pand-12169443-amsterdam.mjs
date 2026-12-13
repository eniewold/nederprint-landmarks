// Pand 12169443 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169443",
  origin: [120834.2,486844.18],
  groundHeight: 44.185,
  groundSamplePoints: [[3.518,-0.28],[3.33,-3.288],[3.706,2.727],[4.566,-0.345]],
  groundNapM: 1.195,
  parts: [
  {
    vertices: [
      [1.795,-6.227,-0.55],
      [-2.458,-5.93,-0.55],
      [-1.904,6.121,-0.55],
      [2.547,5.803,-0.55],
      [-2.458,-5.93,2.732],
      [1.795,-6.227,2.611],
      [2.547,5.803,2.582],
      [-1.904,6.121,2.709],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.795,-6.211],[2.546,5.819]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,1.92,0.579]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.905,6.136],[-2.459,-5.914]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169443-amsterdam",
  name: "Pand 12169443 (Amsterdam)",
  description: "Pand 12169443 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12176461 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176461",
  origin: [120889.48,486681.1],
  groundHeight: 44.209,
  groundSamplePoints: [[2.208,2.411],[1.406,3.145],[3.009,1.677],[2.917,3.185]],
  groundNapM: 1.219,
  parts: [
  {
    vertices: [
      [-2.924,0.099,-0.55],
      [-0.307,2.869,-0.55],
      [2.897,-0.069,-0.55],
      [0.361,-2.922,-0.55],
      [-0.307,2.869,3.582],
      [-2.924,0.099,4.247],
      [2.897,-0.069,2.462],
      [0.361,-2.922,3.099],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.898,-0.053],[-0.307,2.884]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.307,2.884],[-2.923,0.114]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.99,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176461-amsterdam",
  name: "Pand 12176461 (Amsterdam)",
  description: "Pand 12176461 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

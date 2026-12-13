// Pand 12172849 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172849",
  origin: [120817.89,488599.52],
  groundHeight: 44.923,
  groundSamplePoints: [[-1.714,-1.828],[-2.405,-1.197],[-1.024,-2.458],[-2.422,-2.603]],
  groundNapM: 1.933,
  parts: [
  {
    vertices: [
      [2.198,-0.457,-0.55],
      [0.577,-2.088,-0.55],
      [-2.185,0.433,-0.55],
      [-0.562,2.122,-0.55],
      [0.577,-2.088,2.567],
      [2.198,-0.457,2.88],
      [-0.562,2.122,2.968],
      [-2.185,0.433,2.648],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.185,0.43],[0.577,-2.091]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172849-amsterdam",
  name: "Pand 12172849 (Amsterdam)",
  description: "Pand 12172849 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12186299 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186299",
  origin: [121074.47,486011.77],
  groundHeight: 44.069,
  groundSamplePoints: [[-0.418,-2.11],[0.245,-2.236],[-1.082,-1.983],[-0.616,-3.141]],
  groundNapM: 1.079,
  parts: [
  {
    vertices: [
      [1.496,0.524,-0.55],
      [1.16,-1.041,-0.55],
      [-1.491,-0.535,-0.55],
      [-1.158,1.03,-0.55],
      [1.16,-1.041,2.535],
      [1.496,0.524,2.538],
      [-1.158,1.03,2.525],
      [-1.491,-0.535,2.522],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.491,-0.53],[1.161,-1.037]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12186299-amsterdam",
  name: "Pand 12186299 (Amsterdam)",
  description: "Pand 12186299 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

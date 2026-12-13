// Pand 12180717 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180717",
  origin: [123677.5,486909.77],
  groundHeight: 43.671,
  groundSamplePoints: [[-2.823,2.861],[-2.324,3.358],[-3.323,2.365],[-3.564,3.606]],
  groundNapM: 0.681,
  parts: [
  {
    vertices: [
      [-2.87,0.912,-0.55],
      [-0.873,2.899,-0.55],
      [2.852,-0.957,-0.55],
      [0.912,-2.888,-0.55],
      [-0.873,2.899,2.508],
      [-2.87,0.912,2.512],
      [2.852,-0.957,2.453],
      [0.912,-2.888,2.457],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.873,2.897],[-2.87,0.911]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180717-amsterdam",
  name: "Pand 12180717 (Amsterdam)",
  description: "Pand 12180717 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

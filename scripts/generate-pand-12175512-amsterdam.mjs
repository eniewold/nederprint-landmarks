// Pand 12175512 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175512",
  origin: [121077.23,486907.37],
  groundHeight: 44.069,
  groundSamplePoints: [[4.199,-0.131],[5.247,-0.186],[4.212,0.124],[5.261,0.068]],
  groundNapM: 1.079,
  parts: [
  {
    vertices: [
      [-2.912,0.323,-0.55],
      [2.892,0.72,-0.55],
      [2.838,-0.298,-0.55],
      [-2.843,-0.677,-0.55],
      [2.892,0.72,12.659],
      [-2.912,0.323,15.078],
      [2.838,-0.298,12.589],
      [-2.843,-0.677,14.958],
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
    line: [[2.892,0.72],[-2.912,0.323]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.54,0.619],[4.62,6.62,0.58],[7.52,9.52,0.58],[10.42,12.41,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175512-amsterdam",
  name: "Pand 12175512 (Amsterdam)",
  description: "Pand 12175512 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

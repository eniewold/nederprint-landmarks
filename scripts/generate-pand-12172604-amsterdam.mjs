// Pand 12172604 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172604",
  origin: [120617.1,487670.36],
  groundHeight: 43.148,
  groundSamplePoints: [[-0.842,2.333],[-2.277,1.815],[0.593,2.851],[-1.199,3.321]],
  groundNapM: 0.158,
  parts: [
  {
    vertices: [
      [-3.252,0.035,-0.55],
      [2.489,2.108,-0.55],
      [3.248,-0.045,-0.55],
      [-2.485,-2.086,-0.55],
      [2.489,2.108,5.881],
      [-3.252,0.035,5.903],
      [3.248,-0.045,2.771],
      [-2.485,-2.086,2.829],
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
      [7,6,4],
      [4,5,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.487,2.1],[-3.254,0.027]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.86,0.64]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172604-amsterdam",
  name: "Pand 12172604 (Amsterdam)",
  description: "Pand 12172604 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

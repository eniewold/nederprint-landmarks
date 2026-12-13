// Pand 12175646 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175646",
  origin: [121219.22,486268.86],
  groundHeight: 43.977,
  groundSamplePoints: [[0.744,3.3],[-0.624,3.604],[2.112,2.996],[0.972,4.325]],
  groundNapM: 0.987,
  parts: [
  {
    vertices: [
      [-2.284,2.603,-0.55],
      [3.188,1.386,-0.55],
      [2.276,-2.569,-0.55],
      [-3.196,-1.353,-0.55],
      [3.188,1.386,3.349],
      [-2.284,2.603,3.328],
      [2.276,-2.569,3.402],
      [-3.196,-1.353,3.381],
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
    line: [[3.187,1.374],[-2.285,2.59]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.66,0.602]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175646-amsterdam",
  name: "Pand 12175646 (Amsterdam)",
  description: "Pand 12175646 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

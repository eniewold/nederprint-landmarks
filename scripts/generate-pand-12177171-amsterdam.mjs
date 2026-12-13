// Pand 12177171 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177171",
  origin: [120976.27,487175.28],
  groundHeight: 43.63,
  groundSamplePoints: [[0.354,3.736],[-1.606,3.969],[2.314,3.503],[0.478,4.779]],
  groundNapM: 0.64,
  parts: [
  {
    vertices: [
      [4.115,1.945,-0.55],
      [3.531,-2.975,-0.55],
      [-1.508,-2.376,-0.55],
      [-1.456,-1.932,-0.55],
      [-4.256,-1.6,-0.55],
      [-3.724,2.876,-0.55],
      [0.703,-2.639,-0.55],
      [-2.86,2.773,-0.55],
      [0.703,-2.639,3.358],
      [0.703,-2.639,1.302],
      [0.763,0.728,1.292],
      [0.763,0.728,3.304],
      [3.531,-2.975,1.29],
      [-4.256,-1.6,3.155],
      [-1.456,-1.932,3.265],
      [-2.86,2.773,3.134],
      [-2.86,2.773,1.303],
      [-3.724,2.876,3.099],
      [-1.508,-2.376,3.271],
      [4.115,1.945,1.274],
    ],
    faces: [
      [6,2,3],
      [7,4,5],
      [6,0,1],
      [0,6,3],
      [4,7,3],
      [0,3,7],
      [10,11,9],
      [8,9,11],
      [12,6,1],
      [6,12,9],
      [13,4,3],
      [3,14,13],
      [5,17,16],
      [16,7,5],
      [15,16,17],
      [17,5,4],
      [4,13,17],
      [14,3,2],
      [2,18,14],
      [0,19,1],
      [12,1,19],
      [7,16,19],
      [19,0,7],
      [16,15,10],
      [11,10,15],
      [9,2,6],
      [9,8,18],
      [2,9,18],
      [9,12,10],
      [19,16,10],
      [19,10,12],
      [17,13,15],
      [11,15,14],
      [18,8,14],
      [14,15,13],
      [11,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.256,-1.614],[-1.456,-1.947]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.5,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177171-amsterdam",
  name: "Pand 12177171 (Amsterdam)",
  description: "Pand 12177171 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

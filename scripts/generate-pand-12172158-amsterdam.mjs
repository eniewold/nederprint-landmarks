// Pand 12172158 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172158",
  origin: [120795.7,486574.1],
  groundHeight: 43.863,
  groundSamplePoints: [[1.769,1.817],[0.806,2.768],[2.732,0.865],[2.507,2.564]],
  groundNapM: 0.873,
  parts: [
  {
    vertices: [
      [-2.745,1.024,-0.55],
      [-1.105,2.746,-0.55],
      [2.747,-1.061,-0.55],
      [1.096,-2.772,-0.55],
      [-1.105,2.746,4.363],
      [-2.745,1.024,4.62],
      [2.747,-1.061,4.479],
      [1.096,-2.772,4.737],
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
    line: [[2.746,-1.047],[-1.106,2.76]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.76,0.586]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172158-amsterdam",
  name: "Pand 12172158 (Amsterdam)",
  description: "Pand 12172158 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

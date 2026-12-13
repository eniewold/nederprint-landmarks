// Pand 12172334 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172334",
  origin: [120769.63,486308.44],
  groundHeight: 44.234,
  groundSamplePoints: [[-2.008,-1.746],[-1.345,-2.507],[-2.671,-0.986],[-2.799,-2.436]],
  groundNapM: 1.244,
  parts: [
  {
    vertices: [
      [0.336,-2.387,-0.55],
      [-2.316,0.655,-0.55],
      [-0.348,2.372,-0.55],
      [2.313,-0.68,-0.55],
      [0.336,-2.387,3.072],
      [2.313,-0.68,3.089],
      [-0.348,2.372,3.053],
      [-2.316,0.655,3.036],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,2],
      [6,2,7],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.316,0.662],[0.336,-2.38]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172334-amsterdam",
  name: "Pand 12172334 (Amsterdam)",
  description: "Pand 12172334 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Pand 12178255 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178255",
  origin: [121410.52,485993.81],
  groundHeight: 44.017,
  groundSamplePoints: [[-1.898,0.36],[-1.617,1.826],[-2.179,-1.106],[-2.929,0.558]],
  groundNapM: 1.027,
  parts: [
  {
    vertices: [
      [0.001,-3.03,-0.55],
      [-1.134,-2.813,-0.55],
      [-0.011,3.052,-0.55],
      [1.126,2.834,-0.55],
      [-1.134,-2.813,3.64],
      [0.001,-3.03,3.584],
      [1.126,2.834,3.518],
      [-0.011,3.052,3.574],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.01,3.038],[-1.134,-2.826]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.89,0.631]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178255-amsterdam",
  name: "Pand 12178255 (Amsterdam)",
  description: "Pand 12178255 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

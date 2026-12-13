// Pand 12179656 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179656",
  origin: [121167.52,488157.79],
  groundHeight: 44.88,
  groundSamplePoints: [[-2.449,1.726],[-2.773,1.36],[-2.124,2.091],[-3.234,2.423]],
  groundNapM: 1.89,
  parts: [
  {
    vertices: [
      [1.931,0.024,-0.55],
      [1.007,-1.643,-0.55],
      [-2.088,0.09,-0.55],
      [-0.789,1.553,-0.55],
      [1.007,-1.643,2.769],
      [1.931,0.024,2.584],
      [-0.789,1.553,2.41],
      [-2.088,0.09,2.571],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.93,0.03],[-0.79,1.56]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179656-amsterdam",
  name: "Pand 12179656 (Amsterdam)",
  description: "Pand 12179656 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

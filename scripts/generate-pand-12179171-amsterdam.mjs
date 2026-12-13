// Pand 12179171 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179171",
  origin: [121422.58,486055.94],
  groundHeight: 43.946,
  groundSamplePoints: [[0.579,2.501],[-0.678,2.79],[1.836,2.211],[0.815,3.524]],
  groundNapM: 0.956,
  parts: [
  {
    vertices: [
      [-2.239,1.778,-0.55],
      [2.79,0.619,-0.55],
      [2.246,-1.74,-0.55],
      [-2.783,-0.582,-0.55],
      [2.79,0.619,2.818],
      [-2.239,1.778,2.726],
      [2.246,-1.74,2.613],
      [-2.783,-0.582,2.521],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.79,0.606],[-2.238,1.764]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.04,0.561]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179171-amsterdam",
  name: "Pand 12179171 (Amsterdam)",
  description: "Pand 12179171 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

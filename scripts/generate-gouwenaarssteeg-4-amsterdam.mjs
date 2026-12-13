// Gouwenaarssteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179608",
  origin: [121464.57,487971.01],
  groundHeight: 43.799,
  groundSamplePoints: [[1.719,-3.749],[-0.352,-4.733],[3.789,-2.764],[2.169,-4.697]],
  groundNapM: 0.809,
  parts: [
  {
    vertices: [
      [-5.069,0.834,-0.55],
      [2.84,4.365,-0.55],
      [5.28,-0.567,-0.55],
      [-3.002,-4.503,-0.55],
      [2.84,4.365,6.212],
      [-5.069,0.834,6.012],
      [5.28,-0.567,6.38],
      [-3.002,-4.503,6.174],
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
    line: [[-3.002,-4.498],[5.28,-0.561]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.2,0.546],[4.28,5.52,0.546]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.16,
    sill: true,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "gouwenaarssteeg-4-amsterdam",
  name: "Gouwenaarssteeg 4 (Amsterdam)",
  description: "Gouwenaarssteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003731?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

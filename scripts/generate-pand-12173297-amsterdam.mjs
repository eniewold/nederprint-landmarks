// Pand 12173297 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173297",
  origin: [120844.43,488439.93],
  groundHeight: 44.045,
  groundSamplePoints: [[1.799,1.934],[2.885,0.922],[0.713,2.946],[2.515,2.703]],
  groundNapM: 1.055,
  parts: [
  {
    vertices: [
      [-3.045,1.072,-0.55],
      [-1.292,2.974,-0.55],
      [3.052,-1.074,-0.55],
      [1.296,-2.976,-0.55],
      [-1.292,2.974,2.931],
      [-3.045,1.072,3.049],
      [3.052,-1.074,2.831],
      [1.296,-2.976,2.949],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[3.051,-1.077],[-1.293,2.97]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.19,0.628]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173297-amsterdam",
  name: "Pand 12173297 (Amsterdam)",
  description: "Pand 12173297 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Keizersgracht 374 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249465",
  origin: [120706.43,486978.05],
  groundHeight: 43.327,
  groundSamplePoints: [[3.361,-0.22],[3.448,1.137],[3.274,-1.576],[4.409,-0.287]],
  groundNapM: 0.337,
  parts: [
  {
    vertices: [
      [1.841,-2.831,-0.55],
      [-2.18,-2.574,-0.55],
      [-1.85,2.853,-0.55],
      [2.188,2.595,-0.55],
      [-2.18,-2.574,6.755],
      [1.841,-2.831,6.718],
      [2.188,2.595,6.699],
      [-1.85,2.853,6.737],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.84,-2.847],[2.187,2.58]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.52,0.588],[4.6,6.03,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.67,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-374-amsterdam",
  name: "Keizersgracht 374 (Amsterdam)",
  description: "Keizersgracht 374 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003984?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

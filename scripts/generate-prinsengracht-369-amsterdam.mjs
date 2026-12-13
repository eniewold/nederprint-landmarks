// Prinsengracht 369 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173601",
  origin: [120708.95,487223.74],
  groundHeight: 43.14,
  groundSamplePoints: [[0.238,4.019],[1.775,3.924],[-1.298,4.114],[0.303,5.067]],
  groundNapM: 0.15,
  parts: [
  {
    vertices: [
      [2.915,-2.603,-0.55],
      [-3.236,-2.291,-0.55],
      [-2.935,2.571,-0.55],
      [3.175,1.606,-0.55],
      [-3.236,-2.291,9.771],
      [2.915,-2.603,10.005],
      [3.175,1.606,10.217],
      [-2.935,2.571,10.016],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.243,-2.397],[2.894,-2.929]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.51,0.644],[4.59,6.42,0.58],[7.32,9.15,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.79,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-369-amsterdam",
  name: "Prinsengracht 369 (Amsterdam)",
  description: "Prinsengracht 369 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

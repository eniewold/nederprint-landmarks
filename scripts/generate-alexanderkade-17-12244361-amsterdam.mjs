// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244361",
  origin: [123253.64,486332.54],
  groundHeight: 43.996,
  groundSamplePoints: [[2.582,-2.982],[3.13,-2.507],[2.034,-3.456],[3.269,-3.775]],
  groundNapM: 1.006,
  parts: [
  {
    vertices: [
      [-2.806,1.019,-0.55],
      [-0.614,2.918,-0.55],
      [2.79,-1.013,-0.55],
      [0.599,-2.91,-0.55],
      [-0.614,2.918,2.555],
      [-2.806,1.019,2.561],
      [2.79,-1.013,2.374],
      [0.599,-2.91,2.38],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.794,-1.012],[-0.61,2.919]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.73,0.565]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244361-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

// Prinsengracht 617 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174850",
  origin: [120692.04,486760.68],
  groundHeight: 42.756,
  groundSamplePoints: [[9.466,-0.739],[9.14,-4.884],[9.792,3.405],[10.513,-0.822]],
  groundNapM: -0.234,
  parts: [
  {
    vertices: [
      [-7.477,8.914,-0.55],
      [8.773,7.64,-0.55],
      [7.469,-8.938,-0.55],
      [-8.78,-7.66,-0.55],
      [5.251,4.597,6.335],
      [5.251,4.597,4.067],
      [-4.721,5.483,4.03],
      [-4.721,5.483,6.32],
      [-7.477,8.914,4.041],
      [-8.78,-7.66,3.93],
      [7.469,-8.938,3.99],
      [8.773,7.64,4.101],
      [-5.904,-4.837,6.292],
      [-5.904,-4.837,3.96],
      [4.601,-5.866,3.997],
      [4.601,-5.866,6.308],
    ],
    faces: [
      [2,3,0],
      [0,1,2],
      [6,7,5],
      [4,5,7],
      [9,0,3],
      [0,9,8],
      [1,11,10],
      [10,2,1],
      [0,8,1],
      [11,1,8],
      [9,3,2],
      [2,10,9],
      [12,13,14],
      [14,15,12],
      [12,6,13],
      [6,12,7],
      [5,4,15],
      [15,14,5],
      [13,8,9],
      [8,13,6],
      [13,9,14],
      [8,6,5],
      [10,14,9],
      [11,8,5],
      [14,10,5],
      [11,5,10],
      [7,12,4],
      [15,4,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.468,-8.923],[8.772,7.656]],
    margin: 0.44,
    bays: 8,
    entrance: 0,
    storeys: [[0.53,3.33,0.523]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.97,
    sill: true,
    ledge: null,
  },
  {
    line: [[8.772,7.656],[-7.478,8.93]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.37,0.573]],
    depth: 0.34,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-8.781,-7.645],[7.468,-8.923]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,3.26,0.573]],
    depth: 0.34,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-617-12174850-amsterdam",
  name: "Prinsengracht 617 (Amsterdam)",
  description: "Prinsengracht 617 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

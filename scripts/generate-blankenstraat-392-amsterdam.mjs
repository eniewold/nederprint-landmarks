// Blankenstraat 392 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180807",
  origin: [123998.01,487084.66],
  groundHeight: 43.933,
  groundSamplePoints: [[-2.758,2.768],[-0.082,5.416],[-5.433,0.12],[-3.496,3.514]],
  groundNapM: 0.943,
  parts: [
  {
    vertices: [
      [-6.433,-3.316,-0.55],
      [-6.666,-2.999,-0.55],
      [3.543,7.106,-0.55],
      [7.17,3.477,-0.55],
      [-3.545,-7.113,-0.55],
      [-6.878,-3.768,-0.55],
      [-3.545,-7.113,4.215],
      [7.17,3.477,4.22],
      [-6.666,-2.999,4.246],
      [-6.433,-3.316,4.243],
      [3.543,7.106,4.25],
      [-6.878,-3.768,4.243],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [9,1,0],
      [1,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [9,0,5],
      [5,11,9],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.543,7.105],[-7.159,-3.488]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.56,0.669]],
    depth: 0.41,
    arch: 0,
    crown: 4.2,
    sill: false,
    ledge: null,
  },
  {
    line: [[-7.159,-3.488],[-3.546,-7.115]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.54,0.557]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[7.169,3.476],[3.543,7.105]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.558]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-392-amsterdam",
  name: "Blankenstraat 392 (Amsterdam)",
  description: "Blankenstraat 392 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});

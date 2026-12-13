// Blankenstraat 394 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180808",
  origin: [124001.71,487081.12],
  groundHeight: 43.94,
  groundSamplePoints: [[6.226,6.167],[7.128,5.265],[5.325,7.069],[6.969,6.909]],
  groundNapM: 0.95,
  parts: [
  {
    vertices: [
      [3.47,7.017,-0.55],
      [7.074,3.41,-0.55],
      [-3.467,-7.009,-0.55],
      [-7.073,-3.403,-0.55],
      [7.074,3.41,4.213],
      [3.47,7.017,4.218],
      [-3.467,-7.009,4.221],
      [-7.073,-3.403,4.227],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.074,3.409],[3.469,7.016]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.53,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 4.17,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-394-amsterdam",
  name: "Blankenstraat 394 (Amsterdam)",
  description: "Blankenstraat 394 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
